import type { IconName } from '../../shared/components/icon/icon.model';

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'hobbies'
  | 'contact';

export type AccentTone =
  | 'purple'
  | 'sage'
  | 'peri'
  | 'coral'
  | 'mint'
  | 'gold';

export interface NavLink {
  id: SectionId;
  label: string;
}

/** A Supabase Storage object plus a local asset used while loading or on error. */
export interface ImageAsset {
  storagePath: string;
  fallback: string;
  alt: string;
}

export interface SocialLink {
  label: string;
  description: string;
  href: string;
  icon: IconName;
}

export interface Skill {
  name: string;
  icon: IconName;
  /** Optional brand mark shown instead of the generic icon. */
  iconUrl?: string;
  tone: AccentTone;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  /** Tools and practices used or learned in this role. */
  skills: readonly string[];
  highlights: readonly string[];
  logo: string;
  logoAlt: string;
  /** Use a dark logo tile for white wordmarks. */
  logoTheme?: 'light' | 'dark';
}

export interface IdentityLabel {
  label: string;
  icon: IconName;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  /** Longer, dialog-only context the card preview does not show: how it was
   *  built, the interesting constraint, and where it landed. */
  details: string[];
  tags: string[];
  thumbnail: ImageAsset;
  repoUrl?: string;
  liveUrl?: string;
  status?: string;
}

export interface Hobby {
  id: string;
  name: string;
  description: string;
  /** Artwork or logo for this hobby. */
  image: string;
  imageFit?: 'cover' | 'contain';
  /** ISO date used to fill a live `{duration}` token in the description. */
  durationStart?: string;
  tone: AccentTone;
}

export interface ResumeConfig {
  externalUrl?: string;
  storagePath: string;
  fallbackUrl: string;
}
