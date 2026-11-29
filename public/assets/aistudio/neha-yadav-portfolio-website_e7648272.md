# Neha Yadav — Graphic Designer Portfolio Website

> A minimalist, clean, motion-rich portfolio that lets the work speak.

**Designer:** Neha Yadav
**Email:** [sendthemtoneha@gmail.com](mailto:sendthemtoneha@gmail.com)
**Phone:** [+91 90532 79706](tel:+919053279706)

---

## 1. Design Vision

| Principle | Description |
|---|---|
| **Minimal** | Generous white space, one idea per screen, no visual clutter |
| **Clean** | Strict grid, consistent spacing, limited palette |
| **Animated** | Motion with purpose: scroll reveals, horizontal sections, hover micro-interactions |
| **Modern** | Oversized typography, soft neutrals, one confident accent color |
| **Fast** | Lightweight assets, lazy-loaded images, 60fps animations |

**Mood keywords:** calm, editorial, confident, playful-but-refined.

---

## 2. Color Palette

| Role | Name | Hex |
|---|---|---|
| Background | Warm Off-White | `#F7F5F2` |
| Surface / Cards | Soft Cream | `#EFEBE6` |
| Primary Text | Ink Black | `#111111` |
| Secondary Text | Stone Gray | `#6B6B6B` |
| Accent | Electric Coral | `#FF5A36` |
| Accent Alt | Lavender Mist | `#B9A8FF` |
| Dark Mode BG | Midnight | `#0E0E10` |
| Dark Mode Text | Pearl | `#F2F0EC` |

**Usage rule:** 90% neutrals, 10% accent. Coral is reserved for buttons, links, hover states, and cursor highlights. Lavender is used for subtle gradients and tags.

**Optional gradient (hero blob):** `linear-gradient(135deg, #FF5A36 0%, #B9A8FF 100%)`

---

## 3. Typography

| Use | Font | Weight | Notes |
|---|---|---|---|
| Headings / Display | **Space Grotesk** or **Clash Display** | 500–700 | Oversized, tight letter-spacing (-0.03em) |
| Body | **Inter** | 400–500 | 16–18px, line-height 1.6 |
| Accent / Labels | **DM Mono** or **JetBrains Mono** | 400 | Uppercase, small, wide tracking for tags and numbers |
| Editorial italic (optional) | **Instrument Serif** | 400 italic | Used sparingly for emphasis words |

**Type scale (desktop):** Hero `clamp(56px, 9vw, 160px)` · H2 `clamp(36px, 5vw, 80px)` · H3 `28px` · Body `17px` · Label `12px`.

---

## 4. Layout & Grid

- 12-column grid, max width 1440px, 40px side padding (20px on mobile)
- 8px spacing system (8, 16, 24, 40, 64, 96, 160)
- Rounded corners: 16–24px on cards, fully rounded on buttons
- Thin 1px dividers in `#111` at 10% opacity
- Fixed minimal navbar with logo left, links right, mix-blend-mode: difference

---

## 5. Global Elements

### Navigation
- Left: **Neha Yadav** wordmark (or "NY" monogram)
- Right: Home · About · Projects · Gallery · Blog · Contact
- Hover: link text slides up and is replaced by a coral duplicate
- Mobile: full-screen overlay menu with staggered link reveal
- Hides on scroll down, reappears on scroll up

### Custom Cursor
- Small 12px dot with a 40px trailing ring
- Ring expands and shows "View" on project cards, "Drag" on horizontal sliders
- Disabled on touch devices

### Page Loader
- Black screen, counter 0 → 100 in mono font
- Name letters slide up, then the screen wipes upward to reveal the Home page

### Page Transitions
- Smooth curtain wipe (coral → black) between pages, 600ms

### Footer
- Giant "Let's work together." text with marquee scroll
- Email, phone, social links
- Back-to-top circular button with arrow animation

---

## 6. Pages

---

### 6.1 Home

**Hero Section**
- Huge headline: **"Designing ideas that people remember."**
- Sub-line: *Graphic Designer · Brand Identity · Visual Storytelling*
- Floating abstract shapes (circles, squiggles, stars) drifting slowly with parallax
- Subtle gradient blob follows the cursor
- CTA buttons: **View Projects →** and **Say Hello**
- Scroll indicator: small animated line with "Scroll"

**Animation:** Headline words reveal line by line (mask slide-up, 80ms stagger).

**Intro Strip**
- One short statement, large type, words highlight to full opacity as the user scrolls (scroll-linked text fill)

> "I'm Neha, a graphic designer crafting clean, bold and meaningful visuals for brands that want to stand out."

**Marquee Band**
- Infinite horizontal text scroll: `BRANDING — POSTERS — SOCIAL MEDIA — PACKAGING — UI — ILLUSTRATION —`
- Scroll direction reverses based on page scroll direction

