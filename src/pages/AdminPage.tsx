import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Database,
  Edit3,
  ExternalLink,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import type {
  AcademicMilestone,
  AdminSystemStatus,
  AppRoute,
  BlogCategory,
  BlogPost,
  ContactInquiry,
  GalleryItem,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';
import { formatPhoneDisplay, isSafeMediaUrl, sortAcademicJourney } from '../utils/portfolio';

interface AdminPageProps {
  onRefreshPortfolio: () => Promise<void>;
  onNavigate: (route: AppRoute) => void;
}

type AdminTab = 'inquiries' | 'projects' | 'gallery' | 'blog' | 'academics';

interface AuthStatusResponse extends AdminSystemStatus {
  configured: boolean;
}

interface OverviewResponse {
  status: AdminSystemStatus;
  projects: ProjectItem[];
  gallery: GalleryItem[];
  blogPosts: BlogPost[];
  academics: AcademicMilestone[];
  inquiries: ContactInquiry[];
}

const PROJECT_CATEGORIES: Exclude<ProjectCategory, 'All'>[] = [
  'Branding',
  'Social Media',
  'Packaging',
  'Poster',
  'UI',
];

const BLOG_CATEGORIES: Exclude<BlogCategory, 'All'>[] = [
  'Design Tips',
  'Process',
  'Inspiration',
  'Tools',
  'Career',
];

function CloudinaryImageField({
  label,
  value,
  onChange,
  token,
  cloudinaryConfigured,
  onAuthExpired,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  token: string;
  cloudinaryConfigured: boolean;
  onAuthExpired: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadMsg(null);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.status === 401) {
        onAuthExpired();
        return;
      }

      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadError(data.error || 'Image upload failed.');
        return;
      }

      onChange(data.url);
      setUploadMsg('Uploaded to Cloudinary');
    } catch {
      setUploadError('Network error uploading image.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const safePreview = value && isSafeMediaUrl(value) ? value : null;

  return (
    <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[#FF5A36] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#FF5A36]" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <UploadCloud className="h-3.5 w-3.5 text-[#FF5A36]" />
                <span>Upload via Cloudinary</span>
              </>
            )}
          </button>
        </div>
      </div>

      <input
        type="url"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setUploadMsg(null);
          setUploadError(null);
        }}
        placeholder="https://res.cloudinary.com/... or /src/assets/..."
        className="w-full border-b border-[var(--border)] bg-transparent py-2 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/55 focus:border-[#FF5A36] focus:outline-none"
      />

      {!cloudinaryConfigured && (
        <p className="font-mono-code text-[11px] text-[var(--muted)]">
          Cloudinary secrets not set yet — you can paste any https:// URL or add CLOUDINARY_* keys in Secrets.
        </p>
      )}
      {uploadMsg && (
        <p className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#D63E1C] dark:text-[#FF785A]">
          <Check className="h-3.5 w-3.5" /> {uploadMsg}
        </p>
      )}
      {uploadError && (
        <p role="alert" className="text-xs font-medium text-[#D63E1C] dark:text-[#FF785A]">
          {uploadError}
        </p>
      )}

      {safePreview && (
        <div className="flex items-center gap-3 pt-1">
          <img
            src={safePreview}
            alt="Uploaded preview"
            className="h-14 w-20 rounded-lg border border-[var(--border)] object-cover"
          />
          <span className="truncate font-mono-code text-[11px] text-[var(--muted)]">
            {safePreview}
          </span>
        </div>
      )}
    </div>
  );
}

