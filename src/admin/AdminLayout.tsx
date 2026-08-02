import { motion } from 'framer-motion';
import {
  Activity,
  BadgeDollarSign,
  BarChart3,
  Calendar,
  CheckSquare,
  Clapperboard,
  CreditCard,
  ExternalLink,
  GalleryHorizontal,
  Heart,
  Image as ImageIcon,
  LayoutDashboard,
  ListOrdered,
  Lock,
  LogOut,
  Mail,
  Newspaper,
  PlaySquare,
  Radio,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Ticket,
  Users,
} from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/admin/lib/auth';
import { ToastProvider } from '@/admin/components/Toast';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const NAV = [
  { section: 'Overview', items: [{ label: 'Dashboard', to: '/admin', icon: LayoutDashboard }] },
  {
    section: 'Content',
    items: [
      { label: 'Celebrities', to: '/admin/celebrities', icon: Users },
      { label: 'Categories', to: '/admin/categories', icon: Clapperboard },
      { label: 'News', to: '/admin/news', icon: Newspaper },
      { label: 'Gallery', to: '/admin/gallery', icon: ImageIcon },
      { label: 'Videos', to: '/admin/videos', icon: PlaySquare },
      { label: 'Events', to: '/admin/events', icon: Calendar },
      { label: 'Testimonials', to: '/admin/testimonials', icon: Star },
      { label: 'FAQs', to: '/admin/faqs', icon: CheckSquare },
      { label: 'Sponsors', to: '/admin/sponsors', icon: Radio },
    ],
  },
  {
    section: 'Transactions',
    items: [
      { label: 'Bookings', to: '/admin/bookings', icon: Ticket },
      { label: 'Donations', to: '/admin/donations', icon: Heart },
      { label: 'Fan Cards', to: '/admin/fan-cards', icon: CreditCard },
      { label: 'Fan Card Orders', to: '/admin/fan-card-orders', icon: ListOrdered },
      { label: 'Payments & Wallets', to: '/admin/payments', icon: BadgeDollarSign },
    ],
  },
  {
    section: 'Engagement',
    items: [
      { label: 'Contact Messages', to: '/admin/messages', icon: Mail },
      { label: 'Newsletter', to: '/admin/subscribers', icon: Mail },
      { label: 'Media Library', to: '/admin/media', icon: GalleryHorizontal },
    ],
  },
  {
    section: 'System',
    items: [
      { label: 'Site Settings', to: '/admin/settings', icon: Settings },
      { label: 'SEO Settings', to: '/admin/seo', icon: Search },
      { label: 'Activity Logs', to: '/admin/logs', icon: Activity },
      { label: 'Audit Logs', to: '/admin/audit', icon: ShieldCheck },
    ],
  },
];

function Sidebar() {
  return (
    <nav className="hidden w-72 shrink-0 flex-col border-r border-ink/8 bg-surface-muted dark:border-ivory/8 dark:bg-primary-soft lg:flex" aria-label="Admin navigation">
      <div className="flex items-center gap-3 px-6 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-display text-xl font-bold text-accent dark:bg-ivory dark:text-primary">
          M
        </span>
        <div>
          <p className="font-display text-lg font-semibold leading-none">MUSICAL</p>
          <p className="mt-0.5 font-sans text-[0.65rem] uppercase tracking-widest text-ink/45 dark:text-ivory/45">Admin Console</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6">
        {NAV.map((group) => (
          <div key={group.section} className="mt-6">
            <p className="mb-2 px-3 font-sans text-[0.62rem] font-bold uppercase tracking-luxury text-ink/40 dark:text-ivory/40">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-[0.82rem] font-medium transition-colors',
                      isActive
                        ? 'bg-accent/10 text-accent-deep dark:text-accent-soft'
                        : 'text-ink/60 hover:bg-ink/5 hover:text-ink dark:text-ivory/60 dark:hover:bg-ivory/5 dark:hover:text-ivory',
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-ink/8 p-4 dark:border-ivory/8">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 font-sans text-[0.82rem] font-medium text-ink/60 transition-colors hover:bg-ink/5 dark:text-ivory/60 dark:hover:bg-ivory/5">
          <ExternalLink className="h-4 w-4" /> View Website
        </a>
      </div>
    </nav>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/8 px-4 py-2 lg:hidden dark:border-ivory/8">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 font-sans text-sm font-semibold" aria-expanded={open}>
        <BarChart3 className="h-4 w-4 text-accent" /> Admin Menu
      </button>
      {open && (
        <div className="grid grid-cols-2 gap-1 py-3">
          {NAV.flatMap((g) => g.items).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-lg px-3 py-2 font-sans text-xs font-medium',
                  isActive ? 'bg-accent/10 text-accent-deep dark:text-accent-soft' : 'text-ink/60 dark:text-ivory/60',
                )
              }
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AdminLayout() {
  const { isAuthenticated, session, signOut } = useAdminAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative flex min-h-screen flex-col items-center justify-center bg-primary px-6 text-center"
      >
        <Lock className="h-12 w-12 text-accent" />
        <h1 className="mt-6 font-display text-3xl font-semibold text-white">Protected Area</h1>
        <p className="mt-2 max-w-sm text-sm text-ivory/55">Please sign in to access the admin console.</p>
        <Button to="/admin/login" variant="gold" className="mt-8">
          Go to Sign In
        </Button>
      </motion.div>
    );
  }

  return (
    <ToastProvider>
      <div className="min-h-screen bg-ivory dark:bg-primary">
        <div className="flex">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-ink/8 bg-ivory/85 px-6 py-4 backdrop-blur-xl dark:border-ivory/8 dark:bg-primary/85">
              <p className="hidden font-sans text-sm text-ink/50 dark:text-ivory/50 md:block">
                Welcome back, <span className="font-semibold text-ink dark:text-ivory">{session?.name}</span>
              </p>
              <div className="ml-auto flex items-center gap-3">
                <a href="/" className="btn-outline px-4 py-2 text-xs">
                  <ExternalLink className="h-3.5 w-3.5" /> View site
                </a>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => {
                    await signOut();
                    navigate('/admin/login');
                  }}
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </Button>
              </div>
            </header>
            <MobileNav />
            <main className="flex-1 p-6 md:p-8">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}
