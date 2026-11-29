import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import type {
  AcademicMilestone,
  BlogCategory,
  BlogPost,
  ContactInquiry,
  GalleryItem,
  ProjectCategory,
  ProjectItem,
} from './src/types/portfolio.ts';
import {
  isSafeMediaUrl,
  slugifyTitle,
  validateContactForm,
} from './src/utils/portfolio.ts';
import {
  getRouteMeta,
  injectMetaTags,
  resolveRequestOrigin,
} from './src/utils/seo.ts';
import {
  hashPasscode,
  isEnvPasscodeConfigured,
  requireAdminAuth,
  signAdminToken,
  verifyEnvPasscode,
  verifyHashedPasscode,
} from './src/server/auth.ts';
import { portfolioStore } from './src/server/store.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_IMAGE_MIME.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WebP, and AVIF images are allowed.'));
    }
  },
});

function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim(),
  );
}

function configureCloudinary(): void {
  if (!isCloudinaryConfigured()) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  });
}

function cleanString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const VALID_PROJECT_CATEGORIES: Exclude<ProjectCategory, 'All'>[] = [
  'Branding',
  'Social Media',
  'Packaging',
  'Poster',
  'UI',
];

const VALID_BLOG_CATEGORIES: Exclude<BlogCategory, 'All'>[] = [
  'Design Tips',
  'Process',
  'Inspiration',
  'Tools',
  'Career',
];

