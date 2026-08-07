// Generated database types mirroring the Supabase SQL migrations.
// Kept aligned with supabase/migrations/*.sql

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
export type DonationStatus = 'pending' | 'approved' | 'rejected';
export type FanCardTier = 'silver' | 'gold' | 'platinum' | 'diamond' | 'vip_elite';
export type FanCardOrderStatus = 'pending' | 'active' | 'expired' | 'cancelled';
export type NetworkType = 'bitcoin' | 'ethereum' | 'usdt' | 'usdc' | 'bnb' | 'solana';
export type PaymentMethodType = 'bank' | 'crypto' | 'card' | 'mobile_money';
export type ProofStatus = 'pending' | 'verified' | 'rejected';
export type VideoType = 'interview' | 'music_video' | 'behind_the_scenes' | 'trailer' | 'performance';
export type NewsStatus = 'draft' | 'published' | 'archived';
export type MessageStatus = 'new' | 'read' | 'replied' | 'archived';
export type MediaType = 'image' | 'video' | 'document';

export interface Database {
  public: {
    Tables: {
      admins: {
        Row: {
          id: string;
          email: string;
          name: string;
          role: string;
          avatar_url: string | null;
          is_active: boolean;
          last_login_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          role?: string;
          avatar_url?: string | null;
          is_active?: boolean;
          last_login_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['admins']['Insert']]: Database['public']['Tables']['admins']['Insert'][K] }>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['profiles']['Insert']]: Database['public']['Tables']['profiles']['Insert'][K] }>;
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          icon: string | null;
          color: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          icon?: string | null;
          color?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['categories']['Insert']]: Database['public']['Tables']['categories']['Insert'][K] }>;
        Relationships: [];
      };
      celebrities: {
        Row: {
          id: string;
          name: string;
          slug: string;
          category_id: string | null;
          tagline: string | null;
          biography: string | null;
          country: string | null;
          city: string | null;
          languages: string[];
          genres: string[];
          price_per_event: number;
          currency: string;
          is_available: boolean;
          popularity: number;
          booking_count: number;
          followers_count: number;
          cover_image_url: string | null;
          profile_image_url: string | null;
          gallery: string[];
          social_media: Json;
          management: string | null;
          awards: string[];
          achievements: string[];
          career_timeline: Json;
          meta_title: string | null;
          meta_description: string | null;
          is_featured: boolean;
          is_trending: boolean;
          is_active: boolean;
          view_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          category_id?: string | null;
          tagline?: string | null;
          biography?: string | null;
          country?: string | null;
          city?: string | null;
          languages?: string[];
          genres?: string[];
          price_per_event?: number;
          currency?: string;
          is_available?: boolean;
          popularity?: number;
          booking_count?: number;
          followers_count?: number;
          cover_image_url?: string | null;
          profile_image_url?: string | null;
          gallery?: string[];
          social_media?: Json;
          management?: string | null;
          awards?: string[];
          achievements?: string[];
          career_timeline?: Json;
          meta_title?: string | null;
          meta_description?: string | null;
          is_featured?: boolean;
          is_trending?: boolean;
          is_active?: boolean;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['celebrities']['Insert']]: Database['public']['Tables']['celebrities']['Insert'][K] }>;
        Relationships: [
          { foreignKeyName: 'celebrities_category_id_fkey'; columns: ['category_id']; isOneToOne: false; referencedRelation: 'categories'; referencedColumns: ['id'] },
        ];
      };
      bookings: {
        Row: {
          id: string;
          booking_number: string;
          celebrity_id: string | null;
          full_name: string;
          email: string;
          phone: string;
          country: string | null;
          city: string | null;
          event_type: string;
          event_date: string | null;
          venue: string | null;
          budget: number | null;
          currency: string;
          notes: string | null;
          preferred_contact_method: string | null;
          whatsapp_number: string | null;
          attachment_url: string | null;
          payment_method_id: string | null;
          payment_proof_url: string | null;
          status: BookingStatus;
          admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_number: string;
          celebrity_id?: string | null;
          full_name: string;
          email: string;
          phone: string;
          country?: string | null;
          city?: string | null;
          event_type: string;
          event_date?: string | null;
          venue?: string | null;
          budget?: number | null;
          currency?: string;
          notes?: string | null;
          preferred_contact_method?: string | null;
          whatsapp_number?: string | null;
          attachment_url?: string | null;
          payment_method_id?: string | null;
          payment_proof_url?: string | null;
          status?: BookingStatus;
          admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['bookings']['Insert']]: Database['public']['Tables']['bookings']['Insert'][K] }>;
        Relationships: [
          { foreignKeyName: 'bookings_celebrity_id_fkey'; columns: ['celebrity_id']; isOneToOne: false; referencedRelation: 'celebrities'; referencedColumns: ['id'] },
        ];
      };
      booking_history: {
        Row: {
          id: string;
          booking_id: string;
          status: BookingStatus;
          note: string | null;
          changed_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          status: BookingStatus;
          note?: string | null;
          changed_by?: string | null;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['booking_history']['Insert']]: Database['public']['Tables']['booking_history']['Insert'][K] }>;
        Relationships: [
          { foreignKeyName: 'booking_history_booking_id_fkey'; columns: ['booking_id']; isOneToOne: false; referencedRelation: 'bookings'; referencedColumns: ['id'] },
        ];
      };
      donations: {
        Row: {
          id: string;
          donation_number: string;
          celebrity_id: string | null;
          donor_name: string | null;
          email: string;
          amount: number;
          currency: string;
          message: string | null;
          is_anonymous: boolean;
          payment_method_id: string | null;
          payment_proof_url: string | null;
          status: DonationStatus;
          transaction_ref: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          donation_number: string;
          celebrity_id?: string | null;
          donor_name?: string | null;
          email: string;
          amount: number;
          currency?: string;
          message?: string | null;
          is_anonymous?: boolean;
          payment_method_id?: string | null;
          payment_proof_url?: string | null;
          status?: DonationStatus;
          transaction_ref?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['donations']['Insert']]: Database['public']['Tables']['donations']['Insert'][K] }>;
        Relationships: [
          { foreignKeyName: 'donations_celebrity_id_fkey'; columns: ['celebrity_id']; isOneToOne: false; referencedRelation: 'celebrities'; referencedColumns: ['id'] },
          { foreignKeyName: 'donations_payment_method_id_fkey'; columns: ['payment_method_id']; isOneToOne: false; referencedRelation: 'payment_methods'; referencedColumns: ['id'] },
        ];
      };
      fan_cards: {
        Row: {
          id: string;
          tier: FanCardTier;
          name: string;
          price: number;
          currency: string;
          duration_months: number;
          benefits: Json;
          badge_color: string | null;
          sort_order: number;
          is_active: boolean;
          is_featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tier: FanCardTier;
          name: string;
          price: number;
          currency?: string;
          duration_months?: number;
          benefits?: Json;
          badge_color?: string | null;
          sort_order?: number;
          is_active?: boolean;
          is_featured?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['fan_cards']['Insert']]: Database['public']['Tables']['fan_cards']['Insert'][K] }>;
        Relationships: [];
      };
      fan_card_orders: {
        Row: {
          id: string;
          order_number: string;
          fan_card_id: string;
          full_name: string;
          email: string;
          phone: string | null;
          card_number: string;
          qr_code_url: string | null;
          card_url: string | null;
          status: FanCardOrderStatus;
          purchased_at: string;
          expires_at: string;
          payment_method_id: string | null;
          payment_proof_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          fan_card_id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          card_number: string;
          qr_code_url?: string | null;
          card_url?: string | null;
          status?: FanCardOrderStatus;
          purchased_at?: string;
          expires_at: string;
          payment_method_id?: string | null;
          payment_proof_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['fan_card_orders']['Insert']]: Database['public']['Tables']['fan_card_orders']['Insert'][K] }>;
        Relationships: [
          { foreignKeyName: 'fan_card_orders_fan_card_id_fkey'; columns: ['fan_card_id']; isOneToOne: false; referencedRelation: 'fan_cards'; referencedColumns: ['id'] },
        ];
      };
      crypto_wallets: {
        Row: {
          id: string;
          network: NetworkType;
          network_label: string;
          address: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          network: NetworkType;
          network_label: string;
          address: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['crypto_wallets']['Insert']]: Database['public']['Tables']['crypto_wallets']['Insert'][K] }>;
        Relationships: [];
      };
      bank_accounts: {
        Row: {
          id: string;
          bank_name: string;
          account_name: string;
          account_number: string;
          swift_code: string | null;
          country: string | null;
          currency: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          bank_name: string;
          account_name: string;
          account_number: string;
          swift_code?: string | null;
          country?: string | null;
          currency?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['bank_accounts']['Insert']]: Database['public']['Tables']['bank_accounts']['Insert'][K] }>;
        Relationships: [];
      };
      payment_methods: {
        Row: {
          id: string;
          name: string;
          slug: string;
          type: PaymentMethodType;
          description: string | null;
          instructions: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          type: PaymentMethodType;
          description?: string | null;
          instructions?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['payment_methods']['Insert']]: Database['public']['Tables']['payment_methods']['Insert'][K] }>;
        Relationships: [];
      };
      payment_proofs: {
        Row: {
          id: string;
          booking_id: string | null;
          donation_id: string | null;
          fan_card_order_id: string | null;
          uploader_name: string | null;
          email: string | null;
          file_url: string;
          mime_type: string | null;
          file_size: number | null;
          status: ProofStatus;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          booking_id?: string | null;
          donation_id?: string | null;
          fan_card_order_id?: string | null;
          uploader_name?: string | null;
          email?: string | null;
          file_url: string;
          mime_type?: string | null;
          file_size?: number | null;
          status?: ProofStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['payment_proofs']['Insert']]: Database['public']['Tables']['payment_proofs']['Insert'][K] }>;
        Relationships: [];
      };
      gallery_images: {
        Row: {
          id: string;
          title: string | null;
          image_url: string;
          alt_text: string | null;
          tags: string[];
          folder: string | null;
          width: number | null;
          height: number | null;
          category_id: string | null;
          celebrity_id: string | null;
          is_featured: boolean;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title?: string | null;
          image_url: string;
          alt_text?: string | null;
          tags?: string[];
          folder?: string | null;
          width?: number | null;
          height?: number | null;
          category_id?: string | null;
          celebrity_id?: string | null;
          is_featured?: boolean;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['gallery_images']['Insert']]: Database['public']['Tables']['gallery_images']['Insert'][K] }>;
        Relationships: [];
      };
      videos: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          video_url: string;
          thumbnail_url: string | null;
          video_type: VideoType;
          celebrity_id: string | null;
          duration_seconds: number | null;
          views: number;
          is_featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          video_url: string;
          thumbnail_url?: string | null;
          video_type?: VideoType;
          celebrity_id?: string | null;
          duration_seconds?: number | null;
          views?: number;
          is_featured?: boolean;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['videos']['Insert']]: Database['public']['Tables']['videos']['Insert'][K] }>;
        Relationships: [];
      };
      events: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          category_id: string | null;
          image_url: string | null;
          venue: string | null;
          location: string | null;
          city: string | null;
          country: string | null;
          starts_at: string;
          ends_at: string | null;
          ticket_price: number | null;
          currency: string;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          category_id?: string | null;
          image_url?: string | null;
          venue?: string | null;
          location?: string | null;
          city?: string | null;
          country?: string | null;
          starts_at: string;
          ends_at?: string | null;
          ticket_price?: number | null;
          currency?: string;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['events']['Insert']]: Database['public']['Tables']['events']['Insert'][K] }>;
        Relationships: [];
      };
      event_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['event_categories']['Insert']]: Database['public']['Tables']['event_categories']['Insert'][K] }>;
        Relationships: [];
      };
      news: {
        Row: {
          id: string;
          title: string;
          slug: string;
          excerpt: string | null;
          content: string | null;
          cover_image_url: string | null;
          category_id: string | null;
          author: string | null;
          published_at: string | null;
          status: NewsStatus;
          tags: string[];
          meta_title: string | null;
          meta_description: string | null;
          is_featured: boolean;
          view_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          excerpt?: string | null;
          content?: string | null;
          cover_image_url?: string | null;
          category_id?: string | null;
          author?: string | null;
          published_at?: string | null;
          status?: NewsStatus;
          tags?: string[];
          meta_title?: string | null;
          meta_description?: string | null;
          is_featured?: boolean;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['news']['Insert']]: Database['public']['Tables']['news']['Insert'][K] }>;
        Relationships: [];
      };
      news_categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['news_categories']['Insert']]: Database['public']['Tables']['news_categories']['Insert'][K] }>;
        Relationships: [];
      };
      homepage_sections: {
        Row: {
          id: string;
          key: string;
          title: string | null;
          subtitle: string | null;
          description: string | null;
          button_label: string | null;
          button_link: string | null;
          image_url: string | null;
          video_url: string | null;
          content: Json;
          order_index: number;
          is_visible: boolean;
          settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          title?: string | null;
          subtitle?: string | null;
          description?: string | null;
          button_label?: string | null;
          button_link?: string | null;
          image_url?: string | null;
          video_url?: string | null;
          content?: Json;
          order_index?: number;
          is_visible?: boolean;
          settings?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['homepage_sections']['Insert']]: Database['public']['Tables']['homepage_sections']['Insert'][K] }>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          client_name: string;
          client_role: string | null;
          company: string | null;
          quote: string;
          avatar_url: string | null;
          rating: number;
          is_featured: boolean;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          client_name: string;
          client_role?: string | null;
          company?: string | null;
          quote: string;
          avatar_url?: string | null;
          rating?: number;
          is_featured?: boolean;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['testimonials']['Insert']]: Database['public']['Tables']['testimonials']['Insert'][K] }>;
        Relationships: [];
      };
      faqs: {
        Row: {
          id: string;
          question: string;
          answer: string;
          category: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          question: string;
          answer: string;
          category?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['faqs']['Insert']]: Database['public']['Tables']['faqs']['Insert'][K] }>;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          subscribed_at: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string | null;
          subscribed_at?: string;
          is_active?: boolean;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['newsletter_subscribers']['Insert']]: Database['public']['Tables']['newsletter_subscribers']['Insert'][K] }>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          status: MessageStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject: string;
          message: string;
          status?: MessageStatus;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['contact_messages']['Insert']]: Database['public']['Tables']['contact_messages']['Insert'][K] }>;
        Relationships: [];
      };
      sponsors: {
        Row: {
          id: string;
          name: string;
          slug: string;
          logo_url: string | null;
          website_url: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          logo_url?: string | null;
          website_url?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['sponsors']['Insert']]: Database['public']['Tables']['sponsors']['Insert'][K] }>;
        Relationships: [];
      };
      partners: {
        Row: {
          id: string;
          name: string;
          slug: string;
          logo_url: string | null;
          website_url: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          logo_url?: string | null;
          website_url?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['partners']['Insert']]: Database['public']['Tables']['partners']['Insert'][K] }>;
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['site_settings']['Insert']]: Database['public']['Tables']['site_settings']['Insert'][K] }>;
        Relationships: [];
      };
      seo_settings: {
        Row: {
          id: string;
          page_path: string;
          title: string | null;
          description: string | null;
          keywords: string[];
          og_image_url: string | null;
          canonical_url: string | null;
          is_noindex: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          page_path: string;
          title?: string | null;
          description?: string | null;
          keywords?: string[];
          og_image_url?: string | null;
          canonical_url?: string | null;
          is_noindex?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['seo_settings']['Insert']]: Database['public']['Tables']['seo_settings']['Insert'][K] }>;
        Relationships: [];
      };
      audit_logs: {
        Row: {
          id: string;
          admin_id: string | null;
          action: string;
          entity: string;
          entity_id: string | null;
          details: Json;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          admin_id?: string | null;
          action: string;
          entity: string;
          entity_id?: string | null;
          details?: Json;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['audit_logs']['Insert']]: Database['public']['Tables']['audit_logs']['Insert'][K] }>;
        Relationships: [];
      };
      activity_logs: {
        Row: {
          id: string;
          entity: string;
          entity_id: string | null;
          action: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          entity: string;
          entity_id?: string | null;
          action: string;
          description?: string | null;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['activity_logs']['Insert']]: Database['public']['Tables']['activity_logs']['Insert'][K] }>;
        Relationships: [];
      };
      media_assets: {
        Row: {
          id: string;
          name: string;
          type: MediaType;
          url: string;
          bucket: string;
          folder: string | null;
          tags: string[];
          alt_text: string | null;
          file_size: number | null;
          mime_type: string | null;
          width: number | null;
          height: number | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          type: MediaType;
          url: string;
          bucket: string;
          folder?: string | null;
          tags?: string[];
          alt_text?: string | null;
          file_size?: number | null;
          mime_type?: string | null;
          width?: number | null;
          height?: number | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: Partial<{ [K in keyof Database['public']['Tables']['media_assets']['Insert']]: Database['public']['Tables']['media_assets']['Insert'][K] }>;
        Relationships: [];
      };
    };
    Views: {
      booking_stats: {
        Row: {
          status: BookingStatus;
          count: number;
          total: number;
        };
        Relationships: [];
      };
    };
    Functions: {
      increment_counter: {
        Args: { table_name: string; id: string; column_name: string; amount?: number };
        Returns: undefined;
      };
      set_updated_at: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      handle_new_user: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      get_dashboard_stats: {
        Args: Record<PropertyKey, never>;
        Returns: Record<string, unknown>[];
      };
      get_trending_celebrities: {
        Args: { limit_count?: number };
        Returns: unknown;
      };
    };
    Enums: {
      booking_status: BookingStatus;
      donation_status: DonationStatus;
      fan_card_tier: FanCardTier;
      fan_card_order_status: FanCardOrderStatus;
      network_type: NetworkType;
      payment_method_type: PaymentMethodType;
      proof_status: ProofStatus;
      video_type: VideoType;
      news_status: NewsStatus;
      message_status: MessageStatus;
      media_type: MediaType;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