**Featured Projects (Horizontal Scroll Section)**
- Section pins to the screen; vertical scroll moves project cards horizontally
- Each card: large image, project number (01, 02…), title, category tag
- Image scales slightly and reveals on hover with a clip-path animation
- Ends with a "View all projects" circular button

**Services**
- 4 minimal rows: Brand Identity · Social Media Design · Print & Packaging · Illustration
- Hover on a row: row expands, preview image follows the cursor, arrow rotates 45°

**Selected Numbers (Counters)**
- 50+ Projects · 30+ Happy Clients · 5+ Years · ∞ Cups of Coffee
- Count-up animation on scroll into view

**Testimonials**
- Fade/slide carousel, large quote text, client name in mono font

**CTA Section**
- "Have an idea? Let's make it real." with magnetic button that pulls toward the cursor

---

### 6.2 About

**Intro**
- Split layout: portrait image on left (grayscale → color on hover, subtle parallax), text on right
- Heading: **"Hi, I'm Neha."**
- Bio (editable):
  > I'm a graphic designer who believes good design is simple, honest and memorable. I help brands find their voice through thoughtful typography, color and layout.

**Philosophy**
- Three large text blocks that fade/slide in on scroll:
  1. **Simple** — Less noise, more meaning.
  2. **Bold** — Confident ideas that get noticed.
  3. **Human** — Design that connects with people.

**Skills (Animated)**
- Pill tags that float in with stagger: Branding, Typography, Layout, Illustration, Packaging, Social Media, Motion Basics
- Tools with animated progress lines: Photoshop, Illustrator, Figma, InDesign, After Effects, Canva

**Experience Timeline**
- Vertical line draws itself as the user scrolls
- Each milestone fades in from the side (year · role · company · short description)

**Fun Facts / Personal Touch**
- Small cards that tilt in 3D on hover

**CTA**
- "Download Resume" button with a download icon animation

---

### 6.3 Projects

**Header**
- Large title: **"Selected Work"** with count badge `(12)`

**Filter Bar**
- All · Branding · Social Media · Packaging · Poster · UI
- Active filter has a sliding coral underline; grid items animate with a smooth shuffle (FLIP animation)

**Project Grid**
- Asymmetric masonry-style grid (alternating large and small cards)
- Hover: image zooms 1.05, overlay slides up with title and category, custom cursor shows "View"
- Cards fade/rise in on scroll with stagger

**Project Detail Page Template**
1. Full-width hero image with parallax
2. Meta row: Client · Year · Role · Tools
3. Overview (challenge, idea, outcome)
4. Image sections: full-bleed, 2-column, and a horizontal scrolling strip
5. Color palette and typography showcase
6. Before / After slider (when relevant)
7. Next Project preview with large hover title

---

### 6.4 Gallery

**Concept:** A visual playground for posters, illustrations, experiments and daily creative work.

**Layout Options (toggle at top)**
- **Grid** — clean uniform tiles
- **Masonry** — varied heights
- **Horizontal** — drag-to-scroll infinite gallery

**Animations**
- Images fade and scale in as they enter the viewport
- Alternating columns scroll at different speeds (parallax columns)
- Click opens a lightbox with a zoom transition from the thumbnail
- Keyboard arrows and swipe supported in lightbox
- Lazy-loaded images with a soft blur-up placeholder

**Extra:** Hover shows a tiny caption (title · year) in mono font.

---

### 6.5 Blog

**Header**
- **"Thoughts & Notes"** — short intro about design, process and inspiration

**Featured Post**
- Large card with image, category, read time, title and excerpt

**Post List**
- Clean list: date · title · category · arrow
- Hover: row indents, title turns coral, a thumbnail follows the cursor

**Categories**
- Design Tips · Process · Inspiration · Tools · Career

**Blog Post Template**
- Reading progress bar at top (coral)
- Large title, author, date, read time
- Comfortable 680px reading column, large pull-quotes, full-width images
- Sticky share icons on the side
- "Related Posts" row at the bottom

**Sample Post Ideas**
1. 5 Rules for Clean Typography
2. How I Choose a Color Palette
3. From Sketch to Brand Identity
4. Minimalism Is Not Empty
5. Tools I Can't Design Without

---

### 6.6 Contact Us

**Layout:** Split screen.

**Left Side**
- Giant heading: **"Let's create something great."**
- Contact details:
  - **Email:** [sendthemtoneha@gmail.com](mailto:sendthemtoneha@gmail.com)
  - **Phone:** [+91 90532 79706](tel:+919053279706)
  - **Location:** India
- Social links: Instagram · Behance · LinkedIn · Dribbble
- Availability badge with a pulsing green dot: *Available for freelance*

