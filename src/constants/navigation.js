export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
    title: 'Dashboard',
    subtitle: 'An overview of your job search',
  },
  {
    id: 'applications',
    label: 'Applications',
    icon: 'list',
    title: 'Applications',
    subtitle: 'Search, filter and manage every application',
  },
];

export const DEFAULT_VIEW = 'dashboard';

export const VIEW_IDS = NAV_ITEMS.map((item) => item.id);
