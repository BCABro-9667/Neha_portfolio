export type ProjectCategory =
  | 'All'
  | 'Branding'
  | 'Social Media'
  | 'Packaging'
  | 'Poster'
  | 'UI';

export type BlogCategory =
  | 'All'
  | 'Design Tips'
  | 'Process'
  | 'Inspiration'
  | 'Tools'
  | 'Career';

export type GalleryLayout = 'grid' | 'masonry' | 'horizontal';

export type ArtworkVariant =
  | 'swiss-grid'
  | 'monogram-system'
  | 'social-campaign'
  | 'packaging-dieline'
  | 'poster-kinetic'
  | 'type-specimen'
  | 'brand-manual'
  | 'editorial-spread'
  | 'bauhaus-rhythm'
  | 'botanical-mark'
  | 'ceramic-label'
  | 'arch-expo';

export interface ProjectPaletteSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  tools: string[];
  summary: string;
  image?: string;
  artworkVariant: ArtworkVariant;
  accentColor: string;
  surfaceTint: string;
  featured: boolean;
  size: 'large' | 'small';
  challenge: string;
  idea: string;
  outcome: string;
  metrics: string;
  palette: ProjectPaletteSwatch[];
  typography: {
    displayFont: string;
    bodyFont: string;
    specimenLine: string;
  };
  hasBeforeAfter?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  year: string;
  medium: string;
  aspect: 'tall' | 'square' | 'wide';
  image?: string;
  artworkVariant: ArtworkVariant;
  accentColor: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  artworkVariant: ArtworkVariant;
  pullQuote: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface ContactFormValues {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  projectTypes: string[];
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  projectTypes?: string;
  message?: string;
}

export interface AcademicMilestone {
  id: string;
  stage: string;
  degree: string;
  institution: string;
  period: string;
  scoreOrFocus: string;
  description: string;
  order: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  projectTypes: string[];
  message: string;
  status: 'new' | 'read' | 'archived';
  createdAt: string;
}

export interface AdminSystemStatus {
  dbMode: 'mongodb' | 'memory';
  dbConnected: boolean;
  cloudinaryConfigured: boolean;
  envPasscodeActive: boolean;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'gallery' }
  | { page: 'blog' }
  | { page: 'blog-post'; slug: string }
  | { page: 'contact' }
  | { page: 'admin' };