**Right Side: Contact Form**
- Fields: Name · Email · Project Type (select chips) · Budget (range) · Message
- Floating labels, bottom-border inputs that glow coral on focus
- Submit button: magnetic hover, loading spinner, then success checkmark animation
- Inline validation with gentle shake on error

**Extra**
- "Copy email" button with a "Copied!" tooltip animation
- WhatsApp quick link: `https://wa.me/919053279706`

---

## 7. Animation System

### Scroll Animations
| Effect | Where |
|---|---|
| Fade + slide-up reveal | Text blocks, cards, images |
| Text mask reveal (line by line) | Headlines |
| Scroll-linked word fill | Home intro statement |
| Parallax layers | Hero shapes, project images, gallery columns |
| Pinned section | Featured projects (horizontal scroll) |
| Progress line draw | About timeline |
| Counter count-up | Stats |
| Scroll progress bar | Blog posts |

### Horizontal Animations
- Pinned horizontal project showcase on Home
- Infinite marquee bands (text and logos), speed reacts to scroll velocity
- Drag-to-scroll gallery with inertia
- Client logo ticker in the footer area

### Element and Micro Animations
- Magnetic buttons that follow the cursor within a radius
- Button hover: fill sweeps from bottom, arrow slides out and in
- Image hover: zoom, clip-path reveal, slight tilt
- Cards: 3D tilt on hover
- Links: underline draws left to right
- Cursor: morphs by context (dot, ring, "View", "Drag")
- Floating shapes: continuous slow rotation and drift
- Form inputs: floating labels, focus glow
- Loading: staggered letter reveal

### Motion Principles
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (smooth out-expo)
- **Duration:** micro 200–300ms · reveals 600–900ms · transitions 600ms
- **Stagger:** 60–100ms
- **Accessibility:** respect `prefers-reduced-motion` by disabling parallax, marquees and large transitions

---

## 8. Recommended Tech Stack

| Layer | Option |
|---|---|
| Framework | Next.js (React) or Astro |
| Styling | Tailwind CSS + CSS variables |
| Animation | **GSAP + ScrollTrigger** (pinned/horizontal scroll, text reveals), **Framer Motion** (UI transitions) |
| Smooth Scroll | **Lenis** |
| 3D Tilt (optional) | Vanilla-tilt.js |
| CMS (blog/projects) | Sanity, Contentful, or MDX files |
| Forms | Formspree, Resend, or EmailJS |
| Hosting | Vercel or Netlify |
| Analytics | Plausible or Google Analytics |

---

## 9. Responsive Behavior

| Breakpoint | Changes |
|---|---|
| ≥1280px | Full grid, custom cursor, horizontal pinned sections |
| 768–1279px | 8-column grid, simplified parallax |
| <768px | Single column, full-screen menu, horizontal sections become swipe carousels, cursor effects removed |

---

## 10. SEO & Performance Checklist

- [ ] Title: `Neha Yadav | Graphic Designer`
- [ ] Meta description (150–160 chars) per page
- [ ] Open Graph and Twitter card images
- [ ] Semantic HTML, alt text on all images
- [ ] WebP/AVIF images, lazy loading, responsive `srcset`
- [ ] Font subsetting with `font-display: swap`
- [ ] Lighthouse score 90+ on all categories
- [ ] JSON-LD `Person` schema:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Neha Yadav",
  "jobTitle": "Graphic Designer",
  "email": "sendthemtoneha@gmail.com",
  "telephone": "+91 90532 79706"
}
```

---

## 11. Sitemap

```
/
├── Home
├── About
├── Projects
│   └── /projects/[project-name]
├── Gallery
├── Blog
│   └── /blog/[post-title]
└── Contact
```

---

## 12. Starter CSS Variables

```css
:root {
  --bg: #F7F5F2;
  --surface: #EFEBE6;
  --text: #111111;
  --muted: #6B6B6B;
  --accent: #FF5A36;
  --accent-alt: #B9A8FF;
  --radius: 20px;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'DM Mono', monospace;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0E0E10;
    --surface: #1A1A1D;
    --text: #F2F0EC;
    --muted: #9A9A9A;
  }
}
```

---

## 13. Launch Checklist

- [ ] Final portrait and project images
- [ ] Write bio and 6–12 project case studies
- [ ] Prepare 3–5 testimonials
- [ ] Publish 2–3 starter blog posts
- [ ] Connect domain (e.g. `nehayadav.design`)
- [ ] Test on mobile, tablet, desktop and multiple browsers
- [ ] Test form delivery to sendthemtoneha@gmail.com

---

*Designed for Neha Yadav · sendthemtoneha@gmail.com · +91 90532 79706*
