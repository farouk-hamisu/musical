import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { DEMO } from '@/lib/demo';
import type {
  Category,
  FanCard,
  GalleryImage,
  Video,
  EventItem,
  EventCategory,
  NewsCategory,
  Testimonial,
  Faq,
  Sponsor,
  Partner,
  PaymentMethod,
  CryptoWallet,
  BankAccount,
  HomepageSection,
  CelebrityWithCategory,
  NewsWithCategory,
} from '@/types';

function useSmartQuery<T>(key: unknown[], demo: T, supabaseFn: () => Promise<{ data: T | null; error: unknown }>) {
  return useQuery<T>({
    queryKey: key,
    queryFn: async () => {
      if (!isSupabaseConfigured) return demo;
      const { data, error } = await supabaseFn();
      if (error) return demo;
      if (Array.isArray(data) && data.length === 0) return demo;
      return data ?? demo;
    },
    placeholderData: keepPreviousData,
  });
}

export function useCategories() {
  return useSmartQuery<Category[]>(
    ['categories'],
    DEMO.categories,
    async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true });
      return { data, error };
    },
  );
}

export function useCelebrities(filters?: { category?: string | null; search?: string; limit?: number; trending?: boolean; featured?: boolean }) {
  return useSmartQuery<CelebrityWithCategory[]>(
    ['celebrities', filters],
    (() => {
      let list = DEMO.celebrities as CelebrityWithCategory[];
      if (filters?.category && filters.category !== 'all') {
        list = list.filter((c) => c.category?.slug === filters.category || c.category_id === filters.category);
      }
      if (filters?.trending) list = list.filter((c) => c.is_trending);
      if (filters?.featured) list = list.filter((c) => c.is_featured);
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        list = list.filter(
          (c) => c.name.toLowerCase().includes(q) || (c.tagline ?? '').toLowerCase().includes(q) || c.genres.some((g) => g.toLowerCase().includes(q)),
        );
      }
      if (filters?.limit) list = list.slice(0, filters.limit);
      return list;
    })(),
    async () => {
      let query = supabase
        .from('celebrities')
        .select('*, category:categories(id, name, slug, icon, color)')
        .eq('is_active', true);
      if (filters?.category && filters.category !== 'all') {
        query = query.eq('category_id', filters.category);
      }
      if (filters?.trending) query = query.eq('is_trending', true);
      if (filters?.featured) query = query.eq('is_featured', true);
      if (filters?.search) {
        query = query.ilike('name', `%${filters.search}%`);
      }
      if (filters?.limit) query = query.limit(filters.limit);
      const { data, error } = await query.order('popularity', { ascending: false });
      return { data: (data as CelebrityWithCategory[] | null) ?? [], error };
    },
  );
}

export function useCelebrity(slug: string) {
  return useSmartQuery<CelebrityWithCategory | null>(
    ['celebrity', slug],
    (DEMO.celebrities as CelebrityWithCategory[]).find((c) => c.slug === slug) ?? null,
    async () => {
      const { data, error } = await supabase
        .from('celebrities')
        .select('*, category:categories(id, name, slug, icon, color)')
        .eq('slug', slug)
        .single();
      return { data: (data as CelebrityWithCategory | null) ?? null, error };
    },
  );
}

