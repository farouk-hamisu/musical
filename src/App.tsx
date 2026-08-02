import { lazy, Suspense, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { PageLoader } from '@/components/ui/Skeleton';

const Home = lazy(() => import('@/pages/Home'));
const Celebrities = lazy(() => import('@/pages/Celebrities'));
const CelebrityDetail = lazy(() => import('@/pages/CelebrityDetail'));
const Booking = lazy(() => import('@/pages/Booking'));
const Donate = lazy(() => import('@/pages/Donate'));
const FanCards = lazy(() => import('@/pages/FanCards'));
const FanCardOrder = lazy(() => import('@/pages/FanCardOrder'));
const Gallery = lazy(() => import('@/pages/Gallery'));
const Videos = lazy(() => import('@/pages/Videos'));
const News = lazy(() => import('@/pages/News'));
const NewsDetail = lazy(() => import('@/pages/NewsDetail'));
const Events = lazy(() => import('@/pages/Events'));
const EventDetail = lazy(() => import('@/pages/EventDetail'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const FAQ = lazy(() => import('@/pages/FAQ'));
const HowItWorks = lazy(() => import('@/pages/HowItWorks'));
const Legal = lazy(() => import('@/pages/Legal'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const AdminLayout = lazy(() => import('@/admin/AdminLayout'));
const AdminLogin = lazy(() => import('@/admin/Login'));
const AdminDashboard = lazy(() => import('@/admin/Dashboard'));
const AdminCelebrities = lazy(() => import('@/admin/celebrities/Celebrities'));
const AdminCelebrityForm = lazy(() => import('@/admin/celebrities/CelebrityForm'));
const AdminCategories = lazy(() => import('@/admin/categories/Categories'));
const AdminBookings = lazy(() => import('@/admin/bookings/Bookings'));
const AdminDonations = lazy(() => import('@/admin/donations/Donations'));
const AdminFanCards = lazy(() => import('@/admin/fan-cards/FanCards'));
const AdminFanCardOrders = lazy(() => import('@/admin/fan-cards/FanCardOrders'));
const AdminPayments = lazy(() => import('@/admin/payments/Payments'));
const AdminNews = lazy(() => import('@/admin/news/News'));
const AdminGallery = lazy(() => import('@/admin/gallery/Gallery'));
const AdminVideos = lazy(() => import('@/admin/videos/Videos'));
const AdminEvents = lazy(() => import('@/admin/events/Events'));
const AdminTestimonials = lazy(() => import('@/admin/testimonials/Testimonials'));
const AdminFaqs = lazy(() => import('@/admin/faqs/Faqs'));
const AdminMessages = lazy(() => import('@/admin/messages/Messages'));
const AdminSubscribers = lazy(() => import('@/admin/subscribers/Subscribers'));
const AdminSiteSettings = lazy(() => import('@/admin/settings/SiteSettings'));
const AdminSeoSettings = lazy(() => import('@/admin/settings/SeoSettings'));
const AdminMediaLibrary = lazy(() => import('@/admin/media/MediaLibrary'));
const AdminLogs = lazy(() => import('@/admin/logs/Logs'));
const AdminSponsors = lazy(() => import('@/admin/sponsors/Sponsors'));
const AdminAuditLogs = lazy(() => import('@/admin/logs/AuditLogs'));

function AdminShell() {
  const [searchOpen, setSearchOpen] = useState(false);
  return (
    <>
      <ScrollToTop />
      <Navbar onSearchOpen={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="min-h-screen">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/celebrities" element={<Celebrities />} />
            <Route path="/celebrities/:slug" element={<CelebrityDetail />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/booking/:celebritySlug" element={<Booking />} />
            <Route path="/booking-confirmation/:number" element={<Booking />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/donate/:celebritySlug" element={<Donate />} />
            <Route path="/fan-cards" element={<FanCards />} />
            <Route path="/fan-cards/order/:tier" element={<FanCardOrder />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/cookies" element={<Legal kind="cookies" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="celebrities" element={<AdminCelebrities />} />
        <Route path="celebrities/new" element={<AdminCelebrityForm />} />
        <Route path="celebrities/:id/edit" element={<AdminCelebrityForm />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="donations" element={<AdminDonations />} />
        <Route path="fan-cards" element={<AdminFanCards />} />
        <Route path="fan-card-orders" element={<AdminFanCardOrders />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="news" element={<AdminNews />} />
        <Route path="gallery" element={<AdminGallery />} />
        <Route path="videos" element={<AdminVideos />} />
        <Route path="events" element={<AdminEvents />} />
        <Route path="testimonials" element={<AdminTestimonials />} />
        <Route path="faqs" element={<AdminFaqs />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="subscribers" element={<AdminSubscribers />} />
        <Route path="sponsors" element={<AdminSponsors />} />
        <Route path="settings" element={<AdminSiteSettings />} />
        <Route path="seo" element={<AdminSeoSettings />} />
        <Route path="media" element={<AdminMediaLibrary />} />
        <Route path="logs" element={<AdminLogs />} />
        <Route path="audit" element={<AdminAuditLogs />} />
      </Route>
      <Route path="*" element={<AdminShell />} />
    </Routes>
  );
}
