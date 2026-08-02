import type { Database } from './database';

export type Tables = Database['public']['Tables'];

export type Category = Tables['categories']['Row'];
export type Celebrity = Tables['celebrities']['Row'];
export type Booking = Tables['bookings']['Row'];
export type BookingHistory = Tables['booking_history']['Row'];
export type Donation = Tables['donations']['Row'];
export type FanCard = Tables['fan_cards']['Row'];
export type FanCardOrder = Tables['fan_card_orders']['Row'];
export type CryptoWallet = Tables['crypto_wallets']['Row'];
export type BankAccount = Tables['bank_accounts']['Row'];
export type PaymentMethod = Tables['payment_methods']['Row'];
export type PaymentProof = Tables['payment_proofs']['Row'];
export type GalleryImage = Tables['gallery_images']['Row'];
export type Video = Tables['videos']['Row'];
export type EventItem = Tables['events']['Row'];
export type EventCategory = Tables['event_categories']['Row'];
export type News = Tables['news']['Row'];
export type NewsCategory = Tables['news_categories']['Row'];
export type HomepageSection = Tables['homepage_sections']['Row'];
export type Testimonial = Tables['testimonials']['Row'];
export type Faq = Tables['faqs']['Row'];
export type NewsletterSubscriber = Tables['newsletter_subscribers']['Row'];
export type ContactMessage = Tables['contact_messages']['Row'];
export type Sponsor = Tables['sponsors']['Row'];
export type Partner = Tables['partners']['Row'];
export type SiteSetting = Tables['site_settings']['Row'];
export type SeoSetting = Tables['seo_settings']['Row'];
export type AuditLog = Tables['audit_logs']['Row'];
export type ActivityLog = Tables['activity_logs']['Row'];
export type MediaAsset = Tables['media_assets']['Row'];
export type Admin = Tables['admins']['Row'];

export interface SocialMedia {
  instagram?: string;
  twitter?: string;
  facebook?: string;
  youtube?: string;
  tiktok?: string;
  website?: string;
}

export interface CareerMilestone {
  year: string;
  title: string;
  description?: string;
}

export interface BookingWithCelebrity extends Booking {
  celebrity?: Pick<Celebrity, 'id' | 'name' | 'slug' | 'profile_image_url'> | null;
}

export interface DonationWithCelebrity extends Donation {
  celebrity?: Pick<Celebrity, 'id' | 'name' | 'slug' | 'profile_image_url'> | null;
  payment_method?: Pick<PaymentMethod, 'id' | 'name' | 'type'> | null;
}

export interface FanCardOrderWithCard extends FanCardOrder {
  fan_card?: Pick<FanCard, 'id' | 'tier' | 'name' | 'price' | 'currency'> | null;
}

export interface NewsWithCategory extends News {
  news_category?: Pick<NewsCategory, 'id' | 'name' | 'slug'> | null;
}

export interface CelebrityWithCategory extends Celebrity {
  category?: Pick<Category, 'id' | 'name' | 'slug' | 'icon' | 'color'> | null;
}

export type BookingStatus = Database['public']['Enums']['booking_status'];
export type DonationStatus = Database['public']['Enums']['donation_status'];
export type FanCardTier = Database['public']['Enums']['fan_card_tier'];