export function AdminPage({ onRefreshPortfolio, onNavigate }: AdminPageProps) {
  // Security rule: admin session token lives strictly in React state memory (never localStorage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Project form state
  const [projTitle, setProjTitle] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projCategory, setProjCategory] =
    useState<Exclude<ProjectCategory, 'All'>>('Branding');
  const [projYear, setProjYear] = useState(String(new Date().getFullYear()));
  const [projRole, setProjRole] = useState('Brand Identity');
  const [projSummary, setProjSummary] = useState('');
  const [projImage, setProjImage] = useState('');
  const [projFeatured, setProjFeatured] = useState(false);

  // Gallery form state
  const [galTitle, setGalTitle] = useState('');
  const [galYear, setGalYear] = useState(String(new Date().getFullYear()));
  const [galMedium, setGalMedium] = useState('Graphic Study');
  const [galAspect, setGalAspect] = useState<GalleryItem['aspect']>('square');
  const [galDescription, setGalDescription] = useState('');
  const [galImage, setGalImage] = useState('');

  // Blog form state
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] =
    useState<Exclude<BlogCategory, 'All'>>('Design Tips');
  const [blogReadTime, setBlogReadTime] = useState('4 min read');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogPullQuote, setBlogPullQuote] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogImage, setBlogImage] = useState('');

  // Academic form & edit state
  const [acadStage, setAcadStage] = useState('');
  const [acadDegree, setAcadDegree] = useState('');
  const [acadInstitution, setAcadInstitution] = useState('');
  const [acadPeriod, setAcadPeriod] = useState('');
  const [acadFocus, setAcadFocus] = useState('');
  const [acadDescription, setAcadDescription] = useState('');
  const [acadOrder, setAcadOrder] = useState('5');
  const [editingAcadId, setEditingAcadId] = useState<string | null>(null);
  const [editAcadDraft, setEditAcadDraft] = useState<Omit<AcademicMilestone, 'id'> | null>(null);

  const [busyAction, setBusyAction] = useState(false);

  const loadAuthStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/auth/status');
      if (res.ok) {
        const data = (await res.json()) as AuthStatusResponse;
        setAuthStatus(data);
      }
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAuthStatus();
  }, [loadAuthStatus]);

  const handleAuthExpired = useCallback(() => {
    setToken(null);
    setOverview(null);
    setAuthError('Your admin session expired. Please sign in again.');
    loadAuthStatus();
  }, [loadAuthStatus]);

  const fetchOverview = useCallback(
    async (authToken: string) => {
      setOverviewLoading(true);
      try {
        const res = await fetch('/api/admin/overview', {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (res.status === 401) {
          handleAuthExpired();
          return;
        }
        if (!res.ok) {
          setActionError('Unable to load admin overview.');
          return;
        }
        const data = (await res.json()) as OverviewResponse;
        setOverview(data);
      } catch {
        setActionError('Network error loading admin data.');
      } finally {
        setOverviewLoading(false);
      }
    },
    [handleAuthExpired],
  );

  useEffect(() => {
    if (token) {
      fetchOverview(token);
    }
  }, [token, fetchOverview]);

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcode.trim().length < 8) {
      setAuthError('Passcode must be at least 8 characters.');
      return;
    }
    if (passcode.trim() !== confirmPasscode.trim()) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not claim admin passcode.');
        await loadAuthStatus();
        return;
      }
      setToken(data.token);
      setPasscode('');
      setConfirmPasscode('');
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passcode.trim()) {
      setAuthError('Please enter your admin passcode.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid passcode.');
        return;
      }
      setToken(data.token);
      setPasscode('');
    } catch {
      setAuthError('Network error signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const runMutation = async (
    url: string,
    method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    body?: unknown,
    successMessage?: string,
  ): Promise<boolean> => {
    if (!token) return false;
    setBusyAction(true);
    setActionBanner(null);
    setActionError(null);
    try {
      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });

      if (res.status === 401) {
        handleAuthExpired();
        return false;
      }

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setActionError(data.error || 'Action failed.');
        return false;
      }

      await Promise.all([fetchOverview(token), onRefreshPortfolio()]);
      if (successMessage) setActionBanner(successMessage);
      return true;
    } catch {
      setActionError('Network error saving changes.');
      return false;
    } finally {
      setBusyAction(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await runMutation(
      '/api/admin/projects',
      'POST',
      {
        title: projTitle,
        client: projClient,
        category: projCategory,
        year: projYear,
        role: projRole,
        summary: projSummary,
        image: projImage,
        featured: projFeatured,
      },
      'Project added to portfolio.',
    );
    if (ok) {
      setProjTitle('');
      setProjClient('');
      setProjSummary('');
      setProjImage('');
      setProjFeatured(false);
    }
  };

  const handleCreateGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await runMutation(
      '/api/admin/gallery',
      'POST',
      {
        title: galTitle,
        year: galYear,
        medium: galMedium,
        aspect: galAspect,
        description: galDescription,
        image: galImage,
      },
      'Gallery piece added.',
    );
    if (ok) {
      setGalTitle('');
      setGalDescription('');
      setGalImage('');
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await runMutation(
      '/api/admin/blog',
      'POST',
      {
        title: blogTitle,
        category: blogCategory,
        readTime: blogReadTime,
        excerpt: blogExcerpt,
        pullQuote: blogPullQuote,
        content: blogContent,
        image: blogImage,
      },
      'Article published to journal.',
    );
    if (ok) {
      setBlogTitle('');
      setBlogExcerpt('');
      setBlogPullQuote('');
      setBlogContent('');
      setBlogImage('');
    }
  };

  const handleCreateAcademic = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await runMutation(
      '/api/admin/academics',
      'POST',
      {
        stage: acadStage,
        degree: acadDegree,
        institution: acadInstitution,
        period: acadPeriod,
        scoreOrFocus: acadFocus,
        description: acadDescription,
        order: Number(acadOrder) || 5,
      },
      'Academic milestone added.',
    );
    if (ok) {
      setAcadStage('');
      setAcadDegree('');
      setAcadInstitution('');
      setAcadPeriod('');
      setAcadFocus('');
      setAcadDescription('');
      setAcadOrder(String((overview?.academics.length ?? 4) + 2));
    }
  };

  const handleSaveAcademicEdit = async (id: string) => {
    if (!editAcadDraft) return;
    const ok = await runMutation(
      `/api/admin/academics/${id}`,
      'PUT',
      editAcadDraft,
      'Academic milestone updated.',
    );
    if (ok) {
      setEditingAcadId(null);
      setEditAcadDraft(null);
    }
  };

  // Unauthenticated View (First-Run Claim or Login)
  if (!token) {
    const isSetup = authStatus && !authStatus.configured && !authStatus.envPasscodeActive;

    return (
      <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-24 md:px-10 md:pt-40">
        <div className="mx-auto max-w-lg rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-8 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FF5A36] text-[#111111]">
              {isSetup ? <KeyRound className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
            </span>
            {authStatus && (
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                {authStatus.dbMode === 'mongodb' ? 'MongoDB Connected' : 'In-Memory Preview'}
              </span>
            )}
          </div>

          <p className="mt-6 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Studio Workspace
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {isSetup ? 'Claim Admin Access' : 'Admin Sign-In'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {isSetup
              ? 'Create an initial admin passcode (minimum 8 characters) to manage projects, gallery uploads, blog posts, academic timeline, and client inquiries. Setting ADMIN_PASSCODE in Secrets overrides this passcode.'
              : 'Sign in with your studio passcode to manage portfolio content, Cloudinary uploads, academic milestones, and client inquiries.'}
          </p>

          {authLoading ? (
            <div className="mt-8 flex items-center gap-3 text-sm text-[var(--muted)]">
              <Loader2 className="h-4 w-4 animate-spin text-[#FF5A36]" />
              <span>Checking workspace configuration...</span>
            </div>
          ) : (
            <form
              onSubmit={isSetup ? handleFirstRunSetup : handleLogin}
              className="mt-8 space-y-6"
            >
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
                >
                  {isSetup ? 'New Admin Passcode' : 'Admin Passcode'}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  autoComplete={isSetup ? 'new-password' : 'current-password'}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="mt-2 w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] focus:border-[#FF5A36] focus:outline-none"
                />
              </div>

              {isSetup && (
                <div>
                  <label
                    htmlFor="admin-passcode-confirm"
                    className="block font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-passcode-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="••••••••"
                    className="mt-2 w-full border-b border-[var(--border)] bg-transparent py-3 text-base text-[var(--text)] focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
              )}

              {authError && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#D63E1C]/40 bg-[#FF5A36]/10 px-4 py-3 text-sm font-medium text-[#D63E1C] dark:text-[#FF785A]"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3.5 text-sm font-medium text-[#111111] transition-colors hover:bg-[#e54d2b] cursor-pointer disabled:opacity-60"
              >
                {authSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{isSetup ? 'Claiming Workspace...' : 'Signing In...'}</span>
                  </>
                ) : (
                  <span>{isSetup ? 'Set Passcode & Open Admin' : 'Open Admin Panel'}</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const unreadCount =
    overview?.inquiries.filter((inq) => inq.status === 'new').length ?? 0;
  const sortedAcademics = sortAcademicJourney(overview?.academics ?? []);

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-20 md:px-10 md:pt-36">
      {/* Header Bar */}
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Portfolio CMS · Neha Yadav
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Studio Admin Panel
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium hover:border-[#FF5A36] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>View About Timeline</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setToken(null);
              setOverview(null);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-xs font-medium text-[var(--muted)] hover:border-[#FF5A36] hover:text-[var(--text)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Storage & Metrics Strip */}
      {overview && (
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Database
              </span>
              <Database className="h-4 w-4 text-[#FF5A36]" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold">
              {overview.status.dbMode === 'mongodb'
                ? 'MongoDB Atlas Connected'
                : 'In-Memory Preview'}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {overview.status.dbMode === 'mongodb'
                ? 'All changes persist directly in MongoDB.'
                : 'Add MONGO_URI in Settings → Secrets for cloud persistence.'}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Media Storage
              </span>
              <UploadCloud className="h-4 w-4 text-[#FF5A36]" />
            </div>
            <p className="mt-3 font-display text-lg font-semibold">
              {overview.status.cloudinaryConfigured
                ? 'Cloudinary Ready'
                : 'Cloudinary Secrets Needed'}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">
              {overview.status.cloudinaryConfigured
                ? 'Direct uploads stream to neha_yadav_portfolio.'
                : 'Set CLOUDINARY_CLOUD_NAME, API_KEY & API_SECRET in Secrets.'}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Published Content
              </span>
              <Layers className="h-4 w-4 text-[#FF5A36]" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold tabular-nums">
              {overview.projects.length} Projects · {overview.gallery.length} Artworks
            </p>
            <p className="mt-1 font-mono-code text-xs tabular-nums text-[var(--muted)]">
              {overview.blogPosts.length} Essays · {overview.academics.length} Academic Stages
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                Client Inquiries
              </span>
              <Inbox className="h-4 w-4 text-[#FF5A36]" />
            </div>
            <p className="mt-3 font-display text-2xl font-semibold tabular-nums">
              {overview.inquiries.length} Total
            </p>
            <p className="mt-1 font-mono-code text-xs tabular-nums text-[#D63E1C] dark:text-[#FF785A]">
              {unreadCount} unread {unreadCount === 1 ? 'brief' : 'briefs'}
            </p>
          </div>
        </section>
      )}

      {/* Feedback Alerts */}
      {actionBanner && (
        <div
          role="status"
          className="mt-6 flex items-center justify-between rounded-xl border border-[#FF5A36]/40 bg-[#FF5A36]/10 px-4 py-3 text-sm font-medium text-[var(--text)]"
        >
          <span>{actionBanner}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setActionBanner(null)}
            className="cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {actionError && (
        <div
          role="alert"
          className="mt-6 flex items-center justify-between rounded-xl border border-[#D63E1C]/50 bg-[#D63E1C]/10 px-4 py-3 text-sm font-medium text-[#D63E1C] dark:text-[#FF785A]"
        >
          <span>{actionError}</span>
          <button
            type="button"
            aria-label="Dismiss error"
            onClick={() => setActionError(null)}
            className="cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Workspace Tabs */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="mt-8 flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4"
      >
        {(
          [
            { id: 'inquiries', label: `Inquiries (${overview?.inquiries.length ?? 0})`, Icon: Inbox },
            { id: 'academics', label: `Academic Journey (${sortedAcademics.length})`, Icon: GraduationCap },
            { id: 'projects', label: `Projects (${overview?.projects.length ?? 0})`, Icon: Layers },
            { id: 'gallery', label: `Gallery (${overview?.gallery.length ?? 0})`, Icon: ImageIcon },
            { id: 'blog', label: `Blog (${overview?.blogPosts.length ?? 0})`, Icon: FileText },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#111111] text-[#F7F5F2] dark:bg-[#F2F0EC] dark:text-[#111111]'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {overviewLoading && !overview ? (
        <div className="mt-12 flex items-center gap-3 text-sm text-[var(--muted)]">
          <Loader2 className="h-4 w-4 animate-spin text-[#FF5A36]" />
          <span>Loading studio workspace...</span>
        </div>
      ) : (
        <div className="mt-10">
          {/* TAB 1: INQUIRIES */}
          {activeTab === 'inquiries' && overview && (
            <section className="space-y-4">
              {overview.inquiries.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
                  <p className="font-display text-xl font-medium">No client inquiries yet</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Messages submitted via the Contact page appear here automatically.
                  </p>
                </div>
              ) : (
                overview.inquiries.map((inq) => (
                  <article
                    key={inq.id}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="font-display text-xl font-semibold">{inq.name}</h2>
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] uppercase ${
                              inq.status === 'new'
                                ? 'bg-[#FF5A36] text-[#111111]'
                                : 'border border-[var(--border)] text-[var(--muted)]'
                            }`}
                          >
                            {inq.status}
                          </span>
                          <span className="font-mono-code text-xs text-[var(--muted)]">
                            {new Date(inq.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="mt-1.5 font-mono-code text-xs text-[var(--muted)]">
                          {inq.email} · {formatPhoneDisplay(inq.countryCode, inq.phone)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {inq.projectTypes.map((type) => (
                            <span
                              key={type}
                              className="rounded-[50px] border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text)]">
                          {inq.message}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {inq.status !== 'read' && (
                          <button
                            type="button"
                            disabled={busyAction}
                            onClick={() =>
                              runMutation(
                                `/api/admin/inquiries/${inq.id}`,
                                'PATCH',
                                { status: 'read' },
                                'Inquiry marked as read.',
                              )
                            }
                            className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium hover:border-[#FF5A36] cursor-pointer whitespace-nowrap"
                          >
                            Mark Read
                          </button>
                        )}
                        {inq.status !== 'archived' && (
                          <button
                            type="button"
                            disabled={busyAction}
                            onClick={() =>
                              runMutation(
                                `/api/admin/inquiries/${inq.id}`,
                                'PATCH',
                                { status: 'archived' },
                                'Inquiry archived.',
                              )
                            }
                            className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted)] hover:border-[#FF5A36] cursor-pointer whitespace-nowrap"
                          >
                            Archive
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={busyAction}
                          aria-label={`Delete inquiry from ${inq.name}`}
                          onClick={() =>
                            runMutation(
                              `/api/admin/inquiries/${inq.id}`,
                              'DELETE',
                              undefined,
                              'Inquiry deleted.',
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[#D63E1C] hover:border-[#D63E1C] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </section>
          )}

          {/* TAB 2: ACADEMIC JOURNEY (10th, 12th, BCA, MCA) */}
          {activeTab === 'academics' && (
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl font-semibold">
                  Timeline Milestones (10th, 12th, BCA, MCA)
                </h2>
                {sortedAcademics.map((item) => {
                  const isEditing = editingAcadId === item.id && editAcadDraft;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                    >
                      {isEditing ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <input
                              type="text"
                              value={editAcadDraft.stage}
                              onChange={(e) =>
                                setEditAcadDraft({ ...editAcadDraft, stage: e.target.value })
                              }
                              placeholder="Stage (e.g. MCA)"
                              className="border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                            />
                            <input
                              type="text"
                              value={editAcadDraft.period}
                              onChange={(e) =>
                                setEditAcadDraft({ ...editAcadDraft, period: e.target.value })
                              }
                              placeholder="Period"
                              className="border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                            />
                            <input
                              type="number"
                              value={editAcadDraft.order}
                              onChange={(e) =>
                                setEditAcadDraft({
                                  ...editAcadDraft,
                                  order: Number(e.target.value) || 1,
                                })
                              }
                              placeholder="Order"
                              className="border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                            />
                          </div>
                          <input
                            type="text"
                            value={editAcadDraft.degree}
                            onChange={(e) =>
                              setEditAcadDraft({ ...editAcadDraft, degree: e.target.value })
                            }
                            placeholder="Degree Title"
                            className="w-full border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                          />
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <input
                              type="text"
                              value={editAcadDraft.institution}
                              onChange={(e) =>
                                setEditAcadDraft({
                                  ...editAcadDraft,
                                  institution: e.target.value,
                                })
                              }
                              placeholder="Institution / Board"
                              className="border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                            />
                            <input
                              type="text"
                              value={editAcadDraft.scoreOrFocus}
                              onChange={(e) =>
                                setEditAcadDraft({
                                  ...editAcadDraft,
                                  scoreOrFocus: e.target.value,
                                })
                              }
                              placeholder="Focus or Score"
                              className="border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={editAcadDraft.description}
                            onChange={(e) =>
                              setEditAcadDraft({
                                ...editAcadDraft,
                                description: e.target.value,
                              })
                            }
                            className="w-full border-b border-[var(--border)] bg-transparent py-2 text-sm focus:border-[#FF5A36] focus:outline-none"
                          />
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => handleSaveAcademicEdit(item.id)}
                              className="rounded-full bg-[#FF5A36] px-4 py-1.5 text-xs font-medium text-[#111111] cursor-pointer"
                            >
                              Save Changes
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAcadId(null);
                                setEditAcadDraft(null);
                              }}
                              className="rounded-full border border-[var(--border)] px-4 py-1.5 text-xs font-medium cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="rounded-[50px] bg-[#FF5A36] px-2.5 py-0.5 font-mono-code text-xs font-medium text-[#111111]">
                                {item.stage}
                              </span>
                              <span className="font-mono-code text-xs tabular-nums text-[var(--muted)]">
                                {item.period} · Order {item.order}
                              </span>
                            </div>
                            <h3 className="mt-2 font-display text-xl font-semibold">
                              {item.degree}
                            </h3>
                            <p className="text-xs font-medium text-[var(--muted)]">
                              {item.institution} · {item.scoreOrFocus}
                            </p>
                            <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingAcadId(item.id);
                                setEditAcadDraft({
                                  stage: item.stage,
                                  degree: item.degree,
                                  institution: item.institution,
                                  period: item.period,
                                  scoreOrFocus: item.scoreOrFocus,
                                  description: item.description,
                                  order: item.order,
                                });
                              }}
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:border-[#FF5A36] cursor-pointer"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() =>
                                runMutation(
                                  `/api/admin/academics/${item.id}`,
                                  'DELETE',
                                  undefined,
                                  'Academic milestone removed.',
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[#D63E1C] hover:border-[#D63E1C] cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleCreateAcademic}
                className="lg:col-span-5 h-fit space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h2 className="font-display text-xl font-semibold">Add Academic Milestone</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={acadStage}
                    onChange={(e) => setAcadStage(e.target.value)}
                    placeholder="Stage (e.g. Diploma)"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                  <input
                    type="number"
                    value={acadOrder}
                    onChange={(e) => setAcadOrder(e.target.value)}
                    placeholder="Timeline Order"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={acadDegree}
                  onChange={(e) => setAcadDegree(e.target.value)}
                  placeholder="Degree / Certificate Title"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={acadInstitution}
                  onChange={(e) => setAcadInstitution(e.target.value)}
                  placeholder="School / University / Board"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={acadPeriod}
                    onChange={(e) => setAcadPeriod(e.target.value)}
                    placeholder="Period (e.g. 2023 — 2024)"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={acadFocus}
                    onChange={(e) => setAcadFocus(e.target.value)}
                    placeholder="Score / Specialization"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  value={acadDescription}
                  onChange={(e) => setAcadDescription(e.target.value)}
                  placeholder="Highlights and key coursework..."
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={busyAction}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-5 py-3 text-xs font-medium text-[#111111] hover:bg-[#e54d2b] cursor-pointer disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Milestone</span>
                </button>
              </form>
            </section>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === 'projects' && overview && (
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-display text-2xl font-semibold">Portfolio Case Studies</h2>
                {overview.projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {proj.image ? (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="h-14 w-20 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] font-mono-code text-xs text-[var(--muted)]">
                          {proj.number}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg font-semibold">
                          {proj.number} · {proj.title}
                        </p>
                        <p className="font-mono-code text-xs text-[var(--muted)]">
                          {proj.category} · {proj.client} · {proj.year}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busyAction}
                      aria-label={`Delete project ${proj.title}`}
                      onClick={() =>
                        runMutation(
                          `/api/admin/projects/${proj.id}`,
                          'DELETE',
                          undefined,
                          'Project deleted.',
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[#D63E1C] hover:border-[#D63E1C] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateProject}
                className="lg:col-span-5 h-fit space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h2 className="font-display text-xl font-semibold">Add New Project</h2>
                <input
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="Project Title"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={projClient}
                    onChange={(e) => setProjClient(e.target.value)}
                    placeholder="Client Name"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={projYear}
                    onChange={(e) => setProjYear(e.target.value)}
                    placeholder="Year (e.g. 2026)"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={projCategory}
                    onChange={(e) =>
                      setProjCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                    }
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[var(--bg)]">
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={projRole}
                    onChange={(e) => setProjRole(e.target.value)}
                    placeholder="Role"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={projSummary}
                  onChange={(e) => setProjSummary(e.target.value)}
                  placeholder="Short project summary (at least 8 characters)..."
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <CloudinaryImageField
                  label="Project Cover Image"
                  value={projImage}
                  onChange={setProjImage}
                  token={token}
                  cloudinaryConfigured={overview.status.cloudinaryConfigured}
                  onAuthExpired={handleAuthExpired}
                />
                <label className="flex items-center gap-2.5 text-xs font-medium text-[var(--muted)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={projFeatured}
                    onChange={(e) => setProjFeatured(e.target.checked)}
                    className="accent-[#FF5A36]"
                  />
                  <span>Feature on Home horizontal showcase</span>
                </label>
                <button
                  type="submit"
                  disabled={busyAction}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-5 py-3 text-xs font-medium text-[#111111] hover:bg-[#e54d2b] cursor-pointer disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>Publish Project</span>
                </button>
              </form>
            </section>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === 'gallery' && overview && (
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {overview.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-14 w-16 shrink-0 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] font-mono-code text-[11px] uppercase text-[var(--muted)]">
                          {item.aspect}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-semibold">
                          {item.title}
                        </h3>
                        <p className="truncate font-mono-code text-xs text-[var(--muted)]">
                          {item.medium} · {item.year}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--border)] pt-3">
                      <span className="font-mono-code text-[11px] uppercase text-[var(--muted)]">
                        {item.aspect}
                      </span>
                      <button
                        type="button"
                        disabled={busyAction}
                        onClick={() =>
                          runMutation(
                            `/api/admin/gallery/${item.id}`,
                            'DELETE',
                            undefined,
                            'Gallery item removed.',
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#D63E1C] hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateGallery}
                className="lg:col-span-5 h-fit space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h2 className="font-display text-xl font-semibold">Add Gallery Piece</h2>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="Artwork Title"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={galYear}
                    onChange={(e) => setGalYear(e.target.value)}
                    placeholder="Year"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                  <select
                    value={galAspect}
                    onChange={(e) => setGalAspect(e.target.value as GalleryItem['aspect'])}
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  >
                    <option value="square" className="bg-[var(--bg)]">
                      Square (1:1)
                    </option>
                    <option value="tall" className="bg-[var(--bg)]">
                      Tall (3:4)
                    </option>
                    <option value="wide" className="bg-[var(--bg)]">
                      Wide (16:11)
                    </option>
                  </select>
                </div>
                <input
                  type="text"
                  value={galMedium}
                  onChange={(e) => setGalMedium(e.target.value)}
                  placeholder="Medium (e.g. Risograph on Cotton)"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={galDescription}
                  onChange={(e) => setGalDescription(e.target.value)}
                  placeholder="Short description..."
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <CloudinaryImageField
                  label="Gallery Artwork"
                  value={galImage}
                  onChange={setGalImage}
                  token={token}
                  cloudinaryConfigured={overview.status.cloudinaryConfigured}
                  onAuthExpired={handleAuthExpired}
                />
                <button
                  type="submit"
                  disabled={busyAction}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-5 py-3 text-xs font-medium text-[#111111] hover:bg-[#e54d2b] cursor-pointer disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to Gallery</span>
                </button>
              </form>
            </section>
          )}

          {/* TAB 5: BLOG POSTS */}
          {activeTab === 'blog' && overview && (
            <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-display text-2xl font-semibold">Journal Essays</h2>
                {overview.blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <div>
                      <p className="font-mono-code text-xs text-[var(--muted)]">
                        {post.category} · {post.date} · {post.readTime}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold">{post.title}</h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{post.excerpt}</p>
                    </div>
                    <button
                      type="button"
                      disabled={busyAction}
                      onClick={() =>
                        runMutation(
                          `/api/admin/blog/${post.id}`,
                          'DELETE',
                          undefined,
                          'Essay deleted.',
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[#D63E1C] hover:border-[#D63E1C] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCreateBlog}
                className="lg:col-span-5 h-fit space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h2 className="font-display text-xl font-semibold">Publish New Essay</h2>
                <input
                  type="text"
                  required
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  placeholder="Article Title"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={blogCategory}
                    onChange={(e) =>
                      setBlogCategory(e.target.value as Exclude<BlogCategory, 'All'>)
                    }
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="bg-[var(--bg)]">
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={blogReadTime}
                    onChange={(e) => setBlogReadTime(e.target.value)}
                    placeholder="Read time"
                    className="border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  placeholder="Short excerpt (at least 10 characters)..."
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <input
                  type="text"
                  value={blogPullQuote}
                  onChange={(e) => setBlogPullQuote(e.target.value)}
                  placeholder="Pull quote (optional)"
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  placeholder="Article paragraphs (separate with blank lines)..."
                  className="w-full border-b border-[var(--border)] bg-transparent py-2.5 text-sm focus:border-[#FF5A36] focus:outline-none"
                />
                <CloudinaryImageField
                  label="Essay Cover Image (Optional)"
                  value={blogImage}
                  onChange={setBlogImage}
                  token={token}
                  cloudinaryConfigured={overview.status.cloudinaryConfigured}
                  onAuthExpired={handleAuthExpired}
                />
                <button
                  type="submit"
                  disabled={busyAction}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A36] px-5 py-3 text-xs font-medium text-[#111111] hover:bg-[#e54d2b] cursor-pointer disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>Publish Essay</span>
                </button>
              </form>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
