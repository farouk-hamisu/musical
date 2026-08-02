import { Helmet } from 'react-helmet-async';

const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://musical.example.com';
export const SITE_NAME = 'MUSICAL';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  article?: {
    publishedAt?: string;
    author?: string;
  };
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function SEO({
  title,
  description,
  image,
  url,
  type = 'website',
  article,
  noindex,
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — Luxury Celebrity Booking Platform`;
  const fullDescription =
    description ??
    'Book world-class celebrities for your event. Donate, purchase fan cards, and access exclusive experiences on the premier celebrity booking platform.';
  const fullImage = image ?? `${SITE_URL}/og-cover.jpg`;
  const fullUrl = url ? `${SITE_URL}${url}` : SITE_URL;

  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];
  const baseSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <meta name="robots" content="index, follow" />}
      <link rel="canonical" href={fullUrl} />

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />

      {article && (
        <>
          <meta property="article:published_time" content={article.publishedAt} />
          <meta property="article:author" content={article.author} />
        </>
      )}

      <script type="application/ld+json">{JSON.stringify([baseSchema, ...schemas])}</script>
    </Helmet>
  );
}

export function getSiteUrl(path = ''): string {
  return `${SITE_URL}${path}`;
}

export function getSiteName(): string {
  return SITE_NAME;
}
