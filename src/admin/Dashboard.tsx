import {
  Activity,
  Banknote,
  CalendarClock,
  CreditCard,
  Heart,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SEO } from '@/lib/seo.tsx';
import { useDashboardStats } from '@/admin/lib/stats';
import { PageHeader, StatCard } from '@/admin/components/PageHeader';
import { LazyImage } from '@/components/ui/LazyImage';
import { formatCompact, formatCurrency } from '@/lib/utils';

const PIE_COLORS = ['#E0A826', '#30A46C', '#E5484D', '#4C8BF5', '#6B6B6B'];

export default function Dashboard() {
  const stats = useDashboardStats();
  const navigate = useNavigate();

  return (
    <>
      <SEO title="Dashboard" noindex />
      <PageHeader
        title="Dashboard"
        description="Overview of platform performance and activity."
        action={{ label: 'View site', to: '/' }}
      />

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Total Revenue" value={formatCurrency(stats.revenue)} icon={<Banknote className="h-5 w-5" />} trend={`${formatCompact(stats.donations.amount)} in donations`} />
        <StatCard label="Bookings" value={String(stats.bookings.total)} icon={<CalendarClock className="h-5 w-5" />} trend={`${stats.bookings.pending} pending`} />
        <StatCard label="Donations" value={String(stats.donations.total)} icon={<Heart className="h-5 w-5" />} trend={`${stats.donations.pending} awaiting verification`} />
        <StatCard label="Fan Card Orders" value={String(stats.fanCards.orders)} icon={<CreditCard className="h-5 w-5" />} trend={`${stats.fanCards.active} active`} />
        <StatCard label="Visitors" value={formatCompact(stats.visitors)} icon={<Users className="h-5 w-5" />} trend="+12% this week" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="card-lux p-6 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" />
            <h2 className="font-display text-lg font-semibold">Revenue & Bookings</h2>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.revenueSeries}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="currentColor" opacity={0.5} />
                <YAxis tick={{ fontSize: 12 }} stroke="currentColor" opacity={0.5} width={44} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid rgba(0,0,0,0.1)', background: 'var(--bg, #fff)' }}
                  formatter={((value: number | string) => formatCurrency(Number(value))) as never}
                />
                <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-lux p-6">
          <h2 className="font-display text-lg font-semibold">Bookings by Status</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stats.bookingByStatus} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={4}>
                  {stats.bookingByStatus.map((entry, i) => (
                    <Cell key={entry.name} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            {stats.bookingByStatus.map((entry, i) => (
              <span key={entry.name} className="flex items-center gap-1.5 font-sans text-xs text-ink/60 dark:text-ivory/60">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                {entry.name} ({entry.value})
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card-lux p-6">
          <h2 className="mb-4 font-display text-lg font-semibold">Top Celebrities</h2>
          <ul className="space-y-3">
            {stats.topCelebrities.map((c, i) => (
              <li key={c.id}>
                <button
                  onClick={() => navigate(`/admin/celebrities/${c.id}/edit`)}
                  className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-ink/5 dark:hover:bg-ivory/5"
                >
                  <span className="w-5 font-display text-sm font-bold text-accent">#{i + 1}</span>
                  <LazyImage src={c.profile_image_url} alt={c.name} className="h-10 w-10 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-sans text-sm font-semibold">{c.name}</span>
                    <span className="block text-xs text-ink/45 dark:text-ivory/45">{formatCompact(c.booking_count)} bookings</span>
                  </span>
                  <span className="font-display text-sm font-semibold text-accent-deep dark:text-accent-soft">{c.booking_count}</span>
                </button>
              </li>
            ))}
            {stats.topCelebrities.length === 0 && (
              <p className="py-8 text-center text-sm text-ink/45 dark:text-ivory/45">No celebrities yet.</p>
            )}
          </ul>
        </div>

        <div className="card-lux p-6">
          <div className="mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-accent" />
            <h2 className="font-display text-lg font-semibold">Recent Activity</h2>
          </div>
          <ul className="space-y-4">
            {stats.recentActivity.length === 0 && (
              <li className="py-8 text-center text-sm text-ink/45 dark:text-ivory/45">
                Activity will appear here as bookings, donations and content change.
              </li>
            )}
            {stats.recentActivity.map((log) => (
              <li key={log.id} className="flex items-start gap-3 border-b border-ink/5 pb-4 last:border-0 dark:border-ivory/5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    <span className="uppercase text-ink/45 dark:text-ivory/45">{log.entity}:</span> {log.action}
                  </p>
                  {log.description && <p className="truncate text-xs text-ink/45 dark:text-ivory/45">{log.description}</p>}
                  <p className="mt-0.5 text-[0.65rem] text-ink/35 dark:text-ivory/35">
                    {new Date(log.created_at).toLocaleString()}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
