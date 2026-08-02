import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Celebrities', to: '/celebrities' },
  { label: 'Fan Cards', to: '/fan-cards' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Videos', to: '/videos' },
  { label: 'News', to: '/news' },
  { label: 'Events', to: '/events' },
];

export function Navbar({ onSearchOpen }: { onSearchOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solid = scrolled || mobileOpen || location.pathname !== '/';

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid ? 'border-b border-ink/8 bg-ivory/85 backdrop-blur-xl dark:border-ivory/8 dark:bg-primary/85' : 'bg-transparent',
      )}
    >
      <nav className="container-lux flex h-16 items-center justify-between md:h-20" aria-label="Primary">
        <Link to="/" className="group flex items-center gap-2" aria-label="MUSICAL home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-display text-lg font-bold text-accent transition-transform duration-300 group-hover:rotate-6 dark:bg-ivory dark:text-primary">
            M
          </span>
          <span className={cn('font-display text-xl font-semibold tracking-widest', solid ? 'text-ink dark:text-ivory' : 'text-white')}>
            MUSICAL
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'relative font-sans text-[0.82rem] font-medium uppercase tracking-wider transition-colors',
                  solid ? 'text-ink/70 hover:text-ink dark:text-ivory/70 dark:hover:text-ivory' : 'text-white/75 hover:text-white',
                  isActive && (solid ? 'text-ink dark:text-ivory' : 'text-white'),
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-px bg-accent" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onSearchOpen}
            className={cn(
              'rounded-full p-2.5 transition-colors',
              solid ? 'text-ink/70 hover:text-ink dark:text-ivory/70 dark:hover:text-ivory' : 'text-white/80 hover:text-white',
            )}
            aria-label="Open search"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={toggle}
            className={cn(
              'rounded-full p-2.5 transition-colors',
              solid ? 'text-ink/70 hover:text-ink dark:text-ivory/70 dark:hover:text-ivory' : 'text-white/80 hover:text-white',
            )}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <Button to="/booking" variant="gold" size="sm" className="hidden md:inline-flex">
            Book a Celebrity
          </Button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={cn('rounded-full p-2.5 lg:hidden', solid ? 'text-ink dark:text-ivory' : 'text-white')}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/8 bg-ivory/95 backdrop-blur-xl lg:hidden dark:border-ivory/8 dark:bg-primary/95"
          >
            <div className="container-lux flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-3 font-sans text-sm font-medium uppercase tracking-wider text-ink/80 transition-colors hover:bg-ink/5 dark:text-ivory/80 dark:hover:bg-ivory/5',
                      isActive && 'text-accent',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-2 flex gap-3 px-4">
                <Button to="/booking" variant="gold" className="flex-1">
                  Book a Celebrity
                </Button>
                <Button to="/donate" variant="outline" className="flex-1">
                  Donate
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
