import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SEO } from '@/lib/seo.tsx';
import { useFaqs } from '@/hooks/useContent';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

export default function FAQ() {
  const { data, isLoading } = useFaqs();
  const [open, setOpen] = useState<string | null>(null);

  const groups = useMemo(() => {
    const map = new Map<string, typeof data>();
    (data ?? []).forEach((f) => {
      const key = f.category ?? 'General';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    });
    return Array.from(map.entries());
  }, [data]);

  return (
    <>
      <SEO title="FAQ" description="Answers to common questions about booking, payments, fan cards, donations and more." url="/faq" />
      <section className="bg-ivory pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Answers</p>
          <h1 className="font-display text-display-lg font-medium">Frequently Asked Questions</h1>
          <p className="mt-4 max-w-2xl text-ink/60 dark:text-ivory/60">
            Everything you need to know about booking, payments and membership.
          </p>
        </div>
      </section>

      <section className="bg-ivory pb-24 dark:bg-primary">
        <div className="container-lux max-w-3xl space-y-10">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)
            : groups.map(([category, items]) => (
                <div key={category}>
                  <h2 className="font-display text-display-sm font-medium">{category}</h2>
                  <div className="mt-5 space-y-3">
                    {(items ?? []).map((faq) => {
                      const isOpen = open === faq.id;
                      return (
                        <div key={faq.id} className="card-lux overflow-hidden">
                          <button
                            onClick={() => setOpen(isOpen ? null : faq.id)}
                            className="flex w-full items-center justify-between gap-4 p-5 text-left"
                            aria-expanded={isOpen}
                          >
                            <span className="font-sans text-sm font-semibold md:text-base">{faq.question}</span>
                            <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-deep transition-transform duration-300 dark:text-accent-soft', isOpen && 'rotate-45')}>
                              <Plus className="h-4 w-4" />
                            </span>
                          </button>
                          <div className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                            <div className="overflow-hidden">
                              <p className="px-5 pb-5 text-sm leading-relaxed text-ink/60 dark:text-ivory/60">{faq.answer}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
        </div>
      </section>
    </>
  );
}
