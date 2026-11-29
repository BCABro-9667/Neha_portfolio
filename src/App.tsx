import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type {
  AcademicMilestone,
  AppRoute,
  BlogPost,
  GalleryItem,
  ProjectItem,
} from './types/portfolio';
import {
  ACADEMIC_JOURNEY,
  BLOG_POSTS,
  GALLERY_ITEMS,
  PROJECTS,
} from './data/portfolioData';
import { parseRoute, routeToPath } from './utils/portfolio';
import { CustomCursor } from './components/CustomCursor';
import { PageLoader } from './components/PageLoader';
import { PageTransition } from './components/PageTransition';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function getPageTitle(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return 'Neha Yadav | Graphic Designer';
    case 'about':
      return 'About | Neha Yadav';
    case 'projects':
      return 'Selected Work | Neha Yadav';
    case 'project-detail':
      return 'Case Study | Neha Yadav';
    case 'gallery':
      return 'Gallery | Neha Yadav';
    case 'blog':
      return 'Thoughts & Notes | Neha Yadav';
    case 'blog-post':
      return 'Article | Neha Yadav';
    case 'contact':
      return 'Contact | Neha Yadav';
    case 'admin':
      return 'Admin Panel | Neha Yadav';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));
  const [loaderDone, setLoaderDone] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(PROJECTS);
  const [gallery, setGallery] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(BLOG_POSTS);
  const [academics, setAcademics] = useState<AcademicMilestone[]>(ACADEMIC_JOURNEY);

  const refreshPortfolio = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio');
      if (!res.ok) return;
      const data = (await res.json()) as {
        projects?: ProjectItem[];
        gallery?: GalleryItem[];
        blogPosts?: BlogPost[];
        academics?: AcademicMilestone[];
      };
      if (Array.isArray(data.projects)) setProjects(data.projects);
      if (Array.isArray(data.gallery)) setGallery(data.gallery);
      if (Array.isArray(data.blogPosts)) setBlogPosts(data.blogPosts);
      if (Array.isArray(data.academics)) setAcademics(data.academics);
    } catch {
      // Keep default seeded state if backend is unreachable
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const navigate = useCallback(
    (nextRoute: AppRoute) => {
      const nextPath = routeToPath(nextRoute);
      const currentPath = routeToPath(route);
      if (nextPath === currentPath) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        window.history.pushState({}, '', nextPath);
        setRoute(nextRoute);
        window.scrollTo(0, 0);
        return;
      }

      setIsTransitioning(true);
      window.setTimeout(() => {
        window.history.pushState({}, '', nextPath);
        setRoute(nextRoute);
        window.scrollTo(0, 0);
      }, 280);

      window.setTimeout(() => {
        setIsTransitioning(false);
      }, 620);
    },
    [route],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-body selection:bg-[#FF5A36] selection:text-[#111111]">
        {!loaderDone && <PageLoader onComplete={handleLoaderComplete} />}
        <CustomCursor />
        <PageTransition isTransitioning={isTransitioning} />

        <Navbar currentRoute={route} onNavigate={navigate} />

        <main id="main-content">
          {route.page === 'home' && <HomePage onNavigate={navigate} projects={projects} />}
          {route.page === 'about' && <AboutPage onNavigate={navigate} academics={academics} />}
          {route.page === 'projects' && (
            <ProjectsPage onNavigate={navigate} projects={projects} />
          )}
          {route.page === 'project-detail' && (
            <ProjectDetailPage slug={route.slug} onNavigate={navigate} projects={projects} />
          )}
          {route.page === 'gallery' && <GalleryPage gallery={gallery} />}
          {route.page === 'blog' && <BlogPage onNavigate={navigate} blogPosts={blogPosts} />}
          {route.page === 'blog-post' && (
            <BlogPostPage slug={route.slug} onNavigate={navigate} blogPosts={blogPosts} />
          )}
          {route.page === 'contact' && <ContactPage />}
          {route.page === 'admin' && (
            <AdminPage onRefreshPortfolio={refreshPortfolio} onNavigate={navigate} />
          )}
        </main>

        <Footer
          onNavigate={navigate}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />
      </div>
    </MotionConfig>
  );
}
