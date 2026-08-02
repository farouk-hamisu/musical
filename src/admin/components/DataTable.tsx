import { Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { cn, downloadFile, toCSV } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (row: T) => ReactNode;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  rows: T[];
  loading?: boolean;
  searchKeys?: string[];
  csvColumns?: { key: string; label: string }[];
  csvFilename?: string;
  emptyMessage?: string;
  rowActions?: (row: T) => ReactNode;
  onSelect?: (ids: string[]) => void;
  bulkActions?: (ids: string[]) => ReactNode;
}

export function DataTable<T extends { id: string }>({
  columns,
  rows,
  loading,
  searchKeys,
  csvColumns,
  csvFilename = 'export.csv',
  emptyMessage = 'No records found.',
  rowActions,
  onSelect,
  bulkActions,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const perPage = 10;

  const filtered = useMemo(() => {
    let list = rows;
    if (search && searchKeys && searchKeys.length > 0) {
      const q = search.toLowerCase();
      list = list.filter((row) => searchKeys.some((k) => String((row as Record<string, unknown>)[k] ?? '').toLowerCase().includes(q)));
    }
    if (sortKey) {
      list = [...list].sort((a, b) => {
        const av = (a as Record<string, unknown>)[sortKey] ?? '';
        const bv = (b as Record<string, unknown>)[sortKey] ?? '';
        const cmp = String(av).localeCompare(String(bv));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }
    return list;
  }, [rows, search, searchKeys, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const allSelected = pageItems.length > 0 && pageItems.every((r) => selected.includes(r.id));
  const toggleRow = (id: string) => {
    const next = selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id];
    setSelected(next);
    onSelect?.(next);
  };
  const toggleAll = () => {
    const next = allSelected ? selected.filter((s) => !pageItems.some((r) => r.id === s)) : Array.from(new Set([...selected, ...pageItems.map((r) => r.id)]));
    setSelected(next);
    onSelect?.(next);
  };

  const exportCsv = () => {
    if (!csvColumns) return;
    downloadFile(toCSV(filtered as Record<string, unknown>[], csvColumns), csvFilename);
  };

  return (
    <div>
      {(searchKeys || csvColumns || bulkActions) && (
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
          {searchKeys && (
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40 dark:text-ivory/40" />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search…"
                className="input-lux pl-10"
                aria-label="Search records"
              />
            </div>
          )}
          <div className="flex items-center gap-2">
            {bulkActions && selected.length > 0 && (
              <span className="text-sm text-ink/50 dark:text-ivory/50">
                {selected.length} selected — {bulkActions(selected)}
              </span>
            )}
            {csvColumns && (
              <Button type="button" variant="outline" size="sm" onClick={exportCsv}>
                <Download className="h-3.5 w-3.5" /> Export CSV
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-ink/8 dark:border-ivory/8">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink/8 bg-surface-muted dark:border-ivory/8 dark:bg-primary-soft">
              {onSelect && (
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="h-4 w-4 accent-[#D4AF37]"
                    aria-label="Select all rows"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-sans text-[0.68rem] font-bold uppercase tracking-widest text-ink/45 dark:text-ivory/45">
                  {col.sortable ? (
                    <button onClick={() => toggleSort(col.key)} className="inline-flex items-center gap-1 hover:text-accent">
                      {col.label}
                      <span className="text-[0.6rem]">{sortKey === col.key ? (sortDir === 'asc' ? '▲' : '▼') : '↕'}</span>
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              ))}
              {rowActions && <th className="px-4 py-3 text-right font-sans text-[0.68rem] font-bold uppercase tracking-widest text-ink/45 dark:text-ivory/45">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={columns.length + 2}>
                    <Skeleton className="mx-4 my-3 h-10 rounded-lg" />
                  </td>
                </tr>
              ))
            ) : pageItems.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} className="px-4 py-14 text-center text-ink/45 dark:text-ivory/45">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageItems.map((row) => (
                <tr key={row.id} className={cn('border-b border-ink/5 transition-colors last:border-0 dark:border-ivory/5', selected.includes(row.id) && 'bg-accent/5')}>
                  {onSelect && (
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.includes(row.id)}
                        onChange={() => toggleRow(row.id)}
                        className="h-4 w-4 accent-[#D4AF37]"
                        aria-label="Select row"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? '—')}
                    </td>
                  ))}
                  {rowActions && <td className="px-4 py-3 text-right">{rowActions(row)}</td>}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-ink/45 dark:text-ivory/45">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg font-sans text-xs transition-all',
                  page === i + 1 ? 'bg-accent font-bold text-primary' : 'border border-ink/10 text-ink/60 hover:border-accent dark:border-ivory/15 dark:text-ivory/60',
                )}
                aria-label={`Page ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function StatusCell({ value }: { value: string }) {
  return <StatusBadge status={value} />;
}

export function DateCell({ value }: { value: string | null }) {
  if (!value) return <span className="text-ink/40 dark:text-ivory/40">—</span>;
  return <span className="whitespace-nowrap">{new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>;
}
