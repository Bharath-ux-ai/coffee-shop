import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAFE_GALLERY } from '../data/coffeeData';
import { getLenis } from '../utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

export function CafeExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.gal-header', {
        y: 32,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.gal-frame').forEach((frame, index) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            delay: index * 0.08,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      if (lightboxIdx !== null) lenis.stop();
      else lenis.start();
    }
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % CAFE_GALLERY.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + CAFE_GALLERY.length) % CAFE_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      getLenis()?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  const activeItem = lightboxIdx !== null ? CAFE_GALLERY[lightboxIdx] : null;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#17110E] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="flex flex-col justify-between gap-6 pb-14 md:flex-row md:items-end">
          <div>
            <p className="gal-header font-serif text-lg text-[#B77A4C] italic">Café Experience</p>
            <h2 className="gal-header mt-3 font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.95] font-light text-[#E9DFD0]">
              Warm light. <span className="italic text-[#E9DFD0]/85">Quiet hands.</span>
            </h2>
          </div>

          <p className="gal-header max-w-sm text-sm leading-relaxed text-[#E9DFD0]/58">
            Honed travertine, smoked oak, and warm copper pendants — select any frame to inspect.
          </p>
        </div>

        {/* Unobstructed Editorial Photo Essay */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
          {CAFE_GALLERY.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-4'
                    : idx === 3
                      ? 'md:col-span-4'
                      : 'md:col-span-4';
            const aspect = idx === 0 ? 'aspect-[16/10]' : idx === 1 ? 'aspect-[4/3]' : 'aspect-[4/3]';

            return (
              <figure key={item.id} className={`${colSpan} group`}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setLightboxIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(idx);
                    }
                  }}
                  className={`gal-frame relative w-full cursor-pointer overflow-hidden bg-[#291B16] focus:outline-none ${aspect}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="font-serif text-xl font-light text-[#E9DFD0]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#E9DFD0]/50">{item.caption}</span>
                  </div>
                  <span className="shrink-0 text-[11px] text-[#B77A4C]">{item.category}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Clean Full-Frame Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17110E]/92 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#17110E]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close image viewer"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-[#17110E]/80 text-[#E9DFD0] transition-colors hover:text-[#B77A4C]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#291B16]">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E9DFD0]/10 pt-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs text-[#B77A4C]">{activeItem.category}</span>
                  <h4 className="mt-1 font-serif text-2xl font-light text-[#E9DFD0]">
                    {activeItem.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#E9DFD0]/60">{activeItem.caption}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + CAFE_GALLERY.length) % CAFE_GALLERY.length)
                    }
                    className="flex h-9 w-9 items-center justify-center border border-[#E9DFD0]/20 text-[#E9DFD0] transition-colors hover:border-[#B77A4C] hover:text-[#B77A4C]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % CAFE_GALLERY.length)}
                    className="flex h-9 w-9 items-center justify-center border border-[#E9DFD0]/20 text-[#E9DFD0] transition-colors hover:border-[#B77A4C] hover:text-[#B77A4C]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
