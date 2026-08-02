import { Copy } from 'lucide-react';
import { useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import GenericCrud from '@/admin/components/GenericCrud';
import { StatusBadge } from '@/components/ui/Badge';
import { LazyImage } from '@/components/ui/LazyImage';

const NETWORK_COLORS: Record<string, string> = {
  bitcoin: 'text-orange-400',
  ethereum: 'text-blue-400',
  usdt: 'text-emerald-400',
  usdc: 'text-sky-400',
  bnb: 'text-amber-400',
  solana: 'text-purple-400',
};

function CopyCell({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span className="inline-flex items-center gap-1.5">
      <code className="max-w-[200px] truncate rounded bg-ink/5 px-2 py-1 font-mono text-xs dark:bg-ivory/10">{value}</code>
      <button
        onClick={async () => {
          await navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        className="text-ink/40 hover:text-accent dark:text-ivory/40"
        aria-label="Copy"
      >
        <Copy className="h-3.5 w-3.5" />
      </button>
      {copied && <span className="text-xs text-success">Copied</span>}
    </span>
  );
}

export default function Payments() {
  return (
    <>
      <SEO title="Payments & Wallets" noindex />
      <div className="space-y-8">
        <GenericCrud
          table="payment_methods"
          title="Payment Methods"
          description="Available payment options shown on booking, donation and fan card forms."
          createLabel="New Method"
          fields={[
            { name: 'name', label: 'Name', required: true },
            { name: 'slug', label: 'Slug', required: true },
            { name: 'type', label: 'Type', type: 'select', options: ['bank', 'crypto', 'card', 'mobile_money'], required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'instructions', label: 'Instructions', type: 'textarea' },
            { name: 'sort_order', label: 'Sort Order', type: 'number' },
            { name: 'is_active', label: 'Active', type: 'toggle' },
          ]}
          searchKeys={['name', 'slug', 'type']}
          rowLabel={(row) => (row as { name?: string }).name ?? 'Method'}
          columns={[
            {
              key: 'name',
              label: 'Method',
              sortable: true,
              render: (r) => {
                const row = r as { name: string; type: string };
                return (
                  <div>
                    <p className="font-medium">{row.name}</p>
                    <p className="text-xs uppercase text-ink/45 dark:text-ivory/45">{row.type}</p>
                  </div>
                );
              },
            },
            {
              key: 'is_active',
              label: 'Status',
              render: (r) => <StatusBadge status={(r as { is_active: boolean }).is_active ? 'active' : 'archived'} />,
            },
          ]}
        />

        <GenericCrud
          table="crypto_wallets"
          title="Crypto Wallets"
          description="Wallet addresses for each supported network. Visitors pay to these addresses."
          createLabel="Add Wallet"
          fields={[
            { name: 'network', label: 'Network', type: 'select', options: ['bitcoin', 'ethereum', 'usdt', 'usdc', 'bnb', 'solana'], required: true },
            { name: 'network_label', label: 'Network Label', required: true },
            { name: 'address', label: 'Wallet Address', required: true },
            { name: 'is_active', label: 'Active', type: 'toggle' },
          ]}
          searchKeys={['network', 'network_label', 'address']}
          rowLabel={(row) => (row as { network_label?: string }).network_label ?? 'Wallet'}
          columns={[
            {
              key: 'network',
              label: 'Network',
              sortable: true,
              render: (r) => {
                const row = r as { network: string; network_label: string };
                return <span className={`font-semibold ${NETWORK_COLORS[row.network] ?? ''}`}>{row.network_label}</span>;
              },
            },
            {
              key: 'address',
              label: 'Address',
              render: (r) => <CopyCell value={(r as { address: string }).address} />,
            },
            {
              key: 'is_active',
              label: 'Status',
              render: (r) => <StatusBadge status={(r as { is_active: boolean }).is_active ? 'active' : 'archived'} />,
            },
          ]}
        />

        <GenericCrud
          table="bank_accounts"
          title="Bank Accounts"
          description="Corporate bank accounts for bank transfer payments."
          createLabel="Add Account"
          fields={[
            { name: 'bank_name', label: 'Bank Name', required: true },
            { name: 'account_name', label: 'Account Name', required: true },
            { name: 'account_number', label: 'Account Number', required: true },
            { name: 'swift_code', label: 'SWIFT / BIC' },
            { name: 'country', label: 'Country' },
            { name: 'currency', label: 'Currency' },
            { name: 'is_active', label: 'Active', type: 'toggle' },
          ]}
          searchKeys={['bank_name', 'account_name', 'account_number']}
          rowLabel={(row) => (row as { bank_name?: string }).bank_name ?? 'Account'}
          columns={[
            {
              key: 'bank_name',
              label: 'Bank',
              sortable: true,
              render: (r) => {
                const row = r as { bank_name: string; account_name: string; account_number: string };
                return (
                  <div>
                    <p className="font-medium">{row.bank_name}</p>
                    <p className="text-xs text-ink/45 dark:text-ivory/45">{row.account_name}</p>
                  </div>
                );
              },
            },
            { key: 'account_number', label: 'Account No.' },
            {
              key: 'is_active',
              label: 'Status',
              render: (r) => <StatusBadge status={(r as { is_active: boolean }).is_active ? 'active' : 'archived'} />,
            },
          ]}
        />

        <GenericCrud
          table="payment_proofs"
          title="Payment Proofs"
          description="Uploaded proofs awaiting verification."
          createLabel="Add Record"
          fields={[
            { name: 'uploader_name', label: 'Uploader Name' },
            { name: 'email', label: 'Email' },
            { name: 'file_url', label: 'File URL', type: 'image', required: true },
            { name: 'status', label: 'Status', type: 'select', options: ['pending', 'verified', 'rejected'] },
            { name: 'notes', label: 'Notes', type: 'textarea' },
          ]}
          searchKeys={['uploader_name', 'email', 'status']}
          rowLabel={(row) => (row as { uploader_name?: string }).uploader_name ?? 'Proof'}
          columns={[
            {
              key: 'file_url',
              label: 'Proof',
              render: (r) => {
                const row = r as { file_url: string; uploader_name: string | null };
                return (
                  <div className="flex items-center gap-3">
                    <LazyImage src={row.file_url} alt="Proof" className="h-10 w-14 rounded-lg" />
                    <span className="font-medium">{row.uploader_name ?? 'Anonymous'}</span>
                  </div>
                );
              },
            },
            { key: 'email', label: 'Email' },
            {
              key: 'status',
              label: 'Status',
              render: (r) => <StatusBadge status={(r as { status: string }).status} />,
            },
          ]}
        />
      </div>
    </>
  );
}
