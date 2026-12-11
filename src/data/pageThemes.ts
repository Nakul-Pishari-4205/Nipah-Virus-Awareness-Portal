export type PageThemeKey =
  | 'home'
  | 'intro'
  | 'transmission'
  | 'symptoms'
  | 'prevention'
  | 'diagnosis'
  | 'india'
  | 'history'
  | 'faq'
  | 'resources'
  | 'about'
  | 'quiz';

export interface PageThemeInfo {
  key: PageThemeKey;
  themeName: string;
}

const ROUTE_THEME_MAP: Record<string, PageThemeInfo> = {
  '/': { key: 'home', themeName: 'Clinical Crimson' },
  '/introduction': { key: 'intro', themeName: 'Royal Indigo' },
  '/causes-transmission': { key: 'transmission', themeName: 'Bio-Emerald' },
  '/signs-symptoms': { key: 'symptoms', themeName: 'Oceanic Cyan' },
  '/prevention': { key: 'prevention', themeName: 'Sanitation Teal' },
  '/diagnosis-research': { key: 'diagnosis', themeName: 'Amethyst Violet' },
  '/nipah-in-india': { key: 'india', themeName: 'Marigold Amber' },
  '/global-history': { key: 'history', themeName: 'Cerulean Sky' },
  '/faq': { key: 'faq', themeName: 'Sapphire Blue' },
  '/resources': { key: 'resources', themeName: 'Magenta Rose' },
  '/about': { key: 'about', themeName: 'Copper Coral' },
  '/quiz': { key: 'quiz', themeName: 'Chartreuse Lime' },
};

export function getPageThemeByPath(pathname: string): PageThemeInfo {
  return ROUTE_THEME_MAP[pathname] ?? { key: 'home', themeName: 'Clinical Crimson' };
}
