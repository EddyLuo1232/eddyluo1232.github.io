// Type definitions for the portfolio website

export type Language = 'en' | 'zh';

export interface Publication {
  id: string;
  badge?: string;
  badgeLogo?: string;
  badgeLogoAlt?: string;
  image: string;
  alt: string;
  video?: { src: string; preview: string };
  authors: string;
  title: {
    en: string;
    zh: string;
  };
  links: Array<{
    href?: string;
    icon?: 'huggingface';
    label: {
      en: string;
      zh: string;
    };
  }>;
  presentation?: {
    venue: string;
    distinction: TranslatableText;
  };
  educationalUses?: Array<{
    label: TranslatableText;
    institution: TranslatableText;
    summary: TranslatableText;
    context: TranslatableText;
    href: string;
  }>;
  award?: {
    en: string;
    zh: string;
  };
  integrations?: Array<{
    href: string;
    label: {
      en: string;
      zh: string;
    };
  }>;
  stats?: {
    en: string;
    zh: string;
  };
}

export interface NewsItem {
  id: string;
  date: string;
  tag?: {
    en: string;
    zh: string;
  };
  content: {
    en: string;
    zh: string;
  };
}

export interface SocialLink {
  id: string;
  href: string;
  icon: string;
  label: {
    en: string;
    zh: string;
  };
}

export interface TimelineItem {
  id: string;
  name: TranslatableText;
  href?: string;
  dept?: TranslatableText;
  position: TranslatableText;
  date: TranslatableText;
  detail?: TranslatableText;
  initials: string;
  logo?: string;
}

export interface AwardItem {
  id: string;
  name: TranslatableText;
  institution: TranslatableText;
  date: TranslatableText;
  detail?: TranslatableText;
}

export interface StudentMentee {
  id: string;
  name: string;
  href: string;
  year: string;
  destination: TranslatableText;
}

export interface InterestItem {
  id: string;
  creator?: TranslatableText;
  title: TranslatableText;
  detail?: TranslatableText;
  detailTone?: 'repertoire' | 'learning';
}

export interface InterestGroup {
  id: string;
  eyebrow: TranslatableText;
  title: TranslatableText;
  description?: TranslatableText;
  items: InterestItem[];
  visuals?: Array<{
    src: string;
    alt: TranslatableText;
    variant: 'portrait' | 'landscape';
  }>;
}

export interface TranslatableText {
  en: string;
  zh: string;
}
