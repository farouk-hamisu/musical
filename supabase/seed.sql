-- =============================================================================
-- MUSICAL — seed.sql
-- Content mirroring src/lib/demo.ts so production matches the demo preview.
-- Uses deterministic UUIDs. Run with `supabase db reset` or in the SQL editor.
-- =============================================================================

begin;

-- -----------------------------------------------------------------------------
-- Admin
-- -----------------------------------------------------------------------------
-- Only inserts if the matching auth user exists (created via the admin UI).
insert into public.admins (id, email, name, role)
select id, email, coalesce(raw_user_meta_data ->> 'full_name', split_part(email, '@', 1)), 'admin'
from auth.users
where email = 'admin@musical.com'
on conflict (id) do nothing;

insert into public.profiles (id, full_name, role)
select id, coalesce(raw_user_meta_data ->> 'full_name', 'Admin'), 'admin'
from auth.users
where email = 'admin@musical.com'
on conflict (id) do nothing;

-- -----------------------------------------------------------------------------
-- Categories
-- -----------------------------------------------------------------------------
insert into public.categories (id, name, slug, description, image_url, icon, color, sort_order, is_active) values
  ('00000000-0000-4000-8000-000000000001', 'Actors', 'actors', 'Award-winning screen icons', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop', 'clapperboard', '#D4AF37', 1, true),
  ('00000000-0000-4000-8000-000000000002', 'Musicians', 'musicians', 'Global recording artists', 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop', 'music', '#B8962E', 2, true),
  ('00000000-0000-4000-8000-000000000003', 'Athletes', 'athletes', 'Champions of the game', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop', 'trophy', '#D4AF37', 3, true),
  ('00000000-0000-4000-8000-000000000004', 'Influencers', 'influencers', 'Digital culture makers', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop', 'sparkles', '#E6C96B', 4, true),
  ('00000000-0000-4000-8000-000000000005', 'Content Creators', 'content-creators', 'YouTube & streaming stars', 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop', 'play', '#B8962E', 5, true),
  ('00000000-0000-4000-8000-000000000006', 'Models', 'models', 'Runway & editorial faces', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop', 'camera', '#D4AF37', 6, true),
  ('00000000-0000-4000-8000-000000000007', 'TV Personalities', 'tv-personalities', 'Beloved television hosts', 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop', 'tv', '#E6C96B', 7, true),
  ('00000000-0000-4000-8000-000000000008', 'Business Leaders', 'business-leaders', 'Visionaries who shaped industry', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop', 'briefcase', '#B8962E', 8, true),
  ('00000000-0000-4000-8000-000000000009', 'Comedians', 'comedians', 'The world''s funniest people', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1200&auto=format&fit=crop', 'smile', '#D4AF37', 9, true),
  ('00000000-0000-4000-8000-00000000000a', 'Public Speakers', 'public-speakers', 'Voices that move millions', 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200&auto=format&fit=crop', 'mic', '#E6C96B', 10, true),
  ('00000000-0000-4000-8000-00000000000b', 'Athletic Legends', 'athletic-legends', 'Living legends of sport', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200&auto=format&fit=crop', 'star', '#D4AF37', 11, true);

-- -----------------------------------------------------------------------------
-- Celebrities
-- -----------------------------------------------------------------------------
insert into public.celebrities (
  id, name, slug, category_id, tagline, biography, country, city, languages, genres,
  price_per_event, currency, is_available, popularity, booking_count, followers_count,
  cover_image_url, profile_image_url, gallery, social_media, management, awards, achievements,
  career_timeline, meta_title, meta_description, is_featured, is_trending, is_active, view_count
) values
(
  '00000000-0000-4000-8000-000000000010', 'Morgan Wallen', 'morgan-wallen', '00000000-0000-4000-8000-000000000002',
  'Country music''s biggest superstar',
  'Morgan Wallen (born May 13, 1993) is an American country pop singer from Sneedville, Tennessee. He first gained recognition as a contestant on the sixth season of The Voice in 2014. After signing to Big Loud, he released his debut studio album, If I Know Me (2018), which reached number one on the US Top Country Albums chart and featured his breakout singles "Whiskey Glasses" and "Chasin'' You". Wallen''s second studio album, Dangerous: The Double Album (2021), became the first country album to spend its first seven weeks at number one on the Billboard 200, while his third studio album, One Thing at a Time (2023), spent 19 non-consecutive weeks at number one. Its third single, "Last Night", topped the Billboard Hot 100 and the Year-End Hot 100 chart of 2023. In 2024, he featured on "I Had Some Help" with Post Malone, which became the first song to simultaneously debut atop the Hot 100 and Hot Country Songs charts. His fourth studio album, I''m the Problem (2025), debuted at number one on the Billboard 200 and produced nine top-ten hits on the Hot 100, including the number-one singles "Love Somebody" and "What I Want".',
  'United States', 'Sneedville, Tennessee', array['English'], array['Country','Pop'],
  850000, 'USD', true, 100, 512, 52000000,
  '/morganwallen.jpeg',
  '/morganwallen.jpeg',
  array['/morganwallen.jpeg','https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200'],
  '{"instagram":"https://instagram.com/morganwallen","twitter":"https://twitter.com/morganwallen","youtube":"https://youtube.com/morganwallen","website":"https://morganwallen.example.com"}',
  'Big Loud Records',
  array['ACM Entertainer of the Year','CMT Music Award — Male Video of the Year','Billboard Music Award — Top Country Artist'],
  array['First country album to spend 7 weeks at #1 on the Billboard 200','19 weeks at #1 — "One Thing at a Time"','"Last Night" — #1 on the 2023 Year-End Hot 100'],
  '[{"year":"2014","title":"The Voice — Season 6"},{"year":"2018","title":"Debut album If I Know Me"},{"year":"2021","title":"Dangerous: The Double Album"},{"year":"2023","title":"One Thing at a Time"},{"year":"2024","title":"I Had Some Help with Post Malone"},{"year":"2025","title":"I''m the Problem"}]',
  'Book Morgan Wallen — Music Artist', 'Book country music superstar Morgan Wallen for your event.',
  true, true, true, 3500000
),
(
  '00000000-0000-4000-8000-000000000011', 'Amara Okafor', 'amara-okafor', '00000000-0000-4000-8000-000000000002',
  'Grammy-nominated vocalist & global icon',
  'Amara Okafor is one of the most electrifying voices of her generation. With chart-topping albums, sold-out world tours and a fearless artistic vision, she has redefined contemporary music for millions of fans across five continents. Her concerts are cinematic experiences blending soul, afro-fusion and orchestral grandeur.',
  'Nigeria', 'Lagos', array['English','Yoruba','French'], array['Afro-fusion','R&B','Pop'],
  450000, 'USD', true, 98, 342, 28500000,
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200','https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=1200','https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=1200'],
  '{"instagram":"https://instagram.com/amara","twitter":"https://twitter.com/amara","youtube":"https://youtube.com/amara","website":"https://amara.example.com"}',
  'Okafor Global Entertainment',
  array['Grammy Award — Best Global Album','BET Award — Best International Act','MTV Europe Music Award'],
  array['Sold-out 40-city world tour','Over 1 billion streams','UNICEF Goodwill Ambassador'],
  '[{"year":"2016","title":"Debut Album Aurora","description":"Breakthrough debut reaching #1 in 12 countries"},{"year":"2019","title":"First World Tour"},{"year":"2022","title":"Grammy Nomination"},{"year":"2025","title":"The Cinematic Tour"}]',
  'Book Amara Okafor — Music Artist', 'Book award-winning artist Amara Okafor for your event.',
  true, true, true, 1240000
),
(
  '00000000-0000-4000-8000-000000000012', 'Julian Pierce', 'julian-pierce', '00000000-0000-4000-8000-000000000001',
  'Oscar-winning actor with commanding presence',
  'Julian Pierce has captivated audiences for two decades with a body of work that spans sweeping epics, intimate dramas and box-office record breakers. Known for his intense preparation and magnetic screen presence, he remains one of cinema''s most in-demand leading men.',
  'United Kingdom', 'London', array['English','Spanish'], array['Drama','Action','Period'],
  800000, 'USD', true, 96, 128, 18400000,
  'https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1200','https://images.unsplash.com/photo-1444930694458-01babf71870c?q=80&w=1200'],
  '{"instagram":"https://instagram.com/julian","twitter":"https://twitter.com/julian"}',
  'Sterling Artists Management',
  array['Academy Award — Best Actor','BAFTA Award','Golden Globe Award'],
  array['Highest-grossing actor of the decade','2x Oscar winner','Royal Shakespeare Company alum'],
  '[{"year":"2008","title":"Breakout film debut"},{"year":"2015","title":"First Academy Award"},{"year":"2021","title":"Blockbuster Era"}]',
  'Book Julian Pierce — Actor', 'Book Oscar-winning actor Julian Pierce for your event.',
  true, true, true, 987000
),
(
  '00000000-0000-4000-8000-000000000013', 'Sofia Márquez', 'sofia-marquez', '00000000-0000-4000-8000-000000000006',
  'Supermodel & humanitarian',
  'Sofia Márquez has walked every major runway on Earth and graced over 60 Vogue covers. Beyond fashion, she champions education for girls and has become a defining voice of her generation — equal parts glamour and purpose.',
  'Brazil', 'São Paulo', array['Portuguese','English','French'], array['Fashion','Beauty','Philanthropy'],
  350000, 'USD', true, 93, 210, 22100000,
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200','https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200'],
  '{"instagram":"https://instagram.com/sofia","twitter":"https://twitter.com/sofia"}',
  'Marquez Management Group',
  array['Model of the Year — Vogue','CFDA Fashion Icon Award'],
  array['60+ Vogue covers','Founder, Márquez Foundation'],
  '[{"year":"2013","title":"Runway debut"},{"year":"2017","title":"First Vogue cover"},{"year":"2021","title":"Foundation launch"}]',
  'Book Sofia Marquez — Model', 'Book supermodel Sofia Marquez for your event.',
  true, false, true, 654000
),
(
  '00000000-0000-4000-8000-000000000014', 'Marcus Reid', 'marcus-reid', '00000000-0000-4000-8000-000000000003',
  'World-record sprinter & Olympic champion',
  'Marcus Reid is the fastest man on Earth. A three-time Olympic champion and the current world record holder, he turns raw speed into pure spectacle — a guaranteed headline for any event.',
  'Jamaica', 'Kingston', array['English','Patois'], array['Sprint','Athletics'],
  400000, 'USD', true, 97, 89, 19000000,
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200'],
  '{"instagram":"https://instagram.com/marcus","twitter":"https://twitter.com/marcus"}',
  'Prime Sports Group',
  array['Olympic Gold x3','World Record Holder','World Championship Gold x5'],
  array['World record 9.57s','3x Olympic champion','Brand ambassador for 4 global brands'],
  '[{"year":"2016","title":"Olympic debut"},{"year":"2020","title":"First Olympic gold"},{"year":"2024","title":"World record set"}]',
  'Book Marcus Reid — Athlete', 'Book world-record sprinter Marcus Reid for your event.',
  true, true, true, 512000
),
(
  '00000000-0000-4000-8000-000000000015', 'Aria Brooks', 'aria-brooks', '00000000-0000-4000-8000-000000000004',
  'Digital creator with a devoted global following',
  'Aria Brooks built a media empire from a single phone camera. Today she reaches tens of millions across platforms with content that blends lifestyle, beauty and fearless authenticity.',
  'United States', 'Los Angeles', array['English'], array['Lifestyle','Beauty','Tech'],
  120000, 'USD', true, 88, 154, 31000000,
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200'],
  '{"instagram":"https://instagram.com/aria","tiktok":"https://tiktok.com/@aria","youtube":"https://youtube.com/aria"}',
  'Influence House',
  array['Forbes 30 Under 30','Streamy Award — Lifestyle'],
  array['31M followers across platforms','2x best-selling author'],
  '[{"year":"2018","title":"Channel launch"},{"year":"2021","title":"Forbes 30 Under 30"},{"year":"2024","title":"Global brand tour"}]',
  'Book Aria Brooks — Influencer', 'Book digital creator Aria Brooks for your campaign.',
  false, true, true, 468000
),
(
  '00000000-0000-4000-8000-000000000016', 'Elena Vasquez', 'elena-vasquez', '00000000-0000-4000-8000-00000000000a',
  'Architect of social change & keynote icon',
  'Elena Vasquez speaks to packed auditoriums on four continents. Her talks on resilience, urbanism and human potential have drawn millions of views and transformed how leaders think.',
  'Spain', 'Barcelona', array['Spanish','English','Catalan'], array['Keynote','Leadership','Sustainability'],
  250000, 'USD', true, 91, 67, 8200000,
  'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200'],
  '{"twitter":"https://twitter.com/elena","website":"https://elena.example.com"}',
  'Vasquez Speakers Bureau',
  array['World Economic Forum Speaker','UN Sustainability Advocate'],
  array['34M talk views','Advisor to 12 cities'],
  '[{"year":"2015","title":"First TED talk"},{"year":"2019","title":"Book published"},{"year":"2023","title":"Global tour"}]',
  'Book Elena Vasquez — Speaker', 'Book keynote speaker Elena Vasquez for your summit.',
  true, false, true, 389000
),
(
  '00000000-0000-4000-8000-000000000017', 'Theo Wright', 'theo-wright', '00000000-0000-4000-8000-000000000009',
  'Stand-up legend with a razor-sharp wit',
  'Theo Wright has sold out arenas from Chicago to Cape Town. His observational comedy and effortless crowd work make him a perennial favorite for corporate nights and galas.',
  'United States', 'Chicago', array['English'], array['Stand-up','Corporate Host'],
  180000, 'USD', true, 87, 143, 12400000,
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1527224538127-2104bb71c51b?q=80&w=1200'],
  '{"instagram":"https://instagram.com/theo","twitter":"https://twitter.com/theo"}',
  'Wright Entertainment',
  array['Comedy Central Special x3','Just for Laughs Headliner'],
  array['5 sold-out world tours','Netflix special'],
  '[{"year":"2012","title":"First special"},{"year":"2017","title":"Arena tour"},{"year":"2022","title":"Netflix special"}]',
  'Book Theo Wright — Comedian', 'Book stand-up comedian Theo Wright for your event.',
  false, false, true, 302000
),
(
  '00000000-0000-4000-8000-000000000018', 'Isabella Fontana', 'isabella-fontana', '00000000-0000-4000-8000-000000000007',
  'Primetime host beloved by millions',
  'Isabella Fontana has hosted the most-watched primetime shows for a decade. Warm, sharp and effortlessly charismatic, she elevates award shows, galas and brand events alike.',
  'Italy', 'Milan', array['Italian','English','French'], array['Hosting','TV','Events'],
  220000, 'USD', true, 90, 98, 9700000,
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200'],
  '{"instagram":"https://instagram.com/isabella"}',
  'Fontana Media',
  array['TV Host of the Year x4','International Emmy Nominee'],
  array['10 years of primetime hosting','Global ambassador, Lumen Group'],
  '[{"year":"2014","title":"Primetime debut"},{"year":"2019","title":"Host of the Year"},{"year":"2024","title":"International Emmy nod"}]',
  'Book Isabella Fontana — TV Host', 'Book primetime host Isabella Fontana for your event.',
  true, false, true, 230000
),
(
  '00000000-0000-4000-8000-000000000019', 'Daniel Mensah', 'daniel-mensah', '00000000-0000-4000-8000-000000000008',
  'Tech visionary & serial founder',
  'Daniel Mensah founded two unicorns before turning thirty and now invests in the next generation of African founders. A magnetic storyteller, he is one of the most requested voices in business today.',
  'Ghana', 'Accra', array['English','Twi'], array['Entrepreneurship','Technology','Investment'],
  200000, 'USD', true, 86, 52, 5400000,
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200'],
  '{"twitter":"https://twitter.com/daniel","linkedin":"https://linkedin.com/in/daniel","website":"https://mensah.example.com"}',
  'Mensah Ventures',
  array['Forbes Midas List','E&Y Entrepreneur of the Year'],
  array['2 unicorn exits','500 startups funded'],
  '[{"year":"2015","title":"First unicorn"},{"year":"2019","title":"Second exit"},{"year":"2023","title":"Foundation milestone"}]',
  'Book Daniel Mensah — Business Leader', 'Book tech visionary Daniel Mensah for your summit.',
  false, false, true, 198000
),
(
  '00000000-0000-4000-8000-00000000001a', 'Liam Foster', 'liam-foster', '00000000-0000-4000-8000-000000000005',
  'Adventurer & storyteller for the streaming age',
  'Liam Foster turns the world''s most remote places into must-watch content. From Arctic expeditions to desert ultramarathons, his films and streams have built an audience obsessed with the extraordinary.',
  'Australia', 'Sydney', array['English'], array['Travel','Adventure','Film'],
  95000, 'USD', true, 82, 41, 8700000,
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200'],
  '{"youtube":"https://youtube.com/liam","instagram":"https://instagram.com/liam"}',
  'Foster Explorations',
  array['Streamy Award — Adventure','Webby Nominee'],
  array['Documentary series on 3 networks','First to cross 5 deserts'],
  '[{"year":"2019","title":"Channel launch"},{"year":"2021","title":"Documentary series"},{"year":"2024","title":"5-desert challenge"}]',
  'Book Liam Foster — Content Creator', 'Book adventurer Liam Foster for your brand campaign.',
  false, false, true, 231000
),
(
  '00000000-0000-4000-8000-00000000001b', 'Nadia Hassan', 'nadia-hassan', '00000000-0000-4000-8000-000000000002',
  'Soaring operatic voice & crossover star',
  'Nadia Hassan bridges classical tradition and modern pop with a voice critics call otherworldly. Her performances have lit up opera houses, arenas and televised galas worldwide.',
  'Egypt', 'Cairo', array['Arabic','English','French'], array['Opera','Classical','Crossover'],
  160000, 'USD', true, 84, 63, 3100000,
  'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200'],
  '{"instagram":"https://instagram.com/nadia","youtube":"https://youtube.com/nadia"}',
  'Cairo Arts Management',
  array['Arab Music Award','Crossover Album of the Year'],
  array['Performed for 3 heads of state','Global classical chart #1'],
  '[{"year":"2017","title":"Opera debut"},{"year":"2020","title":"First arena tour"},{"year":"2023","title":"Crossover album #1"}]',
  'Book Nadia Hassan — Artist', 'Book opera star Nadia Hassan for your gala.',
  false, false, true, 185000
),
(
  '00000000-0000-4000-8000-00000000001c', 'Rhea Kapoor', 'rhea-kapoor', '00000000-0000-4000-8000-000000000002',
  'Playback sensation with a billion streams',
  'Rhea Kapoor is India''s most-streamed female vocalist. Her honeyed voice has scored the biggest films of the decade and her live shows are legendary for their warmth and energy.',
  'India', 'Mumbai', array['Hindi','English','Punjabi'], array['Playback','Pop','Bollywood'],
  300000, 'USD', true, 95, 276, 42000000,
  'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1920&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=800&auto=format&fit=crop',
  array['https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200','https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200'],
  '{"instagram":"https://instagram.com/rhea","twitter":"https://twitter.com/rhea","youtube":"https://youtube.com/rhea"}',
  'Kapoor Music Co.',
  array['Filmfare Award x5','IIFA Global Icon'],
  array['2 billion streams','Face of 3 global brands'],
  '[{"year":"2014","title":"Playback debut"},{"year":"2018","title":"First solo tour"},{"year":"2023","title":"Global arena tour"}]',
  'Book Rhea Kapoor — Artist', 'Book playback sensation Rhea Kapoor for your event.',
  true, true, true, 745000
);

-- -----------------------------------------------------------------------------
-- Event categories & events
-- -----------------------------------------------------------------------------
insert into public.event_categories (id, name, slug) values
  ('00000000-0000-4000-8000-000000000021', 'Concerts', 'concerts'),
  ('00000000-0000-4000-8000-000000000022', 'Tours', 'tours'),
  ('00000000-0000-4000-8000-000000000023', 'Live Shows', 'live-shows'),
  ('00000000-0000-4000-8000-000000000024', 'TV Appearances', 'tv-appearances'),
  ('00000000-0000-4000-8000-000000000025', 'Award Ceremonies', 'award-ceremonies'),
  ('00000000-0000-4000-8000-000000000026', 'Festivals', 'festivals');

insert into public.events (id, title, slug, description, category_id, image_url, venue, location, city, country, starts_at, ends_at, ticket_price, currency, is_featured, is_active) values
  ('00000000-0000-4000-8000-000000000031', 'The Cinematic Tour — London', 'cinematic-tour-london', 'Amara Okafor brings her cinematic world tour to London.', '00000000-0000-4000-8000-000000000021', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920', 'The O2 Arena', 'Peninsula Square', 'London', 'United Kingdom', '2026-03-14T19:00:00Z', '2026-03-14T23:00:00Z', 89, 'USD', true, true),
  ('00000000-0000-4000-8000-000000000032', 'Global Music Awards', 'global-music-awards', 'The night music celebrates its brightest stars.', '00000000-0000-4000-8000-000000000025', 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1920', 'Michelle Obama Arena', 'Century Park', 'Los Angeles', 'United States', '2026-02-07T20:00:00Z', '2026-02-07T23:00:00Z', 250, 'USD', true, true),
  ('00000000-0000-4000-8000-000000000033', 'Rhea Kapoor — A Night of Melodies', 'rhea-night-melodies', 'An acoustic evening with the playback sensation.', '00000000-0000-4000-8000-000000000023', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1920', 'Jio World Centre', 'Main Auditorium', 'Mumbai', 'India', '2026-04-02T18:30:00Z', '2026-04-02T22:30:00Z', 120, 'USD', false, true),
  ('00000000-0000-4000-8000-000000000034', 'Comedy Grand Slam', 'comedy-grand-slam', 'Theo Wright headlines the biggest comedy night of the year.', '00000000-0000-4000-8000-000000000023', 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?q=80&w=1920', 'United Center', 'Madhouse on Madison', 'Chicago', 'United States', '2026-05-16T19:30:00Z', '2026-05-16T23:00:00Z', 75, 'USD', true, true),
  ('00000000-0000-4000-8000-000000000035', 'Speed and Glory Invitational', 'speed-glory-invitational', 'Marcus Reid headlines an evening of athletic excellence.', '00000000-0000-4000-8000-000000000022', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1920', 'National Stadium', 'Olympic Lane', 'Kingston', 'Jamaica', '2026-06-20T16:00:00Z', '2026-06-20T19:00:00Z', 60, 'USD', false, true),
  ('00000000-0000-4000-8000-000000000036', 'Primetime Live — Studio Audience', 'primetime-live-studio', 'Be in the room for Aria Brooks'' biggest show of the season.', '00000000-0000-4000-8000-000000000024', 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1920', 'Hudson Studios', 'Stage 3', 'New York', 'United States', '2026-03-30T14:00:00Z', '2026-03-30T17:00:00Z', 40, 'USD', false, true);

-- -----------------------------------------------------------------------------
-- News categories & news
-- -----------------------------------------------------------------------------
insert into public.news_categories (id, name, slug) values
  ('00000000-0000-4000-8000-000000000041', 'Music', 'music'),
  ('00000000-0000-4000-8000-000000000042', 'Film & TV', 'film-tv'),
  ('00000000-0000-4000-8000-000000000043', 'Sports', 'sports'),
  ('00000000-0000-4000-8000-000000000044', 'Fashion', 'fashion'),
  ('00000000-0000-4000-8000-000000000045', 'Business', 'business'),
  ('00000000-0000-4000-8000-000000000046', 'Industry', 'industry');

insert into public.news (id, title, slug, excerpt, content, cover_image_url, category_id, author, published_at, status, tags, meta_title, meta_description, is_featured, view_count) values
  (
    '00000000-0000-4000-8000-000000000051',
    'Amara Okafor Announces "The Cinematic Tour" — 40 Cities Across Five Continents',
    'amara-cinematic-tour-announced',
    'The Grammy-nominated star unveils her most ambitious live production to date, with stops in London, Lagos, New York, Dubai and Sydney.',
    'Amara Okafor has announced her most ambitious live production to date. "The Cinematic Tour" will visit 40 cities across five continents, fusing orchestral grandeur, afro-fusion and cutting-edge stage design.

In an exclusive interview with MUSICAL, Okafor described the tour as "a love letter to the fans who built this with me."

Tickets for the opening leg go on sale next week, with VIP and meet-and-greet experiences available exclusively through the MUSICAL platform.',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920', '00000000-0000-4000-8000-000000000041', 'MUSICAL Editorial', '2026-07-28T10:00:00Z', 'published', array['music','tour'], 'Amara Okafor Announces The Cinematic Tour', 'Amara Okafor unveils a 40-city cinematic world tour.', true, 89200
  ),
  (
    '00000000-0000-4000-8000-000000000052',
    'Julian Pierce Signs First-Look Deal with Major Studio',
    'julian-pierce-first-look-deal',
    'The two-time Oscar winner will produce and star in a slate of prestige projects through his new banner.',
    'Julian Pierce has signed a first-look producing deal that cements his transition from leading man to studio power. His banner will develop a slate of prestige projects spanning drama, documentary and original series.

Pierce remains repped by Sterling Artists Management and is available for select public appearances through MUSICAL.',
    'https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1920', '00000000-0000-4000-8000-000000000042', 'MUSICAL Editorial', '2026-07-25T09:30:00Z', 'published', array['film','acting'], 'Julian Pierce Signs First-Look Deal', 'The two-time Oscar winner signs a first-look producing deal.', false, 54000
  ),
  (
    '00000000-0000-4000-8000-000000000053',
    'Marcus Reid Reflects on World Record: "The Work Never Stops"',
    'marcus-reid-world-record-interview',
    'In a rare interview, the fastest man on Earth opens up about obsession, sacrifice and what comes next.',
    'Marcus Reid set the world sprint record on a Paris evening that will be remembered for generations. In a rare interview, he shares the training philosophy, the setbacks, and the relentless pursuit of a second faster.

Reid is represented by Prime Sports Group and appears at select corporate events through MUSICAL.',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1920', '00000000-0000-4000-8000-000000000043', 'MUSICAL Editorial', '2026-07-20T14:00:00Z', 'published', array['sports','records'], 'Marcus Reid Reflects on World Record', 'Marcus Reid opens up about obsession and sacrifice.', true, 121000
  ),
  (
    '00000000-0000-4000-8000-000000000054',
    'Sofia Márquez Named Global Ambassador for Sustainable Fashion Initiative',
    'sofia-marquez-sustainable-fashion',
    'The supermodel''s foundation partners with 40 fashion houses to reshape the industry''s environmental footprint.',
    'Sofia Márquez has been named the global ambassador for a major sustainable fashion initiative uniting 40 of the world''s most influential houses.

The partnership extends the work of the Márquez Foundation, which has funded education for 30,000 girls since its founding.',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1920', '00000000-0000-4000-8000-000000000044', 'MUSICAL Editorial', '2026-07-16T11:00:00Z', 'published', array['fashion','sustainability'], 'Sofia Marquez Named Sustainability Ambassador', 'The supermodel becomes global ambassador for sustainable fashion.', false, 41000
  ),
  (
    '00000000-0000-4000-8000-000000000055',
    'MUSICAL Now Offers VIP Experiences for Award Season',
    'musical-vip-award-season',
    'From backstage access to private dinners, the platform expands its exclusive experiences for this year''s biggest nights.',
    'As award season approaches, MUSICAL is expanding its suite of VIP experiences — including backstage access at select ceremonies, private dinners with nominees, and red-carpet concierge services.

All experiences are managed end-to-end by the MUSICAL team with dedicated 24/7 support.',
    'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1920', '00000000-0000-4000-8000-000000000046', 'MUSICAL Editorial', '2026-07-12T08:00:00Z', 'published', array['platform','experiences'], 'MUSICAL Now Offers VIP Experiences for Award Season', 'MUSICAL expands exclusive VIP experiences for award season.', false, 27000
  ),
  (
    '00000000-0000-4000-8000-000000000056',
    'Daniel Mensah''s Foundation Funds 500th Startup',
    'daniel-mensah-500-startups',
    'The tech visionary''s commitment to African entrepreneurship reaches a new milestone.',
    'Daniel Mensah''s foundation has funded its 500th African startup, cementing its place as one of the continent''s most active early-stage backers.

Mensah remains a sought-after speaker on entrepreneurship and technology and can be booked through MUSICAL for corporate events and summits.',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1920', '00000000-0000-4000-8000-000000000045', 'MUSICAL Editorial', '2026-07-08T15:00:00Z', 'published', array['business','philanthropy'], 'Daniel Mensah Foundation Funds 500th Startup', 'Daniel Mensah''s foundation reaches a major milestone.', false, 19000
  );

-- -----------------------------------------------------------------------------
-- Fan cards
-- -----------------------------------------------------------------------------
insert into public.fan_cards (id, tier, name, price, currency, duration_months, benefits, badge_color, sort_order, is_active, is_featured) values
  ('00000000-0000-4000-8000-000000000061', 'silver', 'Silver', 99, 'USD', 12, to_jsonb(array['Digital membership card','Priority ticket alerts','Exclusive event access','Monthly newsletter']), '#C0C0C0', 1, true, false),
  ('00000000-0000-4000-8000-000000000062', 'gold', 'Gold', 249, 'USD', 12, to_jsonb(array['Everything in Silver','1x annual meet & greet entry','Early access to fan sales','10% off bookings']), '#D4AF37', 2, true, false),
  ('00000000-0000-4000-8000-000000000063', 'platinum', 'Platinum', 499, 'USD', 12, to_jsonb(array['Everything in Gold','2x annual meet & greet entry','Exclusive merch drops','Birthday video message','15% off bookings']), '#B9C0C7', 3, true, false),
  ('00000000-0000-4000-8000-000000000064', 'diamond', 'Diamond', 999, 'USD', 12, to_jsonb(array['Everything in Platinum','Priority booking concierge','Backstage access at select shows','Limited edition physical card','25% off bookings']), '#A3C3DD', 4, true, false),
  ('00000000-0000-4000-8000-000000000065', 'vip_elite', 'VIP Elite', 2999, 'USD', 12, to_jsonb(array['Everything in Diamond','Private dinner with celebrities','Dedicated 24/7 VIP manager','Invitations to exclusive launches','Complimentary annual event']), '#F0D98C', 5, true, true);

-- -----------------------------------------------------------------------------
-- Gallery
-- -----------------------------------------------------------------------------
insert into public.gallery_images (id, title, image_url, alt_text, tags, folder, width, height, category_id, celebrity_id, is_featured, sort_order, is_active) values
  ('00000000-0000-4000-8000-000000000071', 'Aurora Tour — Lagos', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200', 'Concert under lights', array['tour','concert'], 'concerts', 1200, 800, '00000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000011', true, 1, true),
  ('00000000-0000-4000-8000-000000000072', 'Fashion Week Paris', 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200', 'Runway moment', array['fashion'], 'fashion', 800, 1200, '00000000-0000-4000-8000-000000000006', '00000000-0000-4000-8000-000000000013', true, 2, true),
  ('00000000-0000-4000-8000-000000000073', 'Olympic Sprint Final', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200', 'Track race', array['sport'], 'sports', 1200, 800, '00000000-0000-4000-8000-000000000003', '00000000-0000-4000-8000-000000000014', true, 3, true),
  ('00000000-0000-4000-8000-000000000074', 'Studio Session', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200', 'Recording studio', array['music'], 'concerts', 1200, 800, '00000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000011', false, 4, true),
  ('00000000-0000-4000-8000-000000000075', 'Red Carpet Premiere', 'https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1200', 'Premiere night', array['premiere'], 'events', 800, 1200, '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000012', true, 5, true),
  ('00000000-0000-4000-8000-000000000076', 'Comedy Arena Show', 'https://images.unsplash.com/photo-1527224538127-2104bb71c51b?q=80&w=1200', 'Comedy stage', array['comedy'], 'events', 1200, 800, '00000000-0000-4000-8000-000000000009', '00000000-0000-4000-8000-000000000017', false, 6, true),
  ('00000000-0000-4000-8000-000000000077', 'Bollywood Tour', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200', 'Concert lights', array['tour'], 'concerts', 1200, 800, '00000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-00000000001c', true, 7, true),
  ('00000000-0000-4000-8000-000000000078', 'Travel Film Still', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200', 'Travel destination', array['travel'], 'travel', 1200, 800, '00000000-0000-4000-8000-000000000004', '00000000-0000-4000-8000-00000000001a', false, 8, true),
  ('00000000-0000-4000-8000-000000000079', 'Studio Portrait', 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000', 'Portrait', array['portrait'], 'portraits', 800, 1000, '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000012', false, 9, true),
  ('00000000-0000-4000-8000-00000000007a', 'Fashion Editorial', 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200', 'Editorial shoot', array['fashion'], 'fashion', 800, 1200, '00000000-0000-4000-8000-000000000006', '00000000-0000-4000-8000-000000000013', true, 10, true),
  ('00000000-0000-4000-8000-00000000007b', 'Award Ceremony', 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200', 'Awards stage', array['awards'], 'events', 1200, 800, '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000018', true, 11, true),
  ('00000000-0000-4000-8000-00000000007c', 'Backstage', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200', 'Backstage moment', array['backstage'], 'events', 1200, 800, '00000000-0000-4000-8000-000000000004', null, false, 12, true);

-- -----------------------------------------------------------------------------
-- Videos
-- -----------------------------------------------------------------------------
insert into public.videos (id, title, slug, description, video_url, thumbnail_url, video_type, celebrity_id, duration_seconds, views, is_featured, is_active, sort_order) values
  ('00000000-0000-4000-8000-000000000081', 'Amara Okafor — The Cinematic Tour Official Trailer', 'amara-cinematic-tour', 'Step inside the most ambitious arena tour of the year.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200', 'trailer', '00000000-0000-4000-8000-000000000011', 112, 4800000, true, true, 1),
  ('00000000-0000-4000-8000-000000000082', 'Julian Pierce — Inside "The Cartographer"', 'julian-cartographer', 'An intimate behind-the-scenes with the Oscar-winning actor.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', 'https://images.unsplash.com/photo-1500674425229-f692875b0ab7?q=80&w=1200', 'behind_the_scenes', '00000000-0000-4000-8000-000000000012', 320, 2100000, true, true, 2),
  ('00000000-0000-4000-8000-000000000083', 'Rhea Kapoor — Live at the Grand Arena', 'rhea-live-grand-arena', 'Full performance from the record-breaking tour.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200', 'performance', '00000000-0000-4000-8000-00000000001c', 540, 9200000, true, true, 3),
  ('00000000-0000-4000-8000-000000000084', 'Elena Vasquez — The Architecture of Hope', 'elena-architecture-hope', 'Her most-viewed talk, in full.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1200', 'interview', '00000000-0000-4000-8000-000000000016', 1120, 34000000, true, true, 4),
  ('00000000-0000-4000-8000-000000000085', 'Marcus Reid — Breaking the Record', 'marcus-breaking-record', 'The world-record run, frame by frame.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200', 'behind_the_scenes', '00000000-0000-4000-8000-000000000014', 240, 15000000, false, true, 5),
  ('00000000-0000-4000-8000-000000000086', 'Amara Okafor — Behind the Scenes', 'amara-behind-the-scenes', 'Studio sessions and tour life.', 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200', 'behind_the_scenes', '00000000-0000-4000-8000-000000000011', 280, 3100000, false, true, 6);

-- -----------------------------------------------------------------------------
-- Testimonials
-- -----------------------------------------------------------------------------
insert into public.testimonials (id, client_name, client_role, company, quote, avatar_url, rating, is_featured, sort_order, is_active) values
  ('00000000-0000-4000-8000-000000000091', 'Charlotte Whitmore', 'Event Director', 'Whitmore & Co', 'MUSICAL delivered an experience our guests will never forget. From the first call to the final applause, every detail was handled with world-class precision.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200', 5, true, 1, true),
  ('00000000-0000-4000-8000-000000000092', 'Derek Adigun', 'Managing Partner', 'Adigun Capital', 'Booking a global icon for our annual summit felt effortless. The verification process and management support gave us total confidence.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200', 5, true, 2, true),
  ('00000000-0000-4000-8000-000000000093', 'Mia Nakamura', 'Producer', 'Nakamura Entertainment', 'The fan card program has transformed how we engage with our audience. The digital cards and QR experiences are beautifully executed.', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200', 5, true, 3, true),
  ('00000000-0000-4000-8000-000000000094', 'Oliver Hayes', 'Founder', 'Hayes Hospitality', 'Three bookings, three flawless events. MUSICAL is now the only platform we use for celebrity appearances.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200', 4, false, 4, true);

-- -----------------------------------------------------------------------------
-- FAQs
-- -----------------------------------------------------------------------------
insert into public.faqs (id, question, answer, category, sort_order, is_active) values
  ('00000000-0000-4000-8000-0000000000a1', 'How do I book a celebrity?', 'Simply search for your favorite celebrity, select the experience you need, and submit the booking form with your event details. Our management team reviews every request and confirms within 48 hours.', 'Booking', 1, true),
  ('00000000-0000-4000-8000-0000000000a2', 'Do I need an account to book?', 'No. MUSICAL is designed to be effortless. You can book, donate, and purchase fan cards without creating an account. Only our administrators hold accounts.', 'Booking', 2, true),
  ('00000000-0000-4000-8000-0000000000a3', 'What payment methods are accepted?', 'We accept bank transfer, Bitcoin, Ethereum, USDT, USDC, BNB and Solana. After payment, simply upload your proof and our team verifies it promptly.', 'Payments', 3, true),
  ('00000000-0000-4000-8000-0000000000a4', 'How are celebrities verified?', 'Every talent on MUSICAL is verified against official representation, credentials and a rigorous identity process before their profile is published.', 'Trust', 4, true),
  ('00000000-0000-4000-8000-0000000000a5', 'What are fan cards?', 'Fan cards are exclusive memberships that unlock perks like priority tickets, meet & greets, birthday video messages and more. Cards are delivered digitally with a unique card number and QR code.', 'Fan Cards', 5, true),
  ('00000000-0000-4000-8000-0000000000a6', 'Can donations be anonymous?', 'Yes. You can choose to donate anonymously at any time. Your identity will never be displayed publicly.', 'Donations', 6, true);

-- -----------------------------------------------------------------------------
-- Sponsors & partners
-- -----------------------------------------------------------------------------
insert into public.sponsors (id, name, slug, logo_url, website_url, sort_order, is_active) values
  ('00000000-0000-4000-8000-0000000000b1', 'Aurora Records', 'aurora-records', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Aurora+Records', 'https://example.com', 1, true),
  ('00000000-0000-4000-8000-0000000000b2', 'Vantage Bank', 'vantage-bank', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Vantage', 'https://example.com', 2, true),
  ('00000000-0000-4000-8000-0000000000b3', 'Lumen Group', 'lumen-group', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=LUMEN', 'https://example.com', 3, true),
  ('00000000-0000-4000-8000-0000000000b4', 'Meridian Airlines', 'meridian-airlines', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Meridian', 'https://example.com', 4, true),
  ('00000000-0000-4000-8000-0000000000b5', 'Crest Hotels', 'crest-hotels', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Crest', 'https://example.com', 5, true),
  ('00000000-0000-4000-8000-0000000000b6', 'Pulse Networks', 'pulse-networks', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Pulse', 'https://example.com', 6, true);

insert into public.partners (id, name, slug, logo_url, website_url, sort_order, is_active) values
  ('00000000-0000-4000-8000-0000000000c1', 'Global Music Awards', 'global-music-awards', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=GMA', 'https://example.com', 1, true),
  ('00000000-0000-4000-8000-0000000000c2', 'Fashion Week Alliance', 'fashion-week-alliance', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=FWA', 'https://example.com', 2, true),
  ('00000000-0000-4000-8000-0000000000c3', 'The Concert Collective', 'concert-collective', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=CC', 'https://example.com', 3, true),
  ('00000000-0000-4000-8000-0000000000c4', 'Starlight Foundation', 'starlight-foundation', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Starlight', 'https://example.com', 4, true),
  ('00000000-0000-4000-8000-0000000000c5', 'Premiere Network', 'premiere-network', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Premiere', 'https://example.com', 5, true),
  ('00000000-0000-4000-8000-0000000000c6', 'Iconic Sports Group', 'iconic-sports-group', 'https://placehold.co/240x80/0A0A0A/D4AF37?text=Iconic', 'https://example.com', 6, true);

-- -----------------------------------------------------------------------------
-- Payment methods, crypto wallets, bank accounts
-- -----------------------------------------------------------------------------
insert into public.payment_methods (id, name, slug, type, description, instructions, is_active, sort_order) values
  ('00000000-0000-4000-8000-0000000000d1', 'Bank Transfer', 'bank-transfer', 'bank', 'Pay securely via international bank transfer.', 'After booking, use the bank details provided and upload your transfer receipt.', true, 1),
  ('00000000-0000-4000-8000-0000000000d2', 'Bitcoin', 'bitcoin', 'crypto', 'Pay with BTC from any wallet.', 'Send to the wallet shown and upload your transaction hash as proof.', true, 2),
  ('00000000-0000-4000-8000-0000000000d3', 'Ethereum', 'ethereum', 'crypto', 'Pay with ETH on the Ethereum network.', 'Send to the wallet shown and upload your transaction hash as proof.', true, 3),
  ('00000000-0000-4000-8000-0000000000d4', 'USDT', 'usdt', 'crypto', 'Pay with USDT (TRC-20 / ERC-20).', 'Send to the wallet shown and upload your transaction hash as proof.', true, 4);

insert into public.crypto_wallets (id, network, network_label, address, is_active) values
  ('00000000-0000-4000-8000-0000000000e1', 'bitcoin', 'Bitcoin (BTC)', 'bc1qmusical0000000000000000000000000000000', true),
  ('00000000-0000-4000-8000-0000000000e2', 'ethereum', 'Ethereum (ETH)', '0xMusical00000000000000000000000000000000', true),
  ('00000000-0000-4000-8000-0000000000e3', 'usdt', 'Tether (USDT — TRC-20)', 'TMusical0000000000000000000000000000000', true),
  ('00000000-0000-4000-8000-0000000000e4', 'usdc', 'USD Coin (USDC)', '0xMusical00000000000000000000000000000001', true),
  ('00000000-0000-4000-8000-0000000000e5', 'bnb', 'Binance Coin (BNB)', '0xMusical00000000000000000000000000000002', true),
  ('00000000-0000-4000-8000-0000000000e6', 'solana', 'Solana (SOL)', 'Musical00000000000000000000000000000000000', true);

insert into public.bank_accounts (id, bank_name, account_name, account_number, swift_code, country, currency, is_active) values
  ('00000000-0000-4000-8000-0000000000f1', 'Vantage International Bank', 'MUSICAL Ltd', 'VT9 1002 4000 7788', 'VNTBGB2L', 'United Kingdom', 'USD', true);

-- -----------------------------------------------------------------------------
-- Homepage sections
-- -----------------------------------------------------------------------------
insert into public.homepage_sections (id, key, title, subtitle, description, button_label, button_link, image_url, video_url, content, order_index, is_visible, settings) values
  ('00000000-0000-4000-8000-000000000101', 'hero', 'Where the World Meets Its Icons', 'MUSICAL', 'Book the most celebrated names in entertainment. Curated, verified, and managed with uncompromising luxury.', 'Book a Celebrity', '/booking', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920', null, '{}', 1, true, '{}'),
  ('00000000-0000-4000-8000-000000000102', 'featured', 'Featured Celebrities', 'The A-List', 'Talent in its finest form — hand-selected icons at the top of their craft.', 'View all', '/celebrities', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920', null, '{}', 2, true, '{}'),
  ('00000000-0000-4000-8000-000000000103', 'experiences', 'Exclusive Experiences', 'Beyond the Stage', 'From private events to birthday wishes, access moments money can''t usually buy.', 'Explore experiences', '/how-it-works', 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1920', null, '{}', 3, true, '{}');

-- -----------------------------------------------------------------------------
-- Site settings & SEO settings
-- -----------------------------------------------------------------------------
insert into public.site_settings (id, key, value) values
  ('00000000-0000-4000-8000-000000000111', 'site_name', '"MUSICAL"'),
  ('00000000-0000-4000-8000-000000000112', 'tagline', '"Luxury Celebrity Booking Platform"'),
  ('00000000-0000-4000-8000-000000000113', 'contact_email', '"concierge@musical.example"'),
  ('00000000-0000-4000-8000-000000000114', 'contact_phone', '"+1 (212) 555-0100"'),
  ('00000000-0000-4000-8000-000000000115', 'social_instagram', '"https://instagram.com/musical"'),
  ('00000000-0000-4000-8000-000000000116', 'social_twitter', '"https://twitter.com/musical"'),
  ('00000000-0000-4000-8000-000000000117', 'social_youtube', '"https://youtube.com/musical"'),
  ('00000000-0000-4000-8000-000000000118', 'announcement_banner', '""'),
  ('00000000-0000-4000-8000-000000000119', 'support_email', '"support@musical.example"');

insert into public.seo_settings (id, page_path, title, description, keywords, is_noindex) values
  ('00000000-0000-4000-8000-000000000121', '/', 'MUSICAL — Luxury Celebrity Booking Platform', 'Book world-class celebrities for your event. Donate, purchase fan cards, and access exclusive experiences.', array['celebrity booking','luxury events'], false),
  ('00000000-0000-4000-8000-000000000122', '/celebrities', 'Browse Celebrities — MUSICAL', 'Browse and book verified global talent on the premier celebrity booking platform.', array['celebrity talent'], false),
  ('00000000-0000-4000-8000-000000000123', '/booking', 'Book a Celebrity — MUSICAL', 'Submit a booking request for any celebrity on MUSICAL.', array['book celebrity'], false),
  ('00000000-0000-4000-8000-000000000124', '/events', 'Events — MUSICAL', 'Discover concerts, award ceremonies and live shows available through MUSICAL.', array['celebrity events'], false),
  ('00000000-0000-4000-8000-000000000125', '/news', 'News — MUSICAL', 'The latest stories from the world of entertainment.', array['entertainment news'], false),
  ('00000000-0000-4000-8000-000000000126', '/fan-cards', 'Fan Cards — MUSICAL', 'Join the inner circle with exclusive MUSICAL fan card memberships.', array['fan cards'], false),
  ('00000000-0000-4000-8000-000000000127', '/donate', 'Donate — MUSICAL', 'Support MUSICAL and the causes our icons believe in.', array['donate'], false),
  ('00000000-0000-4000-8000-000000000128', '/admin', 'Admin — MUSICAL', '', array['admin'], true);

commit;
