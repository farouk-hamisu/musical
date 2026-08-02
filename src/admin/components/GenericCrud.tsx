import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCrud } from '@/admin/lib/useCrud';
import { useToast } from '@/admin/components/Toast';
import { DataTable, DateCell } from '@/admin/components/DataTable';
import { PageHeader, EmptyState } from '@/admin/components/PageHeader';
import { Modal } from '@/components/ui/Modal';
import { Field, Input, Select, Textarea, Toggle } from '@/components/ui/Form';
import { Button } from '@/components/ui/Button';
import { LazyImage } from '@/components/ui/LazyImage';
import type { Database } from '@/types/database';

export interface FieldDef {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'textarea' | 'select' | 'toggle' | 'image';
  options?: string[];
  required?: boolean;
  placeholder?: string;
  colSpan?: string;
}

interface GenericCrudProps {
  table: keyof Database['public']['Tables'];
  title: string;
  description?: string;
  fields: FieldDef[];
  columns: { key: string; label: string; sortable?: boolean; render?: (row: never) => React.ReactNode }[];
  searchKeys: string[];
  csvColumns?: { key: string; label: string }[];
  csvFilename?: string;
  imageKey?: string;
  createLabel?: string;
  rowLabel?: (row: never) => string;
}

export default function GenericCrud({
  table,
  title,
  description,
  fields,
  columns,
  searchKeys,
  csvColumns,
  csvFilename,
  imageKey,
  createLabel = 'Add New',
  rowLabel,
}: GenericCrudProps) {
  const { data, isLoading, create, update, remove, bulkRemove } = useCrud(table);
  const { toast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const { register, handleSubmit, reset, setValue, watch } = useForm();

  const openCreate = () => {
    setEditing(null);
    reset();
    setModalOpen(true);
  };

  const openEdit = (row: Record<string, unknown>) => {
    setEditing(row);
    reset(row);
    setModalOpen(true);
  };

  const onSubmit = async (values: Record<string, unknown>) => {
    const payload: Record<string, unknown> = { ...values };
    if (editing) {
      await update.mutateAsync({ id: editing.id as string, input: payload });
      toast(`${rowLabel?.(editing as never) ?? title} updated`);
    } else {
      await create.mutateAsync(payload);
      toast(`${title} created`);
    }
    setModalOpen(false);
  };

  const confirmDelete = async (row: Record<string, unknown>) => {
    if (!confirm(`Delete this ${title.toLowerCase()}? This cannot be undone.`)) return;
    await remove.mutateAsync(row.id as string);
    toast(`${rowLabel?.(row as never) ?? title} deleted`, 'error');
  };

  const renderField = (field: FieldDef) => {
    const label = field.label;
    if (field.type === 'textarea') {
      return <Textarea placeholder={field.placeholder} {...register(field.name)} />;
    }
    if (field.type === 'select') {
      return (
        <Select {...register(field.name)} defaultValue="">
          <option value="">Select {label.toLowerCase()}</option>
          {(field.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </Select>
      );
    }
    if (field.type === 'toggle') {
      const value = !!watch(field.name);
      return (
        <div className="pt-2">
          <Toggle
            checked={value}
            onChange={(v) => setValue(field.name, v)}
            label={label}
          />
        </div>
      );
    }
    if (field.type === 'image') {
      return (
        <div>
          <Input placeholder="https://… or /path" {...register(field.name)} />
          {watch(field.name) && (
            <LazyImage src={String(watch(field.name))} alt={label} className="mt-2 h-20 w-20 rounded-lg" />
          )}
        </div>
      );
    }
    return <Input type={field.type === 'number' ? 'number' : 'text'} placeholder={field.placeholder} {...register(field.name)} />;
  };

  return (
    <div>
      <PageHeader
        title={title}
        description={description}
        action={{ label: createLabel, onClick: openCreate, icon: <Plus className="h-4 w-4" /> }}
      />

      <div className="mt-8">
        {!isLoading && data.length === 0 ? (
          <EmptyState
            title={`No ${title.toLowerCase()} yet`}
            description="Create your first record to get started."
            action={
              <Button onClick={openCreate} variant="gold">
                <Plus className="h-4 w-4" /> {createLabel}
              </Button>
            }
          />
        ) : (
          <DataTable
            loading={isLoading}
            columns={[
              { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs text-ink/45 dark:text-ivory/45">{(r as Record<string, unknown>).id as string}</span> },
              ...columns,
              { key: 'created_at', label: 'Created', render: (r) => <DateCell value={(r as Record<string, unknown>).created_at as string} /> },
            ]}
            rows={(data ?? []) as never[]}
            searchKeys={searchKeys}
            csvColumns={csvColumns}
            csvFilename={csvFilename ?? `${table}.csv`}
            onSelect={() => {}}
            bulkActions={(ids) => (
              <Button
                size="sm"
                variant="danger"
                onClick={async () => {
                  if (!confirm(`Delete ${ids.length} records?`)) return;
                  await bulkRemove.mutateAsync(ids);
                  toast(`${ids.length} records deleted`, 'error');
                }}
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </Button>
            )}
            rowActions={(row) => (
              <div className="flex justify-end gap-1.5">
                {imageKey && (
                  <button
                    onClick={() => {
                      const url = (row as Record<string, unknown>)[imageKey] as string;
                      if (url) window.open(url, '_blank');
                    }}
                    className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                    aria-label="Open image"
                  >
                    🖼
                  </button>
                )}
                <button
                  onClick={() => openEdit(row as Record<string, unknown>)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-accent dark:text-ivory/50"
                  aria-label="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => confirmDelete(row as Record<string, unknown>)}
                  className="rounded-lg p-2 text-ink/50 transition-colors hover:text-danger dark:text-ivory/50"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          />
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? `Edit ${title}` : `Create ${title}`} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <Field
                key={field.name}
                label={field.label}
                required={field.required}
                className={field.colSpan ?? undefined}
              >
                {renderField(field)}
              </Field>
            ))}
          </div>
          <div className="mt-8 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="gold" loading={create.isPending || update.isPending}>
              {editing ? 'Save Changes' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
