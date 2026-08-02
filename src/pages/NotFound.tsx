import { SEO } from '@/lib/seo.tsx';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" noindex />
      <section className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center dark:bg-primary">
        <p className="font-display text-[8rem] font-semibold leading-none text-accent/30">404</p>
        <h1 className="mt-2 font-display text-display-md font-medium">This page took a bow too early</h1>
        <p className="mt-3 max-w-md text-ink/60 dark:text-ivory/60">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex gap-4">
          <Button to="/" variant="gold">
            Back to Home
          </Button>
          <Button to="/celebrities" variant="outline">
            Browse Celebrities
          </Button>
        </div>
      </section>
    </>
  );
}
