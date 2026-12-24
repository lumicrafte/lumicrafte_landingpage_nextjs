import type { LegalSection } from '../app/components/LegalPage';

export const tuckawayPrivacySections: LegalSection[] = [
  {
    id: 'in-short',
    title: 'In short',
    paras: [],
    items: [
      'Your photos, videos and files are encrypted and kept on your phone. We have no servers that store them, and we cannot see them.',
      'There is no sign-up, no account and no email address.',
      'The app has no ads, no analytics and no tracking.',
      'A backup is made only if you turn it on, and only to the place you choose. It is encrypted on your phone first.',
    ],
  },
  {
    id: 'who-we-are',
    title: 'Who we are',
    paras: [
      'Tuckaway is made by Lumicrafte Ltd ("we", "us"). We are responsible for this app and this policy.',
    ],
  },
  {
    id: 'on-your-device',
    title: 'What stays on your phone',
    paras: ['The app keeps these on your phone, and never sends them to us:'],
    items: [
      'The photos, videos and files you add, with their names, dates and albums. They are stored encrypted.',
      'The protected keys that open your vault. We do not have your passcode or your recovery key, so we cannot open your vault or reset them for you.',
      'Break-in records, if you turn on break-in alerts. They are stored encrypted.',
      'Your settings, such as theme, language and how soon the app locks.',
    ],
    after: [
      'To play a video, or to share or export an item, the app makes a temporary unencrypted copy on your phone and removes it afterwards. Items you share or export leave the vault and are then handled by the app or place you send them to.',
      "The vault is left out of your phone's own automatic backups. Only the backup described below copies it.",
    ],
  },
  {
    id: 'break-in-alerts',
    title: 'Break-in alerts',
    paras: [
      'Break-in alerts are part of Tuckaway Pro and are off until you turn them on. When they are on, the front camera takes a photo after 3 wrong passcodes in a row, and the app saves it with the time and the number of tries. If the camera is not available, only the time and the number of tries are saved. These records stay encrypted on your phone, are not part of your backup, and can be deleted in the app.',
    ],
  },
  {
    id: 'backup',
    title: 'Backup',
    paras: [
      'Backup is part of Tuckaway Pro and is off until you set it up. You choose where it goes: your own iCloud Drive on iPhone, or a folder you pick, which may belong to another app or storage service. Files are encrypted before they leave the app, and the backup can be opened only with your recovery key. We have no access to it.',
      'Apple, or the storage service you choose, stores the encrypted files under its own terms and privacy policy. When automatic backup is on, the app updates the backup when you open your vault and after you import.',
      'Turning backup off leaves the existing copy where it is. You can delete it there yourself.',
    ],
  },
  {
    id: 'permissions',
    title: 'Permissions the app asks for',
    paras: [],
    table: {
      head: ['Permission', 'Why'],
      rows: [
        ['Camera', 'To take photos and videos straight into your vault, and for break-in alerts if you turn them on.'],
        ['Microphone', 'To record sound with your videos.'],
        ['Photos or storage', 'To save items you export to your gallery and, if you choose, to remove the originals after you import them. You pick what to import, and the app receives only those items.'],
        ['Face ID or fingerprint', 'To unlock your vault, if you turn it on. Your phone does the check. The app never receives your face or fingerprint data.'],
      ],
    },
    after: [
      'You can turn any of these off in your phone settings. Some features stop working without them.',
    ],
  },
  {
    id: 'purchases',
    title: 'Purchases',
    paras: [
      'Tuckaway Pro is sold as a subscription or a one-time purchase through the App Store or Google Play. The store handles the payment, and the app asks the store whether Pro is active. Apple and Google give us sales records so we can manage purchases and refunds, but never your card details.',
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
      'If you email us, we receive your email address and what you write. We use them only to answer you and to fix the problem, and we delete them when you ask. Please do not send us your passcode or recovery key.',
    ],
  },
  {
    id: 'never',
    title: 'What we never do',
    paras: [],
    items: [
      'Upload your photos, videos or files to us.',
      'Sell or share your personal information.',
      'Track you across other apps or websites.',
      'Require an account or contact details to use the app.',
    ],
  },
  {
    id: 'deleting',
    title: 'Keeping and deleting your data',
    paras: [
      'Your items stay on your phone until you delete them. Deleting the app deletes the vault on that phone, and we cannot recover it. Copies you exported and any backup you made stay where you saved them until you delete them there.',
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paras: [
      'Tuckaway is not directed at children under 13 and we do not knowingly collect personal information from them.',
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
