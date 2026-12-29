import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GANG_PHOTOS } from '../data/photos';
import { useReducedMotion } from '../hooks/useReducedMotion';

const CARD_TILTS = [-1.4, 1.1, -0.9, 1.3, -1.0];

/**
 * Dedicated photo gallery section: "Our Gang in Frames".
 * Displays all actual gang photographs completely separate from member profiles,
 * preserving original faces and portrait aspect ratios with zero auto-switching.
 */
export default function GangGallery() {
  const [failedIds, setFailedIds] = useState(() => new Set());
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const reducedMotion = useReducedMotion();

  const photos = GANG_PHOTOS.filter((photo) => !failedIds.has(photo.id));
  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  const markFailed = (id) => {
    setFailedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        setLightboxIndex((prev) => (prev + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, photos.length]);

  if (photos.length === 0) return null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Section Header */}
      <div className="text-center">
        <p
          className="text-xs font-medium tracking-[0.26em] text-[#E7C98B]/85 uppercase"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          Captured Together · 2027
        </p>
        <h2
          id="gallery-heading"
          className="text-gold-gradient mt-2 text-3xl font-semibold tracking-tight sm:text-5xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Our Gang in Frames
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#FFF7E8]/70 sm:text-base">
          Six friends, real moments, and frames worth keeping forever. Click any frame to view it up close.
        </p>
      </div>

      {/* Balanced Centered Polaroid Card Layout (adapts cleanly to any photo count) */}
      <div className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-8">
        {photos.map((photo, index) => {
          const tilt = reducedMotion ? 0 : CARD_TILTS[index % CARD_TILTS.length];
          return (
            <motion.figure
              key={photo.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, rotate: tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: tilt }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: reducedMotion ? 0 : Math.min(index * 0.08, 0.35),
                duration: reducedMotion ? 0.2 : 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -8, rotate: 0, scale: 1.02, transition: { duration: 0.28 } }
              }
              className="group relative w-full max-w-[19rem] sm:w-[calc(50%-1rem)] sm:max-w-[20.5rem] lg:w-[calc(33.333%-1.4rem)]"
            >
              {/* Soft warm gold aura on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 -z-10 rounded-[1.8rem] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-45"
                style={{
                  background:
                    'radial-gradient(circle, rgba(231,201,139,0.5), rgba(141,131,199,0.18), transparent 72%)',
                }}
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View photo ${index + 1}: ${photo.caption}`}
                className="midnight-glass block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#E7C98B]/30 p-3 pb-4 text-left shadow-[0_22px_55px_rgba(0,0,0,0.58)] transition-colors duration-300 hover:border-[#E7C98B]/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C98B]"
              >
                {/* Portrait 3:4 matte inner frame — preserves original faces & full image */}
                <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-xl bg-[#070912]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    onError={() => markFailed(photo.id)}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#E7C98B]/40 bg-[#090D1C]/80 text-[#E7C98B] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <figcaption className="mt-3.5 flex flex-col items-center text-center">
                  <span
                    className="text-[10px] font-medium tracking-[0.22em] text-[#E7C98B]/80 uppercase"
                    style={{ fontFamily: 'var(--font-label)' }}
                  >
                    Frame 0{index + 1}
                  </span>
                  <span
                    className="mt-1 text-sm font-medium italic text-[#FFF7E8]/90 sm:text-base"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {photo.caption}
                  </span>
                </figcaption>
              </button>
            </motion.figure>
          );
        })}
      </div>

      {/* User-Controlled Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.22 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060812]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo preview"
              className="fixed top-4 right-4 z-[85] flex h-11 w-11 items-center justify-center rounded-full border border-[#E7C98B]/40 bg-[#090D1C]/90 text-[#FFF7E8] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#E7C98B]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
                  }}
                  aria-label="Previous photo"
                  className="fixed top-1/2 left-3 z-[85] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7C98B]/35 bg-[#090D1C]/85 text-[#FFF7E8] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#E7C98B] sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) => (prev + 1) % photos.length);
                  }}
                  aria-label="Next photo"
                  className="fixed top-1/2 right-3 z-[85] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7C98B]/35 bg-[#090D1C]/85 text-[#FFF7E8] transition-colors hover:border-[#E7C98B] hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#E7C98B] sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.div
              key={activePhoto.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-4xl flex-col items-center rounded-3xl border border-[#E7C98B]/35 bg-[#090D1C]/95 p-3 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-5"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto max-w-full rounded-2xl object-contain"
              />
              <div className="mt-3 flex flex-col items-center text-center">
                <span
                  className="text-[11px] font-medium tracking-[0.22em] text-[#E7C98B]/80 uppercase"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  Frame 0{lightboxIndex + 1} / 0{photos.length}
                </span>
                <p
                  className="mt-1 text-base italic text-[#FFF7E8]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activePhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