export function useFanCards() {
  return useSmartQuery<FanCard[]>(
    ['fan-cards'],
    DEMO.fanCards,
    async () => {
      const { data, error } = await supabase.from('fan_cards').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useGallery() {
  return useSmartQuery<GalleryImage[]>(
    ['gallery'],
    DEMO.gallery,
    async () => {
      const { data, error } = await supabase.from('gallery_images').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useVideos() {
  return useSmartQuery<Video[]>(
    ['videos'],
    DEMO.videos,
    async () => {
      const { data, error } = await supabase.from('videos').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useEvents() {
  return useSmartQuery<EventItem[]>(
    ['events'],
    DEMO.events,
    async () => {
      const { data, error } = await supabase.from('events').select('*').eq('is_active', true).order('starts_at', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useEventCategories() {
  return useSmartQuery<EventCategory[]>(
    ['event-categories'],
    DEMO.eventCategories,
    async () => {
      const { data, error } = await supabase.from('event_categories').select('*').order('created_at', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useNews() {
  return useSmartQuery<NewsWithCategory[]>(
    ['news'],
    DEMO.news as NewsWithCategory[],
    async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*, news_category:news_categories(id, name, slug)')
        .eq('status', 'published')
        .order('published_at', { ascending: false });
      return { data: (data as NewsWithCategory[] | null) ?? [], error };
    },
  );
}

export function useNewsArticle(slug: string) {
  return useSmartQuery<NewsWithCategory | null>(
    ['news', slug],
    (DEMO.news as NewsWithCategory[]).find((n) => n.slug === slug) ?? null,
    async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*, news_category:news_categories(id, name, slug)')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();
      return { data: (data as NewsWithCategory | null) ?? null, error };
    },
  );
}

export function useNewsCategories() {
  return useSmartQuery<NewsCategory[]>(
    ['news-categories'],
    DEMO.newsCategories,
    async () => {
      const { data, error } = await supabase.from('news_categories').select('*').order('created_at', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useTestimonials() {
  return useSmartQuery<Testimonial[]>(
    ['testimonials'],
    DEMO.testimonials,
    async () => {
      const { data, error } = await supabase.from('testimonials').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useFaqs() {
  return useSmartQuery<Faq[]>(
    ['faqs'],
    DEMO.faqs,
    async () => {
      const { data, error } = await supabase.from('faqs').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useSponsors() {
  return useSmartQuery<Sponsor[]>(
    ['sponsors'],
    DEMO.sponsors,
    async () => {
      const { data, error } = await supabase.from('sponsors').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function usePartners() {
  return useSmartQuery<Partner[]>(
    ['partners'],
    DEMO.partners,
    async () => {
      const { data, error } = await supabase.from('partners').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function usePaymentMethods() {
  return useSmartQuery<PaymentMethod[]>(
    ['payment-methods'],
    DEMO.paymentMethods,
    async () => {
      const { data, error } = await supabase.from('payment_methods').select('*').eq('is_active', true).order('sort_order', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useCryptoWallets() {
  return useSmartQuery<CryptoWallet[]>(
    ['crypto-wallets'],
    DEMO.cryptoWallets,
    async () => {
      const { data, error } = await supabase.from('crypto_wallets').select('*').eq('is_active', true).order('network', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useBankAccounts() {
  return useSmartQuery<BankAccount[]>(
    ['bank-accounts'],
    DEMO.bankAccounts,
    async () => {
      const { data, error } = await supabase.from('bank_accounts').select('*').eq('is_active', true);
      return { data: data ?? [], error };
    },
  );
}

export function useHomepageSections() {
  return useSmartQuery<HomepageSection[]>(
    ['homepage-sections'],
    DEMO.homepageSections,
    async () => {
      const { data, error } = await supabase
        .from('homepage_sections')
        .select('*')
        .eq('is_visible', true)
        .order('order_index', { ascending: true });
      return { data: data ?? [], error };
    },
  );
}

export function useBookings(limit = 8) {
  return useSmartQuery<{ id: string; booking_number: string; celebrity_id: string | null; celebrity?: { name: string } | null; full_name: string; event_type: string; status: string; created_at: string }[]>(
    ['recent-bookings', limit],
    [], // recent bookings come from mutations; demo shows none to avoid stale data
    async () => {
      const { data, error } = await supabase
        .from('bookings')
        .select('id, booking_number, celebrity_id, celebrity:celebrities(name), full_name, event_type, status, created_at')
        .order('created_at', { ascending: false })
        .limit(limit);
      return { data: data ?? [], error };
    },
  );
}
