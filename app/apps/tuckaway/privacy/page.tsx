import type { Metadata } from 'next';
import LegalPage from '../../../components/LegalPage';
import { tuckawayPrivacySections } from '../../../../content/tuckaway-privacy';
import { routes } from '../../../../lib/site';

const TITLE = 'Tuckaway privacy policy';
const SCOPE = 'Applies to Tuckaway on iPhone and Android.';

export const metadata: Metadata = {
  title: TITLE,
  description: SCOPE,
};

export default function Page() {
  return (
    <LegalPage
      title={TITLE}
      intro={SCOPE}
      updated="24 DECEMBER 2026"
      sections={tuckawayPrivacySections}
      headerLinks={[]}
      footerLinks={[{ label: 'Home', href: routes.home }]}
    />
  );
}
