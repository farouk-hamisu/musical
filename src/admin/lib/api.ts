// Admin data layer.
// - When Supabase is configured: real CRUD against Supabase (RLS-scoped to authenticated admins).
// - Otherwise: a localStorage-backed store seeded from DEMO content so the full
//   admin experience works for previews without a backend.
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO, randomBookings } from '@/lib/demo';
import { uid } from '@/lib/utils';
import type { Database } from '@/types/database';

export type TableName = keyof Database['public']['Tables'];

type Row<T extends TableName> = Database['public']['Tables'][T]['Row'];

const ADMIN_PREFIX = 'musical-admin';
const SEED_KEYS: Record<string, keyof typeof DEMO> = {
  categories: 'categories',
  celebrities: 'celebrities',
  fan_cards: 'fanCards',
  gallery_images: 'gallery',
  videos: 'videos',
  events: 'events',
  event_categories: 'eventCategories',
  news: 'news',
  news_categories: 'newsCategories',
  testimonials: 'testimonials',
  faqs: 'faqs',
  sponsors: 'sponsors',
  partners: 'partners',
  payment_methods: 'paymentMethods',
  crypto_wallets: 'cryptoWallets',
  bank_accounts: 'bankAccounts',
  homepage_sections: 'homepageSections',
};

function key(table: string): string {
  return `${ADMIN_PREFIX}-${table}`;
}

function seedIfNeeded(table: string) {
  if (typeof localStorage === 'undefined') return;
  const existing = localStorage.getItem(key(table));
  if (existing) return;
  const seedKey = SEED_KEYS[table];
  if (seedKey) {
    localStorage.setItem(key(table), JSON.stringify(DEMO[seedKey]));
  } else if (table === 'bookings') {
    localStorage.setItem(key(table), JSON.stringify(randomBookings(8)));
  } else {
    localStorage.setItem(key(table), '[]');
  }
}

function readAll<T extends TableName>(table: T): Row<T>[] {
  if (typeof localStorage === 'undefined') return [];
  seedIfNeeded(table);
  try {
    return JSON.parse(localStorage.getItem(key(table)) ?? '[]') as Row<T>[];
  } catch {
    return [];
  }
}

function writeAll<T extends TableName>(table: T, rows: Row<T>[]) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(key(table), JSON.stringify(rows));
}

export const adminApi = {
  isConfigured: isSupabaseConfigured,

  async list<T extends TableName>(table: T): Promise<Row<T>[]> {
    if (isSupabaseConfigured) {
      const { data, error } = await (supabase.from(table as never).select('*').order('created_at', { ascending: false }) as unknown as {
        data: Row<T>[] | null;
        error: unknown;
      });
      if (error) throw error;
      return (data ?? []) as Row<T>[];
    }
    return readAll(table);
  },

  async get<T extends TableName>(table: T, id: string): Promise<Row<T> | null> {
    if (isSupabaseConfigured) {
      const { data, error } = await (supabase.from(table as never).select('*').eq('id', id).single() as unknown as {
        data: Row<T> | null;
        error: unknown;
      });
      if (error) throw error;
      return data as Row<T> | null;
    }
    return readAll(table).find((r) => r.id === id) ?? null;
  },

  async create<T extends TableName>(table: T, input: Partial<Row<T>>): Promise<Row<T>> {
    if (isSupabaseConfigured) {
      const { data, error } = await (supabase.from(table as never).insert(input as never).select().single() as unknown as {
        data: Row<T> | null;
        error: unknown;
      });
      if (error) throw error;
      return data as Row<T>;
    }
    const rows = readAll(table);
    const row = {
      ...input,
      id: (input.id as string) ?? uid('row-'),
      created_at: ((input as Record<string, unknown>).created_at as string) ?? new Date().toISOString(),
      updated_at: new Date().toISOString(),
    } as Row<T>;
    rows.unshift(row);
    writeAll(table, rows);
    return row;
  },

  async update<T extends TableName>(table: T, id: string, input: Partial<Row<T>>): Promise<Row<T>> {
    if (isSupabaseConfigured) {
      const { data, error } = await (supabase.from(table as never).update(input as never).eq('id', id).select().single() as unknown as {
        data: Row<T> | null;
        error: unknown;
      });
      if (error) throw error;
      return data as Row<T>;
    }
    const rows = readAll(table);
    const idx = rows.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error('Not found');
    rows[idx] = { ...rows[idx], ...input, updated_at: new Date().toISOString() } as Row<T>;
    writeAll(table, rows);
    return rows[idx];
  },

  async remove<T extends TableName>(table: T, id: string): Promise<void> {
    if (isSupabaseConfigured) {
      const { error } = await (supabase.from(table as never).delete().eq('id', id) as unknown as { error: unknown });
      if (error) throw error;
      return;
    }
    writeAll(table, readAll(table).filter((r) => r.id !== id));
  },

  async bulkRemove<T extends TableName>(table: T, ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    if (isSupabaseConfigured) {
      const { error } = await (supabase.from(table as never).delete().in('id', ids as never) as unknown as { error: unknown });
      if (error) throw error;
      return;
    }
    writeAll(table, readAll(table).filter((r) => !ids.includes(r.id)));
  },

  async toggle<T extends TableName>(table: T, id: string, field: string): Promise<void> {
    const row = await this.get(table, id);
    if (!row) return;
    const current = (row as Record<string, unknown>)[field] as boolean;
    await this.update(table, id, { [field]: !current } as Partial<Row<T>>);
  },

  /** One-off: insert audit/activity entries in demo mode. */
  logActivity(table: string, action: string, description: string) {
    if (isSupabaseConfigured || typeof localStorage === 'undefined') return;
    const logs = JSON.parse(localStorage.getItem(key('activity_logs')) ?? '[]');
    logs.unshift({
      id: uid('log-'),
      entity: table,
      entity_id: null,
      action,
      description,
      created_at: new Date().toISOString(),
    });
    localStorage.setItem(key('activity_logs'), JSON.stringify(logs));
  },
};
