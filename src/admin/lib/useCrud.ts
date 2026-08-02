import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/admin/lib/api';
import type { Database } from '@/types/database';

export type TableName = keyof Database['public']['Tables'];

export function useCrud<T extends TableName>(table: T) {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['admin', table],
    queryFn: () => adminApi.list(table),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['admin', table] });

  const create = useMutation({
    mutationFn: (input: Record<string, unknown>) => adminApi.create(table, input as never),
    onSuccess: () => invalidate(),
  });

  const update = useMutation({
    mutationFn: ({ id, input }: { id: string; input: Record<string, unknown> }) =>
      adminApi.update(table, id, input as never),
    onSuccess: () => invalidate(),
  });

  const remove = useMutation({
    mutationFn: (id: string) => adminApi.remove(table, id),
    onSuccess: () => invalidate(),
  });

  const bulkRemove = useMutation({
    mutationFn: (ids: string[]) => adminApi.bulkRemove(table, ids),
    onSuccess: () => invalidate(),
  });

  const toggle = useMutation({
    mutationFn: ({ id, field }: { id: string; field: string }) => adminApi.toggle(table, id, field),
    onSuccess: () => invalidate(),
  });

  return { data: (data ?? []) as never[], isLoading, error, create, update, remove, bulkRemove, toggle };
}
