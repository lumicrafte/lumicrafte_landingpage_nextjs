import type { Metadata } from 'next';
import LegalPage from '../../../components/LegalPage';
import { wingbyPrivacySections } from '../../../../content/wingby-privacy';
import { routes } from '../../../../lib/site';

const TITLE = 'Wingby privacy policy';
const SCOPE = 'Applies to Wingby on iPhone, iPad, Android, Mac and Windows.';

export const metadata: Metadata = {
  title: TITLE,
  description: SCOPE,
};

export default function Page() {
  return (
    <LegalPage
      title={TITLE}
      intro={SCOPE}
      updated="23 DECEMBER 2026"
      sections={wingbyPrivacySections}
      headerLinks={[]}
      footerLinks={[{ label: 'Home', href: routes.home }]}
    />
  );
}
