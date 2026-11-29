import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampBeforeAfter,
  filterBlogPosts,
  filterProjects,
  formatPhoneDisplay,
  getNextProject,
  getRelatedPosts,
  isSafeMediaUrl,
  parseRoute,
  routeToPath,
  slugifyTitle,
  sortAcademicJourney,
  validateContactForm,
} from './portfolio.ts';
import { ACADEMIC_JOURNEY, BLOG_POSTS, PROJECTS } from '../data/portfolioData.ts';

test('filterProjects returns all 12 projects for All and narrows by category', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, 12);

  const packaging = filterProjects(PROJECTS, 'Packaging');
  assert.ok(packaging.length >= 2);
  assert.ok(packaging.every((p) => p.category === 'Packaging'));

  const branding = filterProjects(PROJECTS, 'Branding');
  assert.ok(branding.length >= 2);
  assert.ok(branding.every((p) => p.category === 'Branding'));
});

test('getNextProject wraps cleanly from last project back to first', () => {
  const first = PROJECTS[0];
  const last = PROJECTS[PROJECTS.length - 1];
  assert.equal(getNextProject(PROJECTS, last.slug)?.slug, first.slug);
  assert.equal(getNextProject(PROJECTS, first.slug)?.slug, PROJECTS[1].slug);
});

test('filterBlogPosts and getRelatedPosts prioritize category and exclude current post', () => {
  const all = filterBlogPosts(BLOG_POSTS, 'All');
  assert.equal(all.length, 5);

  const tips = filterBlogPosts(BLOG_POSTS, 'Design Tips');
  assert.ok(tips.length >= 1);
  assert.ok(tips.every((p) => p.category === 'Design Tips'));

  const related = getRelatedPosts(BLOG_POSTS, BLOG_POSTS[0].slug, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((p) => p.slug !== BLOG_POSTS[0].slug));
});

test('validateContactForm rejects invalid fields including phone and accepts valid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    countryCode: '+91',
    phone: '123',
    projectTypes: [],
    message: 'Too short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.projectTypes);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Aarav Mehta',
    email: 'aarav@studio.in',
    countryCode: '+91',
    phone: '90532 79706',
    projectTypes: ['Brand Identity'],
    message: 'Looking to refresh our packaging and identity system for a Q1 launch.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('parseRoute and routeToPath handle nested, admin, and trailing slash routes', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/admin'), { page: 'admin' });
  assert.deepEqual(parseRoute('/projects/aurora-botanica'), {
    page: 'project-detail',
    slug: 'aurora-botanica',
  });
  assert.deepEqual(parseRoute('/blog/5-rules-for-clean-typography'), {
    page: 'blog-post',
    slug: '5-rules-for-clean-typography',
  });
  assert.equal(
    routeToPath({ page: 'project-detail', slug: 'aurora-botanica' }),
    '/projects/aurora-botanica',
  );
  assert.equal(routeToPath({ page: 'admin' }), '/admin');
});

test('isSafeMediaUrl blocks dangerous schemes and permits safe paths and HTTPS URLs', () => {
  assert.equal(isSafeMediaUrl('/assets/aistudio/photo.png'), true);
  assert.equal(isSafeMediaUrl('https://res.cloudinary.com/demo/image/upload/sample.jpg'), true);
  assert.equal(isSafeMediaUrl('javascript:alert(1)'), false);
  assert.equal(isSafeMediaUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeMediaUrl('//evil.example.com/a.jpg'), false);
});

test('ACADEMIC_JOURNEY contains 10th, 12th, BCA, and MCA sorted chronologically', () => {
  const sorted = sortAcademicJourney(ACADEMIC_JOURNEY);
  assert.deepEqual(
    sorted.map((item) => item.stage),
    ['10th', '12th', 'BCA', 'MCA'],
  );
});

test('clampBeforeAfter, slugifyTitle, and formatPhoneDisplay behave deterministically', () => {
  assert.equal(clampBeforeAfter(0), 5);
  assert.equal(clampBeforeAfter(100), 95);
  assert.equal(clampBeforeAfter(48.4), 48);
  assert.equal(slugifyTitle('  Brand & Print 2026! '), 'brand-print-2026');
  assert.equal(formatPhoneDisplay('+91', '90532 79706'), '+91 90532 79706');
});
