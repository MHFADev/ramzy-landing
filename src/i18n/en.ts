import type { Dictionary } from './id';

export const en: Dictionary = {
  meta: {
    title: 'Ramzy — Android RAM Manager for Slow Phones, No Root',
    description:
      'Phone slowing down from full RAM? Ramzy is a free Android RAM manager & Focus Mode under 1 MB: honest measured Boost, home widget, no root needed, no ads, open source.',
  },
  common: {
    skip: 'Skip to main content',
    illustration: 'Illustrative layout, not user data.',
  },
  nav: {
    label: 'Main navigation',
    features: 'Features',
    how: 'How It Works',
    screens: 'Screenshots',
    faq: 'FAQ',
    github: 'GitHub',
    download: 'Download APK',
    downloadShort: 'Get APK',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mobileLabel: 'Mobile navigation menu',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    langSwitch: 'Ganti bahasa ke Bahasa Indonesia',
    langCurrent: 'EN',
    home: 'Ramzy, back to top of page',
  },
  hero: {
    title1: 'Your RAM.',
    title2: 'Your Rules.',
    sub: 'Manage background apps, stay focused while gaming, and keep an eye on Android RAM usage, all in one lightweight app.',
    download: 'Download APK',
    github: 'View on GitHub',
    chips: ['APK <1 MB', 'No ads', 'Open source', 'Android 8.0+'],
    chipsLabel: 'Product summary',
    phoneAlt:
      'Ramzy Home in dark mode: RAM usage at 67 percent, Boost button, Focus Mode standby, and this session\'s RAM activity.',
    boostTag: 'One-tap Boost',
    waveLabel: 'RAM history line, a Ramzy identity element',
  },
  facts: {
    label: 'Product facts',
    items: [
      { label: 'APK size' },
      { label: 'Languages' },
      { label: 'Theme colors' },
      { label: 'Task Manager refresh' },
    ],
    units: ['MB', 'languages', 'themes', 'seconds'],
    note: 'These numbers are app specifications, not performance test results.',
  },
  features: {
    eyebrow: 'Features',
    title: 'Eight tools, one small app.',
    intro:
      'Dashboard, Task Manager and Focus Mode are the core of Ramzy. The rest fill in the gaps without making the app heavy.',
    dashboard: {
      name: 'Dashboard',
      title: 'See how much RAM is used, right now.',
      body: 'A ring indicator and sparkline show RAM usage in real time. Below them is a list of the background apps using the most RAM, plus a Boost button to clean up in one tap.',
      points: [
        'Real-time RAM monitoring',
        'Ring indicator and sparkline',
        'Background apps with the largest RAM use',
        'One-tap Boost',
      ],
      ringLabel: 'RAM usage',
      ringNote: 'Example taken from the Dashboard screenshot.',
      ringAria: 'RAM usage ring, example at 69 percent',
    },
    task: {
      name: 'Task Manager',
      title: 'Every running app, heaviest first.',
      body: 'Running apps are sorted by RAM usage and refreshed automatically every 3 seconds. End one app, end everything that is not a system app, or protect the important ones with a whitelist.',
      points: [
        'Automatic refresh every 3 seconds',
        'End Task and End All Non-System',
        'App whitelist',
        'Freeze apps',
      ],
      listLabel: 'Running processes',
      rows: ['Browser', 'Chat', 'Game', 'Music'],
      actions: ['End Task', 'Whitelist', 'Freeze'],
      endAll: 'End All Non-System',
    },
    focus: {
      name: 'Focus Mode',
      title: 'Play without other apps getting in the way.',
      body: 'Pick the app or game you want to focus on. While it stays in front, Ramzy cleans up background apps at regular intervals. A small overlay shows RAM and ping.',
      points: [
        'Choose a focus app or game',
        'Periodic background cleanup',
        'RAM and ping info overlay',
      ],
      stateLabel: 'Status',
      stateOn: 'On',
      appLabel: 'Focus app',
      appValue: 'Your chosen game',
      cleanLabel: 'Background cleanup',
      cleanValue: 'Periodic',
      overlayLabel: 'Overlay',
      overlayValue: 'RAM and ping',
    },
    more: {
      title: 'Plus five more you will reach for.',
      items: [
        {
          name: 'Remove Phone Bloat',
          body: 'Debloat preinstalled apps on your device that you never use.',
        },
        {
          name: 'Security',
          body: 'Scan for suspicious apps and audit the permissions each app asks for.',
        },
        {
          name: 'Network',
          body: 'Speedtest, ping, DNS lookup and LAN scan in one place.',
        },
        {
          name: 'Charge & Heat',
          body: 'A heat guard for when the device is charging.',
        },
        {
          name: 'Quick Settings',
          body: 'A Ramzy Boost tile in the Quick Settings panel, no need to open the app.',
        },
      ],
    },
  },
  how: {
    eyebrow: 'How it works',
    lead: 'Root is not required.',
    body: 'Ramzy supports three kinds of access. Use whichever your device offers. Each method can do different things because Android limits what access allows, so not every feature behaves the same across all three.',
    modesLabel: 'Three access modes',
    modes: [
      {
        name: 'Root',
        tag: 'Needs root',
        body: 'Gives broader management capabilities.',
      },
      {
        name: 'Shizuku',
        tag: 'No root',
        body: 'Allows extra access without rooting the device.',
      },
      {
        name: 'Limited Mode',
        tag: 'No extra access',
        body: 'Ramzy still works, with capabilities limited by the permissions and access Android allows.',
      },
    ],
    stepsTitle: 'Install in three steps',
    steps: [
      {
        title: 'Download the APK',
        body: 'Get the APK file from GitHub Releases.',
      },
      {
        title: 'Allow installation',
        body: 'Allow app installs from the appropriate source in Android settings.',
      },
      {
        title: 'Pick an access method',
        body: 'Choose the access method that is available on your device.',
      },
    ],
  },
  screens: {
    eyebrow: 'Screenshots',
    title: 'This is what it looks like.',
    intro: 'Four main screens. Scroll down and they move with you.',
    regionLabel: 'Ramzy screenshot gallery',
    prev: 'Previous screen',
    next: 'Next screen',
    slideLabel: 'Screen {n} of {total}',
    scrollHint: 'Scroll down',
    emptyTitle: 'Screenshot not added yet',
    emptyHint: 'Save the file at',
    items: [
      {
        name: 'Dashboard',
        caption: 'RAM usage at 67%, Boost button, Focus Mode standby, running processes, and session RAM activity.',
        alt: 'Ramzy Home screenshot in dark mode with RAM usage at 67 percent and the Boost button.',
      },
      {
        name: 'Task Manager',
        caption: '56 processes sorted by highest RAM, All/User Apps/System/Whitelist filters, and End Task.',
        alt: 'Ramzy Task Manager screenshot listing apps by RAM usage.',
      },
      {
        name: 'Focus Mode',
        caption: 'Focus Mode standby, Main Focus Mode, scheduled focus session, and 5 focus apps.',
        alt: 'Ramzy Focus Mode screenshot in dark mode: standby, Main Focus Mode, scheduled session, and focus apps.',
      },
      {
        name: 'Settings',
        caption: 'Appearance theme, language, Home widget, whitelist, DPI, and setup & permissions.',
        alt: 'Ramzy Settings screenshot in dark mode: Appearance, Apps & permissions, and Data & diagnostics.',
      },
    ],
  },
  compare: {
    eyebrow: 'Comparison',
    title: 'An honest comparison.',
    intro:
      'Ramzy compared with the general category of booster apps that show ads. Apps in that category vary, so the right-hand column does not apply to every one of them.',
    caption: 'Ramzy compared with ad-supported booster apps',
    headers: ['Aspect', 'Ramzy', 'Ad-supported booster apps'],
    rows: [
      ['Ads', 'None', 'Varies'],
      ['Trackers', 'None', 'Varies'],
      ['APK size', '<1 MB', 'Varies'],
      ['Open source', 'GPL-3.0', 'Varies'],
      ['Price', 'Free', 'Varies'],
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions that come up often.',
    items: [
      {
        q: 'Does Ramzy need root?',
        a: 'No. Ramzy supports three modes: Root, Shizuku without root, and a limited mode. What it can do depends on the access you give it.',
      },
      {
        q: 'Is Ramzy safe to use?',
        a: 'The app has no ads and no trackers, everything runs locally on your device, and the code is open under GPL-3.0 so you can inspect it yourself on GitHub. Extra access such as Root or Shizuku only applies if you grant it.',
      },
      {
        q: 'What is Shizuku?',
        a: 'Shizuku is a way to give an app extra access without rooting the device. Ramzy supports it as one of its three access types.',
      },
      {
        q: 'Is my data sent to a server?',
        a: 'Everything the Ramzy app does runs locally on your device, and the app has no trackers. Network tools such as speedtest, ping and DNS lookup do run their tests over your connection, since that is what they are for. This website itself uses first-party, cookieless Vercel Analytics for visit statistics.',
      },
      {
        q: 'Why is Ramzy not on the Play Store?',
        a: 'Ramzy is distributed through GitHub Releases. The developer has not given a specific reason about the Play Store, so this page does not guess. If you are curious, you can ask directly in the GitHub repository.',
      },
      {
        q: 'How do I install and update Ramzy?',
        a: 'Download the latest APK from GitHub Releases, then allow installs from your browser or file manager. Later updates come through the in-app update popup, or by installing the new APK over the old one; your data and settings stay safe because the signing key is the same.',
      },
      {
        q: 'Which phones can run Ramzy?',
        a: 'Any phone running Android 8.0 or newer. Ramzy is built light (APK under 1 MB) for low-end phones with little RAM, so it does not burden a device that is already struggling.',
      },
      {
        q: 'Are all features really free?',
        a: 'Yes, every feature is 100% free. Donations through Saweria are voluntary and do not unlock anything.',
      },
    ],
  },
  cta: {
    title: 'Give your Android some breathing room.',
    body: 'Lightweight, open source, no ads. Start managing your device RAM with Ramzy.',
    download: 'Download APK',
    github: 'GitHub Repository',
    support: 'Support Development',
    mascotAlt: 'Ramzy mascot: a banana in black sunglasses giving a thumbs up.',
  },
  footer: {
    desc: 'RAM Manager & Focus Mode for Android. Lightweight, open source, no ads.',
    navLabel: 'Official links',
    github: 'GitHub',
    releases: 'Releases',
    saweria: 'Saweria',
    license: 'GPL-3.0 license',
    android: 'Android 8.0+',
    dev: 'Developed by Hilmi (MHFADev)',
    free: 'Every feature is free. Donations are voluntary.',
  },
};
