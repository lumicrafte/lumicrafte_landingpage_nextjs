import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CompactFooter from '../../components/CompactFooter';
import PageHeader from '../../components/PageHeader';
import { routes } from '../../../lib/site';

const PAGE_URL = 'https://lumicrafte.com/apps/marksheaf';
const PRIVACY = '/apps/marksheaf/privacy';
const SUPPORT_EMAIL = 'support@lumicrafte.com';
const TAGLINE = 'Markdown and AI answers to clean PDFs.';
const DESCRIPTION =
  'Marksheaf turns AI answers, Markdown notes and README files into well-styled PDFs on your phone. Tables, code and math come out right. Works offline, with no account. Free with a small ad, or go Pro for no ads.';

export const metadata: Metadata = {
  title: 'Marksheaf',
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Marksheaf',
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'Lumicrafte',
    type: 'website',
  },
};

const LINK = 'text-ink underline underline-offset-[3px] transition-colors hover:text-accent';

export default function Page() {
  return (
    <>
      <PageHeader backToSite />

      <main>
        <section className="lc-grid-bg border-b border-ink/10">
          <div className="mx-auto max-w-[1280px] px-[26px] pt-[72px] pb-20">
            <Image
              src="/marksheaf/icon.png"
              alt="Marksheaf app icon"
              width={88}
              height={88}
              priority
              className="block h-[88px] w-[88px] rounded-[20px]"
            />
            <h1 className="mt-7 mb-0 text-[clamp(44px,7vw,84px)] leading-[0.98] font-bold tracking-[-0.045em]">
              Marksheaf
            </h1>
            <p className="mt-5 mb-0 max-w-[24ch] text-[clamp(22px,2.8vw,32px)] leading-[1.2] font-medium tracking-[-0.025em]">
              {TAGLINE}
            </p>
            <p className="mt-6 mb-0 max-w-[62ch] text-[17px] leading-[1.68] text-ink/70">
              {DESCRIPTION}
            </p>
            <p className="mt-8 mb-0 text-[15.5px] font-medium">
              Coming soon to the App Store and Google Play.
            </p>
          </div>
        </section>

        <section id="support" className="mx-auto max-w-[1280px] scroll-mt-24 px-[26px] py-16">
          <h2 className="m-0 text-[clamp(22px,2.6vw,29px)] leading-[1.15] font-semibold tracking-[-0.03em]">
            Support
          </h2>
          <p className="mt-4 mb-0 max-w-[68ch] text-[16px] leading-[1.72] text-ink/74">
            Need help with Marksheaf? Email{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>
              {SUPPORT_EMAIL}
            </a>{' '}
            and we&apos;ll get back to you.
          </p>
          <p className="mt-6 mb-0 text-[16px]">
            <Link href={PRIVACY} className={LINK}>
              Marksheaf privacy policy
            </Link>
          </p>
        </section>
      </main>

      <CompactFooter
        links={[
          { label: 'Home', href: routes.home },
          { label: 'Privacy', href: PRIVACY },
        ]}
      />
    </>
  );
}
