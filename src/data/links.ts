export const links = {
  repo: 'https://github.com/MHFADev/ramzy',
  download: 'https://github.com/MHFADev/ramzy/releases/latest',
  releases: 'https://github.com/MHFADev/ramzy/releases',
  donate: 'https://saweria.co/MHFADev',
} as const;

export const assetPath = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const screenBases = [
  'assets/screens/dashboard-v419',
  'assets/screens/task-manager-v419',
  'assets/screens/focus-mode-v419',
  'assets/screens/settings-v419',
] as const;

export const screenExtensions = ['webp'] as const;

export const brandAssets = {
  logo: 'assets/brand/ramzy-logo.png',
  logoSmall: 'assets/brand/ramzy-logo-192.png',
} as const;

export const sections = ['features', 'how', 'screens', 'faq'] as const;
export type SectionId = (typeof sections)[number];
