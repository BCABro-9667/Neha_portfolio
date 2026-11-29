import type {
  AcademicMilestone,
  AppRoute,
  BlogCategory,
  BlogPost,
  ContactFormErrors,
  ContactFormValues,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio.ts';

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterBlogPosts(
  posts: BlogPost[],
  category: BlogCategory,
): BlogPost[] {
  if (category === 'All') {
    return posts;
  }
  return posts.filter((post) => post.category === category);
}

export function getNextProject(
  projects: ProjectItem[],
  currentSlug: string,
): ProjectItem | undefined {
  if (projects.length === 0) return undefined;
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}

export function getRelatedPosts(
  posts: BlogPost[],
  currentSlug: string,
  limit = 3,
): BlogPost[] {
  const current = posts.find((p) => p.slug === currentSlug);
  const others = posts.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((p) => p.category === current.category);
  const differentCategory = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};

  const trimmedName = typeof values.name === 'string' ? values.name.trim() : '';
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = typeof values.email === 'string' ? values.email.trim() : '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneStr = typeof values.phone === 'string' ? values.phone : '';
  const digitsOnly = phoneStr.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!Array.isArray(values.projectTypes) || values.projectTypes.length === 0) {
    errors.projectTypes = 'Select at least one project type.';
  }

  const trimmedMessage = typeof values.message === 'string' ? values.message.trim() : '';
  if (trimmedMessage.length < 10) {
    errors.message = 'Tell me a little about your project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatPhoneDisplay(countryCode: string, phone: string): string {
  return `${countryCode.trim()} ${phone.trim()}`.trim();
}

export function clampBeforeAfter(percent: number): number {
  if (Number.isNaN(percent)) return 50;
  return Math.min(95, Math.max(5, Math.round(percent)));
}

export function isSafeMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function sortAcademicJourney(items: AcademicMilestone[]): AcademicMilestone[] {
  return [...items].sort((a, b) => a.order - b.order);
}

export function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { page: 'home' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/projects') return { page: 'projects' };
  if (clean.startsWith('/projects/')) {
    const slug = clean.slice('/projects/'.length);
    if (slug) return { page: 'project-detail', slug };
    return { page: 'projects' };
  }
  if (clean === '/gallery') return { page: 'gallery' };
  if (clean === '/blog') return { page: 'blog' };
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    if (slug) return { page: 'blog-post', slug };
    return { page: 'blog' };
  }
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/admin') return { page: 'admin' };

  return { page: 'home' };
}

export function routeToPath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'projects':
      return '/projects';
    case 'project-detail':
      return `/projects/${route.slug}`;
    case 'gallery':
      return '/gallery';
    case 'blog':
      return '/blog';
    case 'blog-post':
      return `/blog/${route.slug}`;
    case 'contact':
      return '/contact';
    case 'admin':
      return '/admin';
  }
}
