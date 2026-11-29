import type { BlogPost, ProjectItem } from '../types/portfolio.ts';
import { parseRoute, routeToPath } from './portfolio.ts';

export const NEHA_SHARE_IMAGE_PATH = '/og-neha-preview.jpg';
export const NEHA_SHARE_IMAGE_ALT = 'Neha Yadav — Graphic Designer Portrait';
export const NEHA_SHARE_IMAGE_WIDTH = 900;
export const NEHA_SHARE_IMAGE_HEIGHT = 1125;

export interface RouteMeta {
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  imageAlt: string;
  ogType: 'website' | 'article';
}

export function resolveRequestOrigin(opts: {
  appUrl?: string;
  forwardedProto?: string;
  forwardedHost?: string;
  host?: string;
  protocol?: string;
}): string {
  const firstHeader = (raw?: string): string =>
    typeof raw === 'string' ? raw.split(',')[0].trim().replace(/[\r\n\s]/g, '') : '';

  const fwdHost = firstHeader(opts.forwardedHost);
  const fwdProto = firstHeader(opts.forwardedProto);
  if (fwdHost && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(fwdHost)) {
    const proto = fwdProto === 'http' || fwdProto === 'https' ? fwdProto : 'https';
    return `${proto}://${fwdHost}`;
  }

  const rawAppUrl = typeof opts.appUrl === 'string' ? opts.appUrl.trim() : '';
  if (rawAppUrl && rawAppUrl !== 'MY_APP_URL') {
    try {
      const parsed = new URL(rawAppUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Ignore malformed APP_URL and fall back to request host
    }
  }

  const host = firstHeader(opts.host);
  if (host && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(host)) {
    const proto = opts.protocol === 'https' ? 'https' : 'http';
    return `${proto}://${host}`;
  }

  return '';
}

export function getRouteMeta(
  pathname: string,
  origin = '',
  projects: ProjectItem[] = [],
  blogPosts: BlogPost[] = [],
): RouteMeta {
  const route = parseRoute(pathname);
  const canonicalPath = routeToPath(route);
  const cleanOrigin = origin.trim().replace(/\/+$/, '');
  const url = cleanOrigin ? `${cleanOrigin}${canonicalPath}` : canonicalPath;
  const imageUrl = cleanOrigin ? `${cleanOrigin}${NEHA_SHARE_IMAGE_PATH}` : NEHA_SHARE_IMAGE_PATH;

  let title = 'Neha Yadav | Graphic Designer';
  let description =
    'Portfolio of Neha Yadav, an independent graphic designer crafting memorable brand identities, packaging, editorial design, and visual storytelling.';
  let ogType: 'website' | 'article' = 'website';

  switch (route.page) {
    case 'home':
      break;
    case 'about':
      title = 'About Neha Yadav | Graphic Designer';
      description =
        'Explore Neha Yadav’s design philosophy, daily studio toolkit, academic journey, and visual storytelling craft from India.';
      break;
    case 'projects':
      title = 'Selected Work | Neha Yadav Portfolio';
      description =
        'Browse selected graphic design case studies by Neha Yadav across brand identity, tactile packaging, posters, and editorial systems.';
      break;
    case 'project-detail': {
      const project = projects.find((item) => item.slug === route.slug);
      if (project) {
        title = `${project.title} — Case Study | Neha Yadav`;
        description =
          project.summary.length > 160
            ? `${project.summary.slice(0, 157).trimEnd()}...`
            : project.summary;
      } else {
        title = 'Project Case Study | Neha Yadav';
        description =
          'Detailed brand identity, packaging, and visual direction case study by graphic designer Neha Yadav.';
      }
      break;
    }
    case 'gallery':
      title = 'Visual Gallery | Neha Yadav Portfolio';
      description =
        'A visual playground of typographic posters, brand sketches, tactile packaging experiments, and studio studies by Neha Yadav.';
      break;
    case 'blog':
      title = 'Thoughts & Notes | Neha Yadav Design';
      description =
        'Essays and studio notes by Neha Yadav on typography, grid discipline, color contrast, branding systems, and visual craft.';
      break;
    case 'blog-post': {
      const post = blogPosts.find((item) => item.slug === route.slug);
      ogType = 'article';
      if (post) {
        title = `${post.title} | Neha Yadav`;
        description =
          post.excerpt.length > 160
            ? `${post.excerpt.slice(0, 157).trimEnd()}...`
            : post.excerpt;
      } else {
        title = 'Design Article | Neha Yadav';
        description =
          'Design essay and studio reflections by independent graphic designer Neha Yadav.';
      }
      break;
    }
    case 'contact':
      title = 'Contact Neha Yadav | Hire Graphic Designer';
      description =
        'Start a brand identity, packaging, or visual design project with Neha Yadav. Send a project brief or connect directly.';
      break;
    case 'admin':
      title = 'Studio Admin | Neha Yadav Portfolio';
      description =
        'Manage Neha Yadav’s portfolio projects, gallery studies, design notes, academic journey, and client inquiries.';
      break;
  }

  return {
    title,
    description,
    url,
    imageUrl,
    imageAlt: NEHA_SHARE_IMAGE_ALT,
    ogType,
  };
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function upsertMetaTag(
  html: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
): string {
  const safeContent = escapeHtmlAttr(content);
  const tag = `<meta ${attrName}="${attrValue}" content="${safeContent}" />`;
  const pattern = new RegExp(
    `<meta\\s+${attrName}=["']${escapeRegex(attrValue)}["'][^>]*>`,
    'i',
  );

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function upsertCanonicalLink(html: string, href: string): string {
  const safeHref = escapeHtmlAttr(href);
  const tag = `<link rel="canonical" href="${safeHref}" />`;
  const pattern = /<link\s+rel=["']canonical["'][^>]*>/i;

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

export function injectMetaTags(html: string, meta: RouteMeta): string {
  let output = html;

  if (/<title>[\s\S]*?<\/title>/i.test(output)) {
    output = output.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(meta.title)}</title>`);
  } else {
    output = output.replace('</head>', `    <title>${escapeHtmlText(meta.title)}</title>\n  </head>`);
  }

  output = upsertCanonicalLink(output, meta.url);
  output = upsertMetaTag(output, 'name', 'description', meta.description);

  output = upsertMetaTag(output, 'property', 'og:type', meta.ogType);
  output = upsertMetaTag(output, 'property', 'og:title', meta.title);
  output = upsertMetaTag(output, 'property', 'og:description', meta.description);
  output = upsertMetaTag(output, 'property', 'og:url', meta.url);
  output = upsertMetaTag(output, 'property', 'og:image', meta.imageUrl);
  if (meta.imageUrl.startsWith('https://')) {
    output = upsertMetaTag(output, 'property', 'og:image:secure_url', meta.imageUrl);
  }
  output = upsertMetaTag(output, 'property', 'og:image:type', 'image/jpeg');
  output = upsertMetaTag(output, 'property', 'og:image:width', String(NEHA_SHARE_IMAGE_WIDTH));
  output = upsertMetaTag(output, 'property', 'og:image:height', String(NEHA_SHARE_IMAGE_HEIGHT));
  output = upsertMetaTag(output, 'property', 'og:image:alt', meta.imageAlt);

  output = upsertMetaTag(output, 'name', 'twitter:card', 'summary_large_image');
  output = upsertMetaTag(output, 'name', 'twitter:title', meta.title);
  output = upsertMetaTag(output, 'name', 'twitter:description', meta.description);
  output = upsertMetaTag(output, 'name', 'twitter:image', meta.imageUrl);
  output = upsertMetaTag(output, 'name', 'twitter:image:alt', meta.imageAlt);

  output = output.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
    (match, jsonBody: string) => {
      try {
        const parsed = JSON.parse(jsonBody) as Record<string, unknown>;
        parsed.image = meta.imageUrl;
        parsed.url = meta.url;
        const safeJson = JSON.stringify(parsed, null, 2).replace(/</g, '\\u003c');
        return `<script type="application/ld+json">\n${safeJson}\n    </script>`;
      } catch {
        return match;
      }
    },
  );

  return output;
}
