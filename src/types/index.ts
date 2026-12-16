// ============================================================
//  Hasan's Triage Room — Type Definitions
//  src/types/index.ts
// ============================================================

export const PALETTE = {
  electricPurple: '#5332C9',
  sunsetOrange:   '#FF5555',
  brightLemon:    '#F1F95A',
  pureWhite:      '#FFFFFF',
  deepCharcoal:   '#121214',
} as const;

export type PaletteKey = keyof typeof PALETTE;
export type HexColor   = (typeof PALETTE)[PaletteKey];

export type TicketStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'ESCALATED'
  | 'PILOT'
  | 'COMING_SOON';

export interface SlaConfig {
  responseTime:   string;
  resolutionTime: string;
  tier:           'P1' | 'P2' | 'P3' | 'P4';
}

export type ToolCategory =
  | 'AI_TOOLS'
  | 'DEV_TOOLS'
  | 'LANGUAGES'
  | 'FRAMEWORKS'
  | 'DATA_TOOLS'
  | 'METHODOLOGY';

export type ToolProficiency = 'using_now' | 'learning_next';

export interface Tool {
  id:          string;
  name:        string;
  icon?:       string;
  category:    ToolCategory;
  proficiency: ToolProficiency;
  description?: string;
}

export type ProjectCategory =
  | 'ENTERPRISE_OPS'
  | 'COMMERCE_ARCHITECTURE'
  | 'FIELD_OPERATIONS'
  | 'DATABASE'
  | 'ECOMMERCE';

export interface ProjectLink {
  label: string;
  url:   string;
  type:  'live' | 'repo' | 'case_study' | 'coming_soon';
}

export interface ProjectTag {
  label: string;
  color?: string;
}

export interface FlagshipNote {
  text:  string;
  icon?: string;
}

export interface ProjectModules {
  label: string;
  items: string[];
}

export interface Project {
  id:          string;
  title:       string;
  subtitle:    string;
  status:      TicketStatus;
  statusLabel: string;
  badgeText?:  string;
  category:    ProjectCategory;
  summary:     string;
  description: string;
  tags:        ProjectTag[];
  links:       ProjectLink[];
  sla?:        SlaConfig;
  note?:       FlagshipNote;
  assets?:     string[];
  departments?: string[];
  modules?:    ProjectModules;
  highlights:  string[];
  flagship:    boolean;
  order:       number;
}

export type SectionKey =
  | 'hero'
  | 'diagnose'
  | 'cases'
  | 'gallery'
  | 'toolkit'
  | 'about'
  | 'contact';

export interface AvatarBubble {
  section: SectionKey;
  message: string;
  subtext?: string;
}

export type EventRole =
  | 'COORDINATOR'
  | 'CONTESTANT'
  | 'OFFICER'
  | 'VOLUNTEER'
  | 'ATTENDEE';

export interface EventItem {
  id:          string;
  title:       string;
  organiser:   string;
  role:        EventRole;
  roleLabel:   string;
  date:        string;
  description: string;
  attendees?:  number;
  tags:        string[];
  photos?:     string[];
  certificates?: string[];
  hasCertificate: boolean;
}

export interface PersonalInterest {
  id:    string;
  label: string;
  icon?: string;
  note?: string;
}

export type ContactPlatform =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'whatsapp'
  | 'calendly';

export interface ContactLink {
  platform: ContactPlatform;
  label:    string;
  url:      string;
  icon?:    string;
  primary?: boolean;
}

export interface NavItem {
  id:     SectionKey | string;
  label:  string;
  href:   string;
  badge?: string;
}

export interface SiteConfig {
  owner:         string;
  title:         string;
  tagline:       string;
  heroLine:      string;
  role:          string;
  university:    string;
  location:      string;
  avatarImage:   string;
  avatarHead:    string;
  portraitImage: string;
  palette:       typeof PALETTE;
  nav:           NavItem[];
  contact:       ContactLink[];
  openGraphImage?: string;
}

export interface SiteContent {
  config:    SiteConfig;
  avatar:    AvatarBubble[];
  projects:  Project[];
  tools:     Tool[];
  events:    EventItem[];
  interests: PersonalInterest[];
}
