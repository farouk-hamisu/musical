import { SEO } from '@/lib/seo.tsx';

const CONTENT: Record<string, { title: string; body: string[] }> = {
  terms: {
    title: 'Terms of Service',
    body: [
      'These Terms govern your use of MUSICAL, a celebrity booking platform. By using the platform you agree to these Terms.',
      '1. Services. MUSICAL provides booking facilitation, donations, fan card memberships, and event discovery. We are a platform; the engagement agreement is between you and the talent and/or their management.',
      '2. Bookings. All booking requests are subject to availability and confirmation by our management team. Prices displayed are starting prices and final terms are confirmed in writing.',
      '3. Payments. Payments may be made by bank transfer or supported cryptocurrencies. All payments must be accompanied by verifiable proof. Unverified payments may delay booking confirmation.',
      '4. Donations. Donations are voluntary contributions to causes championed by artists. Receipts are provided upon verification. Donations are non-refundable except where required by law.',
      '5. Fan Cards. Membership benefits are as described at the point of purchase. Cards are digital, personal, and non-transferable.',
      '6. Acceptable Use. You agree not to misuse the platform, attempt unauthorized access, or engage in fraudulent activity.',
      '7. Liability. MUSICAL is not liable for acts or omissions of third-party talent beyond our reasonable control.',
      '8. Changes. We may update these Terms from time to time. Continued use constitutes acceptance.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Your privacy is central to how we operate. This policy explains what we collect and how we use it.',
      '1. Information we collect. We collect information you provide when booking, donating, ordering fan cards, subscribing, or contacting us — including name, email, phone, and event details.',
      '2. How we use it. We use this information to process requests, send confirmations and receipts, improve our services, and communicate about your transactions.',
      '3. No visitor accounts. Visitors do not create accounts. We do not sell your personal information.',
      '4. Data security. We use encryption, access controls and monitoring to protect your data. Payment proofs are stored securely with restricted access.',
      '5. Cookies. We use essential cookies and, where applicable, analytics cookies. You may disable cookies in your browser.',
      '6. Your rights. You may request access to, correction of, or deletion of your personal data by contacting us at privacy@musical.com.',
      '7. Retention. We retain data only as long as needed for the purposes described or as required by law.',
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    body: [
      'This policy explains how MUSICAL uses cookies and similar technologies.',
      '1. Essential cookies. These are required for the website to function, including security and session management.',
      '2. Preference cookies. These remember choices such as light/dark mode.',
      '3. Analytics. We use privacy-respecting analytics to understand how the site is used and improve performance.',
      '4. Managing cookies. You can control cookies through your browser settings. Disabling certain cookies may affect functionality.',
    ],
  },
};

export default function Legal({ kind }: { kind: 'terms' | 'privacy' | 'cookies' }) {
  const content = CONTENT[kind];
  return (
    <>
      <SEO title={content.title} description={`${content.title} for the MUSICAL platform.`} url={`/${kind}`} />
      <section className="bg-ivory pb-24 pt-32 dark:bg-primary md:pt-40">
        <div className="container-lux max-w-3xl">
          <p className="eyebrow mb-4 text-accent-deep dark:text-accent-soft">Legal</p>
          <h1 className="font-display text-display-md font-medium">{content.title}</h1>
          <div className="mt-10 space-y-5">
            {content.body.map((para, i) => (
              <p key={i} className="text-sm leading-loose text-ink/65 dark:text-ivory/65">
                {para}
              </p>
            ))}
          </div>
          <p className="mt-10 font-sans text-xs uppercase tracking-luxury text-ink/40 dark:text-ivory/40">
            Last updated: 1 January 2026
          </p>
        </div>
      </section>
    </>
  );
}
