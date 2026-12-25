import type { LegalSection } from '../app/components/LegalPage';

export const marksheafPrivacySections: LegalSection[] = [
  {
    id: 'in-short',
    title: 'In short',
    paras: [],
    items: [
      'Marksheaf turns your text and Markdown files into PDFs on your phone. It works offline, and your documents are never sent to us.',
      'There is no sign-up, no account and no email address.',
      'Free users see a banner ad from Google AdMob. Marksheaf Pro has no ads.',
      'We collect no personal data ourselves. The app has no analytics and no crash reporting tool of its own.',
    ],
  },
  {
    id: 'who-we-are',
    title: 'Who we are',
    paras: [
      'Marksheaf is made by Lumicrafte Ltd ("we", "us"). We are responsible for this app and this policy.',
    ],
  },
  {
    id: 'on-your-device',
    title: 'What stays on your phone',
    paras: ['The app keeps these on your phone, and never sends them to us:'],
    items: [
      'The text you paste and the files you open, and the PDFs you make from them.',
      'Your document list, themes and settings.',
    ],
    after: [
      'Documents are converted on your phone. Pictures in a document are shown only from your phone; the app does not load anything from the internet to render it.',
      'If you choose a Google Fonts family (a Pro feature), the app downloads it once from Google (fonts.googleapis.com and fonts.gstatic.com) and keeps it on your phone. Google sees your phone\u2019s IP address and device type for that download. Nothing from your documents is sent.',
      'When you share or export a document or PDF, it goes to the app or place you choose and is then handled under that app or service\u2019s own terms.',
    ],
  },
  {
    id: 'permissions',
    title: 'Permissions',
    paras: [
      'Marksheaf does not ask for camera, microphone, location, contacts or photo library access. You pick the files you open, and the app receives only those files. On iPhone, the app asks for permission to track, which is used only for ads as described above.',
    ],
  },
  {
    id: 'ads',
    title: 'Ads',
    paras: [
      'If you use Marksheaf for free, the app shows a banner ad on the documents screen. Ads are never shown in the editor, the preview, while exporting, or inside your PDFs. Marksheaf Pro removes all ads.',
      'Ads are provided by Google AdMob. To show and measure ads, Google may collect:',
    ],
    items: [
      'Device identifiers, including the advertising ID on Android and, only if you allow tracking, the IDFA on iPhone.',
      'Your approximate location, worked out from your IP address.',
      'How you interact with ads, such as views and taps.',
      'Diagnostic information, such as app performance and crashes of the ad component.',
    ],
  },
  {
    id: 'ad-choices',
    title: 'Your ad choices',
    paras: [
      'Google uses this information under the Google privacy policy. Your documents and the text you write are never shared with Google or any ad network.',
      'Read How Google uses information from sites or apps that use its services.',
      'In the EEA, the UK and Switzerland, the app asks for your consent before ads are shown, and you can change your choice at any time in Settings, under Privacy choices.',
      'On iPhone, the app asks for permission to track. If you say no, the IDFA is not shared, and you can change this later in your iPhone settings under Privacy & Security, then Tracking.',
      'On Android, you can reset or delete your advertising ID in your phone settings under Google, then Ads.',
    ],
    links: [
      { text: 'Google privacy policy', href: 'https://policies.google.com/privacy' },
      { text: 'How Google uses information from sites or apps that use its services', href: 'https://policies.google.com/technologies/partner-sites' },
    ],
  },
  {
    id: 'purchases',
    title: 'Purchases',
    paras: [
      'Marksheaf Pro is sold as a yearly subscription (Pro Yearly) or a one-time purchase (Pro Lifetime) through the App Store or Google Play. The store handles the payment, and the app asks the store on your phone whether Pro is active. Apple and Google give us sales records so we can manage purchases and refunds, but never your card details.',
    ],
  },
  {
    id: 'crash-reports',
    title: 'Crash reports',
    paras: [
      'The app has no crash reporting tool of its own. If you allow it in your phone settings, Apple or Google may share crash and performance reports with us. We use them only to fix problems.',
    ],
  },
  {
    id: 'support',
    title: 'When you contact us',
    paras: [
      'If you email us, we receive your email address and what you write. We use them only to answer you and to fix the problem, and we delete them when you ask.',
    ],
  },
  {
    id: 'never',
    title: 'What we never do',
    paras: [],
    items: [
      'Upload your documents or PDFs to us.',
      'Sell your personal information.',
      'Share your documents or the text you write with anyone, including ad networks.',
      'Require an account or contact details to use the app.',
    ],
  },
  {
    id: 'deleting',
    title: 'Keeping and deleting your data',
    paras: [
      'Your documents stay on your phone until you delete them. Deleting the app deletes them from that phone. PDFs you exported or shared stay where you saved or sent them until you delete them there.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paras: [
      'Marksheaf is not directed at children under 13 and we do not knowingly collect personal information from them.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    paras: [
      'Because we hold no account or profile for you, there is usually nothing on our side to access or delete. You may have rights under laws such as the GDPR or CCPA. Contact us and we will help.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes',
    paras: [
      "If we change this policy, we will update the date at the top of this page. Significant changes will also be noted in the app's release notes.",
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    paras: ['Lumicrafte Ltd. For any privacy question, email support@lumicrafte.com.'],
    links: [{ text: 'support@lumicrafte.com', href: 'mailto:support@lumicrafte.com' }],
  },
];
