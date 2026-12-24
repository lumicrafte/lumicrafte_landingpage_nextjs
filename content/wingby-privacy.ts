import type { LegalSection } from '../app/components/LegalPage';

export const wingbyPrivacySections: LegalSection[] = [
  {
    id: 'in-short',
    title: 'In short',
    paras: [],
    items: [
      'Your files go directly from one device to the other. They never pass through or get stored on our servers.',
      'There is no sign-up, no account and no email address.',
      'We never see, read or collect your files, file names or their contents.',
      'On phones and tablets, the free version shows ads, provided by an advertising partner that may collect device data. Wingby Pro removes ads. Wingby for Mac has no ads and no purchases.',
    ],
  },
  {
    id: 'who-we-are',
    title: 'Who we are',
    paras: [
      'Wingby is made by Lumicrafte Ltd ("we", "us"). We are responsible for this app and this policy.',
    ],
  },
  {
    id: 'transfers',
    title: 'How transfers work',
    paras: [
      'When you send files, the receiving device shows a temporary QR code or short code. Scanning it connects the two devices over your Wi-Fi network or a hotspot. Bluetooth may be used only to help nearby devices find each other. Files then travel straight between the two devices. Nothing is uploaded to the cloud, and the receiver must tap Accept before anything arrives. Codes work once, and expire after 5 minutes or when you stop receiving.',
    ],
  },
  {
    id: 'on-your-device',
    title: 'What stays on your device',
    paras: ['These are kept only on your own device and are never sent to us:'],
    items: [
      'Your device name, which is shown to the person you share with. You can change it in Settings.',
      'Your transfer history: what was sent or received, when, and with which device. You can clear it in Settings.',
      'Your settings, such as theme, language and where received files are saved.',
      'The files you receive, saved where you choose.',
    ],
  },
  {
    id: 'permissions',
    title: 'Permissions the app asks for',
    paras: [],
    table: {
      head: ['Permission', 'Why'],
      rows: [
        ['Camera', "To scan the other device's QR code. The image is read on your device and is not saved or sent anywhere."],
        ['Local network', 'To find and connect to the other device on the same network.'],
        ['Nearby devices or Bluetooth', 'To help devices find each other. Never required to transfer.'],
        ['Photos and files', 'Only the items you pick in the system picker, so you can send them, and to save files you receive.'],
        ['Notifications', 'To tell you when a transfer arrives, finishes or needs attention. Optional.'],
      ],
    },
    after: [
      'You can turn any of these off in your device settings. Some features stop working without them.',
    ],
  },
  {
    id: 'advertising',
    title: 'Advertising',
    paras: [
      "Wingby for Mac shows no ads. On iPhone, iPad and Android, the free version of Wingby shows ads. They are provided by Google AdMob, which may collect and use information such as your device's advertising identifier, IP address, rough location derived from it, and how you interact with ads, to show and measure ads and to prevent fraud. We ask Google for non-personalized ads only, which are not based on your past activity. We do not track you across other companies' apps, and on iPhone and iPad we do not request access to your advertising identifier. Where the law requires it, such as in Europe, you are asked for your ad privacy choices before ads are shown. On Android, you can reset or delete your advertising ID in your device settings.",
      "Ads may appear on the Send and Receive screens, while a transfer is running, when it finishes and in your history. They have no access to your files, file names or the devices you connect to. Google's use of data is described in its policy at https://policies.google.com/technologies/ads.",
      'Buying Wingby Pro removes all ads. When you have Pro, no ad partner is contacted.',
    ],
    links: [
      {
        text: 'https://policies.google.com/technologies/ads',
        href: 'https://policies.google.com/technologies/ads',
      },
    ],
  },
  {
    id: 'purchases',
    title: 'Purchases',
    paras: [
      'On iPhone, iPad and Android, Wingby Pro is a one-time purchase handled by the App Store or Google Play. We receive confirmation that a purchase was made so we can unlock Pro, but never your payment details. Restoring a purchase on another device is handled by your store account.',
    ],
  },
  {
    id: 'crash-reports',
    title: 'Crash reports',
    paras: [
      'If you allow it in your device settings, Apple or Google may share anonymous crash and performance reports with us. These do not contain your files or file names, and we use them only to fix problems.',
    ],
  },
  {
    id: 'never',
    title: 'What we never do',
    paras: [],
    items: [
      'Upload or store your files.',
      'Collect file names, contents or photo metadata.',
      'Sell your personal information.',
      'Require an account or contact details to use the app.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paras: [
      'Wingby is not directed at children under 13 and we do not knowingly collect personal information from them.',
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    paras: [
      'Because we hold no account or personal profile for you, there is usually nothing on our side to access or delete. All app data lives on your device, and deleting the app removes it. For data held by our advertising partner, use the controls described above or contact Google. You may also have rights under laws such as the GDPR or CCPA. Contact us and we will help.',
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