async function createApp() {
  await portfolioStore.init();
  configureCloudinary();

  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public Portfolio Read Endpoint
  app.get('/api/portfolio', async (_req, res) => {
    try {
      const [projects, gallery, blogPosts, academics] = await Promise.all([
        portfolioStore.listProjects(),
        portfolioStore.listGallery(),
        portfolioStore.listBlogPosts(),
        portfolioStore.listAcademics(),
      ]);
      res.json({ projects, gallery, blogPosts, academics });
    } catch {
      res.status(500).json({ error: 'Failed to load portfolio data.' });
    }
  });

  // Public Contact Form Submission -> Persists Inquiry
  app.post('/api/contact', async (req, res) => {
    const name = cleanString(req.body?.name, 120);
    const email = cleanString(req.body?.email, 160);
    const countryCode = cleanString(req.body?.countryCode, 10) || '+91';
    const phone = cleanString(req.body?.phone, 30);
    const projectTypes = Array.isArray(req.body?.projectTypes)
      ? req.body.projectTypes
          .filter((item: unknown): item is string => typeof item === 'string')
          .map((item: string) => item.trim().slice(0, 60))
          .filter(Boolean)
          .slice(0, 8)
      : [];
    const message = cleanString(req.body?.message, 2500);

    const validation = validateContactForm({
      name,
      email,
      countryCode,
      phone,
      projectTypes,
      message,
    });
    if (!validation.isValid) {
      res.status(400).json({ error: 'Validation failed.', errors: validation.errors });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `inq-${crypto.randomUUID().slice(0, 8)}`,
      name,
      email,
      countryCode,
      phone,
      projectTypes,
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    try {
      await portfolioStore.createInquiry(inquiry);
      res.status(201).json({ ok: true, id: inquiry.id });
    } catch {
      res.status(500).json({ error: 'Unable to save inquiry.' });
    }
  });

  // Admin Auth Status (never exposes hashes or secrets)
  app.get('/api/admin/auth/status', async (_req, res) => {
    const envActive = isEnvPasscodeConfigured();
    const claimed = await portfolioStore.getAdminCredential();
    const storeStatus = portfolioStore.getStatus();
    res.json({
      configured: envActive || Boolean(claimed),
      envPasscodeActive: envActive,
      dbMode: storeStatus.dbMode,
      dbConnected: storeStatus.dbConnected,
      cloudinaryConfigured: isCloudinaryConfigured(),
    });
  });

  // First-Run One-Time Admin Setup Claim
  app.post('/api/admin/auth/setup', async (req, res) => {
    if (isEnvPasscodeConfigured()) {
      res.status(409).json({
        error: 'Admin passcode is already managed via environment secrets.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
    if (passcode.trim().length < 8) {
      res.status(400).json({ error: 'Passcode must be at least 8 characters.' });
      return;
    }

    const { salt, hashHex } = hashPasscode(passcode.trim());
    const claimed = await portfolioStore.claimAdminCredentialIfUnset({
      key: 'admin_credential',
      salt,
      hashHex,
      claimedAt: new Date().toISOString(),
    });

    if (!claimed) {
      res.status(409).json({ error: 'Admin passcode has already been claimed.' });
      return;
    }

    res.status(201).json({ token: signAdminToken() });
  });

  // Admin Sign-In
  app.post('/api/admin/auth/login', async (req, res) => {
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }

    // Configured environment passcode always overrides claimed fallback hash
    if (isEnvPasscodeConfigured()) {
      if (!verifyEnvPasscode(passcode)) {
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      res.json({ token: signAdminToken() });
      return;
    }

    const claimed = await portfolioStore.getAdminCredential();
    if (!claimed) {
      res.status(409).json({ error: 'Admin passcode is not configured yet.' });
      return;
    }

    if (!verifyHashedPasscode(passcode, claimed.salt, claimed.hashHex)) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }

    res.json({ token: signAdminToken() });
  });

  // Protected Admin Overview
  app.get('/api/admin/overview', requireAdminAuth, async (_req, res) => {
    try {
      const [projects, gallery, blogPosts, academics, inquiries] = await Promise.all([
        portfolioStore.listProjects(),
        portfolioStore.listGallery(),
        portfolioStore.listBlogPosts(),
        portfolioStore.listAcademics(),
        portfolioStore.listInquiries(),
      ]);
      const storeStatus = portfolioStore.getStatus();
      res.json({
        status: {
          dbMode: storeStatus.dbMode,
          dbConnected: storeStatus.dbConnected,
          cloudinaryConfigured: isCloudinaryConfigured(),
          envPasscodeActive: isEnvPasscodeConfigured(),
        },
        projects,
        gallery,
        blogPosts,
        academics,
        inquiries,
      });
    } catch {
      res.status(500).json({ error: 'Failed to load admin overview.' });
    }
  });

  // Protected Cloudinary Image Upload
  app.post(
    '/api/admin/upload',
    requireAdminAuth,
    (req, res, next) => {
      upload.single('image')(req, res, (err) => {
        if (err) {
          res.status(400).json({ error: err.message || 'Invalid file upload.' });
          return;
        }
        next();
      });
    },
    async (req, res) => {
      if (!req.file) {
        res.status(400).json({ error: 'Please select an image file to upload.' });
        return;
      }

      if (!isCloudinaryConfigured()) {
        res.status(503).json({
          error:
            'Cloudinary credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Secrets.',
        });
        return;
      }

      configureCloudinary();

      try {
        const result = await new Promise<{
          secure_url: string;
          public_id: string;
          width: number;
          height: number;
        }>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: 'neha_yadav_portfolio',
              resource_type: 'image',
            },
            (error, uploadResult) => {
              if (error || !uploadResult) {
                reject(error ?? new Error('Cloudinary upload failed.'));
                return;
              }
              resolve({
                secure_url: uploadResult.secure_url,
                public_id: uploadResult.public_id,
                width: uploadResult.width,
                height: uploadResult.height,
              });
            },
          );
          stream.end(req.file!.buffer);
        });

        res.status(201).json({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
        });
      } catch {
        res.status(502).json({ error: 'Cloudinary upload failed. Verify your API credentials.' });
      }
    },
  );

  // Protected Admin Projects CRUD
  app.post('/api/admin/projects', requireAdminAuth, async (req, res) => {
    const title = cleanString(req.body?.title, 120);
    const client = cleanString(req.body?.client, 120);
    const categoryRaw = cleanString(req.body?.category, 40) as Exclude<ProjectCategory, 'All'>;
    const year = cleanString(req.body?.year, 12) || String(new Date().getFullYear());
    const role = cleanString(req.body?.role, 160) || 'Brand Identity';
    const summary = cleanString(req.body?.summary, 400);
    const image = cleanString(req.body?.image, 600);

    if (title.length < 2 || summary.length < 8) {
      res.status(400).json({ error: 'Project title and summary are required.' });
      return;
    }
    if (!VALID_PROJECT_CATEGORIES.includes(categoryRaw)) {
      res.status(400).json({ error: 'Invalid project category.' });
      return;
    }
    if (image && !isSafeMediaUrl(image)) {
      res.status(400).json({ error: 'Image URL must be a valid https:// URL or relative / path.' });
      return;
    }

    const existing = await portfolioStore.listProjects();
    const num = String(existing.length + 1).padStart(2, '0');
    const slugBase = slugifyTitle(title) || `project-${num}`;
    const slug = existing.some((p) => p.slug === slugBase)
      ? `${slugBase}-${crypto.randomUUID().slice(0, 4)}`
      : slugBase;

    const project: ProjectItem = {
      id: `p-${crypto.randomUUID().slice(0, 8)}`,
      number: num,
      slug,
      title,
      category: categoryRaw,
      year,
      client: client || title,
      role,
      tools: ['Illustrator', 'Figma'],
      summary,
      image: image || undefined,
      artworkVariant: 'swiss-grid',
      accentColor: '#FF5A36',
      surfaceTint: '#EFEBE6',
      featured: Boolean(req.body?.featured),
      size: existing.length % 2 === 0 ? 'large' : 'small',
      challenge: cleanString(req.body?.challenge, 800) || summary,
      idea:
        cleanString(req.body?.idea, 800) ||
        'Crafted a clean, intentional visual system built around strong typography and whitespace.',
      outcome:
        cleanString(req.body?.outcome, 800) ||
        'Delivered cohesive brand collateral ready for print and digital launch.',
      metrics: cleanString(req.body?.metrics, 160) || 'Launched across web & print',
      palette: [
        { name: 'Off-White', hex: '#F7F5F2', role: 'Canvas' },
        { name: 'Electric Coral', hex: '#FF5A36', role: 'Primary accent' },
        { name: 'Ink Black', hex: '#111111', role: 'Typography' },
      ],
      typography: {
        displayFont: 'Bricolage Grotesque',
        bodyFont: 'Plus Jakarta Sans',
        specimenLine: `${title.toUpperCase()} · ${year}`,
      },
    };

    await portfolioStore.createProject(project);
    res.status(201).json(project);
  });

  app.delete('/api/admin/projects/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const deleted = await portfolioStore.deleteProject(id);
    if (!deleted) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Protected Admin Gallery CRUD
  app.post('/api/admin/gallery', requireAdminAuth, async (req, res) => {
    const title = cleanString(req.body?.title, 120);
    const year = cleanString(req.body?.year, 12) || String(new Date().getFullYear());
    const medium = cleanString(req.body?.medium, 120) || 'Graphic Study';
    const description = cleanString(req.body?.description, 320);
    const image = cleanString(req.body?.image, 600);
    const aspectRaw = cleanString(req.body?.aspect, 16);
    const aspect: GalleryItem['aspect'] =
      aspectRaw === 'tall' || aspectRaw === 'wide' ? aspectRaw : 'square';

    if (title.length < 2) {
      res.status(400).json({ error: 'Gallery title is required.' });
      return;
    }
    if (image && !isSafeMediaUrl(image)) {
      res.status(400).json({ error: 'Image URL must be a valid https:// URL or relative / path.' });
      return;
    }

    const item: GalleryItem = {
      id: `g-${crypto.randomUUID().slice(0, 8)}`,
      title,
      year,
      medium,
      aspect,
      image: image || undefined,
      artworkVariant: 'bauhaus-rhythm',
      accentColor: '#FF5A36',
      description: description || `${medium} created in ${year}.`,
    };

    await portfolioStore.createGalleryItem(item);
    res.status(201).json(item);
  });

  app.delete('/api/admin/gallery/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const deleted = await portfolioStore.deleteGalleryItem(id);
    if (!deleted) {
      res.status(404).json({ error: 'Gallery item not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Protected Admin Blog CRUD
  app.post('/api/admin/blog', requireAdminAuth, async (req, res) => {
    const title = cleanString(req.body?.title, 140);
    const categoryRaw = cleanString(req.body?.category, 40) as Exclude<BlogCategory, 'All'>;
    const readTime = cleanString(req.body?.readTime, 30) || '4 min read';
    const excerpt = cleanString(req.body?.excerpt, 360);
    const pullQuote = cleanString(req.body?.pullQuote, 260) || excerpt;
    const bodyText = cleanString(req.body?.content, 4000);
    const image = cleanString(req.body?.image, 600);

    if (title.length < 3 || excerpt.length < 10) {
      res.status(400).json({ error: 'Title and excerpt are required.' });
      return;
    }
    if (!VALID_BLOG_CATEGORIES.includes(categoryRaw)) {
      res.status(400).json({ error: 'Invalid blog category.' });
      return;
    }
    if (image && !isSafeMediaUrl(image)) {
      res.status(400).json({ error: 'Image URL must be a valid https:// URL or relative / path.' });
      return;
    }

    const slugBase = slugifyTitle(title) || `note-${crypto.randomUUID().slice(0, 4)}`;
    const existing = await portfolioStore.listBlogPosts();
    const slug = existing.some((p) => p.slug === slugBase)
      ? `${slugBase}-${crypto.randomUUID().slice(0, 4)}`
      : slugBase;

    const paragraphs = bodyText
      ? bodyText
          .split(/\n{2,}/)
          .map((p) => p.trim())
          .filter(Boolean)
      : [excerpt];

    const post: BlogPost = {
      id: `b-${crypto.randomUUID().slice(0, 8)}`,
      slug,
      title,
      category: categoryRaw,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
      readTime,
      excerpt,
      image: image || undefined,
      artworkVariant: 'editorial-spread',
      pullQuote,
      sections: [
        {
          heading: 'Key Notes',
          paragraphs,
        },
      ],
    };

    await portfolioStore.createBlogPost(post);
    res.status(201).json(post);
  });

  app.delete('/api/admin/blog/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const deleted = await portfolioStore.deleteBlogPost(id);
    if (!deleted) {
      res.status(404).json({ error: 'Blog post not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Protected Admin Academic Journey CRUD (10th, 12th, BCA, MCA)
  app.post('/api/admin/academics', requireAdminAuth, async (req, res) => {
    const stage = cleanString(req.body?.stage, 40);
    const degree = cleanString(req.body?.degree, 160);
    const institution = cleanString(req.body?.institution, 160);
    const period = cleanString(req.body?.period, 60);
    const scoreOrFocus = cleanString(req.body?.scoreOrFocus, 160);
    const description = cleanString(req.body?.description, 500);
    const orderNum = Number(req.body?.order);

    if (!stage || !degree || !institution || !period) {
      res.status(400).json({ error: 'Stage, degree, institution, and period are required.' });
      return;
    }

    const existing = await portfolioStore.listAcademics();
    const milestone: AcademicMilestone = {
      id: `acad-${crypto.randomUUID().slice(0, 8)}`,
      stage,
      degree,
      institution,
      period,
      scoreOrFocus: scoreOrFocus || 'Core Coursework',
      description: description || `${degree} at ${institution}.`,
      order: Number.isFinite(orderNum) ? orderNum : existing.length + 1,
    };

    await portfolioStore.createAcademic(milestone);
    res.status(201).json(milestone);
  });

  app.put('/api/admin/academics/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const stage = cleanString(req.body?.stage, 40);
    const degree = cleanString(req.body?.degree, 160);
    const institution = cleanString(req.body?.institution, 160);
    const period = cleanString(req.body?.period, 60);
    const scoreOrFocus = cleanString(req.body?.scoreOrFocus, 160);
    const description = cleanString(req.body?.description, 500);
    const orderNum = Number(req.body?.order);

    if (!stage || !degree || !institution || !period) {
      res.status(400).json({ error: 'Stage, degree, institution, and period are required.' });
      return;
    }

    const updated = await portfolioStore.updateAcademic(id, {
      stage,
      degree,
      institution,
      period,
      scoreOrFocus: scoreOrFocus || 'Core Coursework',
      description: description || `${degree} at ${institution}.`,
      order: Number.isFinite(orderNum) ? orderNum : 1,
    });

    if (!updated) {
      res.status(404).json({ error: 'Academic milestone not found.' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/academics/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const deleted = await portfolioStore.deleteAcademic(id);
    if (!deleted) {
      res.status(404).json({ error: 'Academic milestone not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Protected Admin Inquiries Actions
  app.patch('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const status = cleanString(req.body?.status, 20);
    if (status !== 'new' && status !== 'read' && status !== 'archived') {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const updated = await portfolioStore.updateInquiryStatus(id, status);
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json(updated);
  });

  app.delete('/api/admin/inquiries/:id', requireAdminAuth, async (req, res) => {
    const id = cleanString(req.params.id, 64);
    const deleted = await portfolioStore.deleteInquiry(id);
    if (!deleted) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ ok: true });
  });

  const buildHtmlWithMeta = async (req: express.Request, baseHtml: string): Promise<string> => {
    const origin = resolveRequestOrigin({
      appUrl: process.env.APP_URL,
      forwardedProto: req.headers['x-forwarded-proto'] as string | undefined,
      forwardedHost: req.headers['x-forwarded-host'] as string | undefined,
      host: req.get('host'),
      protocol: req.protocol,
    });
    const [projects, blogPosts] = await Promise.all([
      portfolioStore.listProjects().catch(() => []),
      portfolioStore.listBlogPosts().catch(() => []),
    ]);
    const meta = getRouteMeta(req.path, origin, projects, blogPosts);
    return injectMetaTags(baseHtml, meta);
  };

  const isHtmlPageRequest = (reqPath: string): boolean => {
    if (
      reqPath.startsWith('/api/') ||
      reqPath.startsWith('/@') ||
      reqPath.startsWith('/src/') ||
      reqPath.startsWith('/node_modules/') ||
      reqPath.startsWith('/assets/')
    ) {
      return false;
    }
    return !/\.[a-zA-Z0-9]+$/.test(reqPath);
  };

  // Dev vs Production SPA Serving with Dynamic Per-Route OG/Twitter Metadata
  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.get('*', async (req, res, next) => {
      if (!isHtmlPageRequest(req.path)) {
        next();
        return;
      }
      try {
        const rawHtml = await fs.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const finalHtml = await buildHtmlWithMeta(req, transformed);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distTemplate = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');
    app.use(express.static(distDir, { index: false }));
    app.get('*', async (req, res, next) => {
      if (!isHtmlPageRequest(req.path)) {
        next();
        return;
      }
      try {
        const finalHtml = await buildHtmlWithMeta(req, distTemplate);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
