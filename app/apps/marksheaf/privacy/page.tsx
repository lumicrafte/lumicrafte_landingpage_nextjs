import type { Metadata } from 'next';
import LegalPage from '../../../components/LegalPage';
import { marksheafPrivacySections } from '../../../../content/marksheaf-privacy';
import { routes } from '../../../../lib/site';

const TITLE = 'Marksheaf privacy policy';
const SCOPE = 'Applies to Marksheaf on iPhone and Android.';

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
      sections={marksheafPrivacySections}
      headerLinks={[]}
      footerLinks={[{ label: 'Home', href: routes.home }]}
    />
  );
}
