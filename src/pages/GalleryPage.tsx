import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Columns3, LayoutGrid, Rows3, X } from 'lucide-react';
import type { GalleryItem, GalleryLayout } from '../types/portfolio';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { PortfolioVisual } from '../components/DesignArtwork';

interface GalleryPageProps {
  gallery?: GalleryItem[];
}

export function GalleryPage({ gallery = GALLERY_ITEMS }: GalleryPageProps) {
  const [layout, setLayout] = useState<GalleryLayout>('masonry');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartX = useRef(0);
  const scrollStart = useRef(0);
  const touchStartX = useRef<number | null>(null);
  const items = gallery;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null || items.length === 0) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const handleHorizontalMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = horizontalRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    dragStartX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
  };

  const handleHorizontalMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !horizontalRef.current) return;
    e.preventDefault();
    const x = e.pageX - horizontalRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.4;
    horizontalRef.current.scrollLeft = scrollStart.current - walk;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
  };

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && items[lightboxIndex] ? items[lightboxIndex] : null;

  const masonryCol1 = items.filter((_, idx) => idx % 3 === 0);
  const masonryCol2 = items.filter((_, idx) => idx % 3 === 1);
  const masonryCol3 = items.filter((_, idx) => idx % 3 === 2);

  const renderTile = (item: GalleryItem, idx: number, heightClass: string) => (
    <motion.button
      key={item.id}
      type="button"
      onClick={() => setLightboxIndex(idx)}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="view"
      className="group relative block w-full overflow-hidden rounded-[20px] bg-[var(--surface)] text-left cursor-pointer"
    >
      <div className={`w-full overflow-hidden ${heightClass}`}>
        <PortfolioVisual
          image={item.image}
          variant={item.artworkVariant}
          alt={item.title}
          accentColor={item.accentColor}
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-mono-code text-xs text-[#F2F0EC]">
          {item.title} · {item.year}
        </span>
      </div>
    </motion.button>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 pb-20 md:px-10 md:pt-40">
      <header className="flex flex-col gap-6 border-b border-[var(--border)] pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            Visual Playground
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            Gallery
          </h1>
        </div>

        {/* Layout Mode Toggle */}
        <div
          role="group"
          aria-label="Gallery layout options"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          {(
            [
              { id: 'grid', label: 'Grid', Icon: LayoutGrid },
              { id: 'masonry', label: 'Masonry', Icon: Columns3 },
              { id: 'horizontal', label: 'Horizontal', Icon: Rows3 },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = layout === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setLayout(id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#111111] text-[#F7F5F2] dark:bg-[#F2F0EC] dark:text-[#111111]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Grid View */}
      {layout === 'grid' && (
        <div data-testid="gallery-grid" className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => renderTile(item, idx, 'aspect-[4/3]'))}
        </div>
      )}

      {/* Masonry View */}
      {layout === 'masonry' && (
        <div data-testid="gallery-masonry" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-6">
            {masonryCol1.map((item) => {
              const idx = items.findIndex((g) => g.id === item.id);
              const h = item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-[16/11]' : 'aspect-square';
              return renderTile(item, idx, h);
            })}
          </div>
          <div className="space-y-6 md:pt-12">
            {masonryCol2.map((item) => {
              const idx = items.findIndex((g) => g.id === item.id);
              const h = item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-[16/11]' : 'aspect-square';
              return renderTile(item, idx, h);
            })}
          </div>
          <div className="space-y-6 md:pt-4">
            {masonryCol3.map((item) => {
              const idx = items.findIndex((g) => g.id === item.id);
              const h = item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-[16/11]' : 'aspect-square';
              return renderTile(item, idx, h);
            })}
          </div>
        </div>
      )}

      {/* Horizontal Drag View */}
      {layout === 'horizontal' && (
        <div data-testid="gallery-horizontal" className="mt-12">
          <p className="mb-4 font-mono-code text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            Drag or scroll sideways to explore · Click any print to inspect
          </p>
          <div
            ref={horizontalRef}
            data-cursor="drag"
            onMouseDown={handleHorizontalMouseDown}
            onMouseMove={handleHorizontalMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            className="flex gap-6 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing select-none"
          >
            {items.map((item, idx) => (
              <div key={item.id} className="w-[78vw] sm:w-[420px] shrink-0">
                {renderTile(item, idx, 'aspect-[4/5]')}
                <div className="mt-3 flex items-baseline justify-between font-mono-code text-xs text-[var(--muted)]">
                  <span>{item.title}</span>
                  <span>{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || items.length === 0) return;
              const diff = e.changedTouches[0].clientX - touchStartX.current;
              if (diff > 50) {
                setLightboxIndex((lightboxIndex - 1 + items.length) % items.length);
              } else if (diff < -50) {
                setLightboxIndex((lightboxIndex + 1) % items.length);
              }
              touchStartX.current = null;
            }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0E0E10]/95 p-5 text-[#F2F0EC] backdrop-blur-md md:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.16em] text-[#9A9A9A]">
                {String(lightboxIndex + 1).padStart(2, '0')} / {items.length} · {activeItem.medium}
              </span>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-auto flex items-center justify-center gap-4 md:gap-8">
              <button
                type="button"
                aria-label="Previous artwork"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                }
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-[68vh] w-full max-w-3xl overflow-hidden rounded-[20px] bg-[#1A1A1D]"
              >
                <PortfolioVisual
                  image={activeItem.image}
                  variant={activeItem.artworkVariant}
                  alt={activeItem.title}
                  accentColor={activeItem.accentColor}
                  className="aspect-[4/3] w-full"
                />
              </motion.div>

              <button
                type="button"
                aria-label="Next artwork"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-t border-white/15 pt-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">{activeItem.title}</h2>
                <p className="mt-1 text-sm text-[#A1A09B]">{activeItem.description}</p>
              </div>
              <span className="font-mono-code text-xs text-[#FF5A36]">{activeItem.year}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
