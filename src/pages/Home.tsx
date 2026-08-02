import { SEO } from '@/lib/seo.tsx';
import { Hero } from '@/components/home/Hero';
import { FeaturedCelebrities } from '@/components/home/FeaturedCelebrities';
import { Categories } from '@/components/home/Categories';
import { Trending } from '@/components/home/Trending';
import { Experiences } from '@/components/home/Experiences';
import { WhyChoose } from '@/components/home/WhyChoose';
import { HowItWorks } from '@/components/home/HowItWorks';
import { FeaturedEvents } from '@/components/home/FeaturedEvents';
import { FanCardMembership } from '@/components/home/FanCardMembership';
import { DonationSection } from '@/components/home/DonationSection';
import { VideoShowcase } from '@/components/home/VideoShowcase';
import { GalleryTeaser } from '@/components/home/GalleryTeaser';
import { Testimonials } from '@/components/home/Testimonials';
import { NewsSection } from '@/components/home/NewsSection';
import { BrandsAndPartners } from '@/components/home/BrandsAndPartners';
import { Newsletter } from '@/components/home/Newsletter';

export default function Home() {
  return (
    <>
      <SEO
        jsonLd={[
          {
            '@type': 'WebSite',
            name: 'MUSICAL',
            url: '/',
          },
          {
            '@type': 'EntertainmentBusiness',
            name: 'MUSICAL',
            description: 'Luxury celebrity booking platform',
          },
        ]}
      />
      <Hero />
      <BrandsAndPartners />
      <FeaturedCelebrities />
      <Categories />
      <Trending />
      <Experiences />
      <WhyChoose />
      <HowItWorks />
      <FeaturedEvents />
      <FanCardMembership />
      <DonationSection />
      <VideoShowcase />
      <GalleryTeaser />
      <Testimonials />
      <NewsSection />
      <Newsletter />
    </>
  );
}
