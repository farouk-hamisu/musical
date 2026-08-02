import { Instagram, Twitter, Youtube, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Celebrities', to: '/celebrities' },
      { label: 'Fan Cards', to: '/fan-cards' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Videos', to: '/videos' },
      { label: 'Events', to: '/events' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'News', to: '/news' },
      { label: 'How It Works', to: '/how-it-works' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Cookie Policy', to: '/cookies' },
      { label: 'Support', to: '/contact' },
    ],
  },
];

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-ink/8 bg-surface-muted dark:border-ivory/8 dark:bg-primary-soft">
      <div className="container-lux py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2" aria-label="MUSICAL home">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary font-display text-xl font-bold text-accent dark:bg-ivory dark:text-primary">
                M
              </span>
              <span className="font-display text-2xl font-semibold tracking-widest">MUSICAL</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/60 dark:text-ivory/60">
              The world's premier celebrity booking platform. Discover, book, and connect with the most celebrated
              names in entertainment — managed with uncompromising luxury.
            </p>
            <div className="mt-6 space-y-2 text-sm text-ink/60 dark:text-ivory/60">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" /> bookings@musical.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" /> +1 (555) 012-3456
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> Beverly Hills, California
              </p>
            </div>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-ink/10 p-2.5 text-ink/60 transition-all hover:border-accent hover:text-accent dark:border-ivory/15 dark:text-ivory/60"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-4 font-sans text-xs font-bold uppercase tracking-luxury text-ink/80 dark:text-ivory/80">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-ink/55 transition-colors hover:text-accent dark:text-ivory/55"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink/8 pt-8 text-center text-xs text-ink/45 dark:border-ivory/8 dark:text-ivory/45 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} MUSICAL. All rights reserved.</p>
          <p className="font-sans uppercase tracking-luxury">Where the world meets its icons</p>
        </div>
      </div>
    </footer>
  );
}
