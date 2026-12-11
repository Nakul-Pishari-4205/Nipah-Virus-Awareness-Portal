export type LanguageCode = 'en' | 'hi' | 'te';

export type LocalizedText = {
  en: string;
  hi: string;
  te: string;
  ml?: string;
};

export interface PageMeta {
  id: string;
  path: string;
  number: string;
  category: 'Overview' | 'Science & Health' | 'History & Region' | 'Guidance & Tools';
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  keywords: string[];
}

export interface SearchableItem {
  id: string;
  title: string;
  excerpt: string;
  path: string;
  sectionLabel: string;
  keywords: string[];
}

export interface FaqItem {
  id: number;
  category: 'Basics' | 'Transmission' | 'Symptoms & Testing' | 'Prevention' | 'India & Global';
  question: LocalizedText;
  answer: LocalizedText;
  source: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  sortYear: number;
  region: string;
  country: string;
  title: string;
  background: string;
  response: string;
  lessons: string;
  source: string;
}

export interface IndiaLocation {
  id: string;
  name: string;
  state: string;
  years: string;
  cx: number;
  cy: number;
  summary: string;
  publicHealthAction: string;
  source: string;
}

export interface PreventionItem {
  id: string;
  category: 'Food Safety' | 'Personal Hygiene' | 'Animal & Wildlife' | 'Community & Info';
  title: LocalizedText;
  detail: LocalizedText;
}

export interface MythFactItem {
  id: string;
  myth: LocalizedText;
  fact: LocalizedText;
  source: string;
}

export interface OfficialResource {
  id: string;
  organization: string;
  acronym: string;
  title: string;
  url: string;
  description: string;
  lastChecked: string;
  focus: string;
}
