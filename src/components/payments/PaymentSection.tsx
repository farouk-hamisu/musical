import { Copy, FileUp, Landmark, QrCode } from 'lucide-react';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useBankAccounts, useCryptoWallets, usePaymentMethods } from '@/hooks/useContent';
import { cn } from '@/lib/utils';

interface PaymentSectionProps {
  methodId: string;
  onMethodChange: (id: string) => void;
  proof: File | null;
  onProofChange: (file: File | null) => void;
  reference?: string;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="ml-2 inline-flex items-center gap-1 rounded-md bg-ink/5 px-2 py-1 text-xs font-medium text-ink/60 transition-colors hover:bg-ink/10 dark:bg-ivory/10 dark:text-ivory/60 dark:hover:bg-ivory/20"
    >
      <Copy className="h-3 w-3" />
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

export function PaymentSection({ methodId, onMethodChange, proof, onProofChange, reference }: PaymentSectionProps) {
  const { data: methods } = usePaymentMethods();
  const { data: bankAccounts } = useBankAccounts();
  const { data: wallets } = useCryptoWallets();

  const method = (methods ?? []).find((m) => m.id === methodId) ?? null;
  const wallet = method?.type === 'crypto' ? (wallets ?? []).find((w) => w.network === method.slug) ?? null : null;

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'], 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
    maxFiles: 1,
    maxSize: 8 * 1024 * 1024,
    onDrop: (files) => onProofChange(files[0] ?? null),
  });

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(methods ?? []).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onMethodChange(m.id)}
            className={cn(
              'flex items-start gap-3 rounded-xl border p-4 text-left transition-colors',
              method?.id === m.id
                ? 'border-accent bg-accent/10'
                : 'border-ink/10 hover:border-accent/50 dark:border-ivory/15',
            )}
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-deep dark:text-accent-soft">
              {m.type === 'crypto' ? <QrCode className="h-5 w-5" /> : <Landmark className="h-5 w-5" />}
            </span>
            <span>
              <span className="block text-sm font-semibold">{m.name}</span>
              <span className="mt-0.5 block text-xs text-ink/55 dark:text-ivory/55">{m.description}</span>
            </span>
          </button>
        ))}
      </div>

      {method && (
        <div className="mt-4 space-y-3 rounded-xl border border-accent/30 bg-accent/5 p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-ink/50 dark:text-ivory/50">
            Send {method.name} to these details
          </p>

          {method.type === 'bank' &&
            (bankAccounts ?? []).map((ba) => (
              <dl key={ba.id} className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink/55 dark:text-ivory/55">Bank</dt>
                  <dd className="font-medium">{ba.bank_name}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink/55 dark:text-ivory/55">Account name</dt>
                  <dd className="font-medium">{ba.account_name}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink/55 dark:text-ivory/55">Account number</dt>
                  <dd className="font-mono font-medium">
                    {ba.account_number}
                    <CopyButton text={ba.account_number} />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-ink/55 dark:text-ivory/55">SWIFT</dt>
                  <dd className="font-mono font-medium">
                    {ba.swift_code ?? '—'}
                    {ba.swift_code && <CopyButton text={ba.swift_code} />}
                  </dd>
                </div>
                {(ba.country || ba.currency) && (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-ink/55 dark:text-ivory/55">Country / Currency</dt>
                    <dd className="font-medium">
                      {[ba.country, ba.currency].filter(Boolean).join(' · ')}
                    </dd>
                  </div>
                )}
              </dl>
            ))}

          {method.type === 'crypto' &&
            (wallet ? (
              <div className="flex items-center justify-between gap-3">
                <span className="text-ink/55 dark:text-ivory/55">{wallet.network_label}</span>
                <span className="flex min-w-0 items-center gap-2">
                  <code className="truncate rounded-md bg-white/60 px-2 py-1 font-mono text-xs font-medium dark:bg-black/30">
                    {wallet.address}
                  </code>
                  <CopyButton text={wallet.address} />
                </span>
              </div>
            ) : (
              <p className="text-sm text-ink/55 dark:text-ivory/55">No wallet address configured for this network yet.</p>
            ))}

          {method.instructions && (
            <p className="pt-2 text-xs text-ink/55 dark:text-ivory/55">{method.instructions}</p>
          )}
          {reference && (
            <p className="text-xs text-ink/45 dark:text-ivory/45">Use reference: <span className="font-mono font-medium">{reference}</span></p>
          )}
        </div>
      )}

      <div {...getRootProps()} className="mt-4 cursor-pointer rounded-2xl border-2 border-dashed border-ink/15 p-6 text-center transition-colors hover:border-accent dark:border-ivory/15">
        <input {...getInputProps()} aria-label="Upload proof of payment" />
        <FileUp className="mx-auto h-6 w-6 text-accent" />
        <p className="mt-2 text-sm font-medium">{proof ? proof.name : 'Upload proof of payment'}</p>
        <p className="mt-1 text-xs text-ink/45 dark:text-ivory/45">Bank transfer receipt or crypto transaction hash screenshot.</p>
      </div>
    </div>
  );
}
