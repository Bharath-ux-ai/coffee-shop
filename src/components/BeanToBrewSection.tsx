import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { BEAN_TO_BREW_STAGES, type BeanToBrewStage } from '../data/coffeeData';
import { getLenis } from '../utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

function StageVideo({
  stage,
  isMobile,
  isSectionInView,
}: {
  stage: BeanToBrewStage;
  isMobile: boolean;
  isSectionInView: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const src = isMobile && stage.mobileVideo ? stage.mobileVideo : stage.video;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !isSectionInView) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [isSectionInView, src]);

  return (
    <motion.div
      key={src}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-full w-full"
    >
      <video
        ref={videoRef}
        key={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={stage.image}
        aria-label={stage.alt}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_94%_92%,rgba(23,17,14,0.88)_0%,transparent_20%)]"
      />
    </motion.div>
  );
}

export function BeanToBrewSection() {
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(false);

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktop(window.innerWidth >= 1024 && !reduced);
      setIsMobile(window.innerWidth < 768);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isDesktop) {
      triggerRef.current?.kill();
      triggerRef.current = null;
      return;
    }

    const totalStages = BEAN_TO_BREW_STAGES.length;

    const ctx = gsap.context(() => {
      triggerRef.current = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: `+=${(totalStages - 1) * 100}%`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            totalStages - 1,
            Math.max(0, Math.floor(self.progress * totalStages * 0.999))
          );
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });
    }, container);

    return () => {
      ctx.revert();
      triggerRef.current = null;
    };
  }, [isDesktop]);

  const jumpToStage = (index: number) => {
    setActiveIndex(index);
    const st = triggerRef.current;
    if (st && isDesktop) {
      const fraction = index / Math.max(1, BEAN_TO_BREW_STAGES.length - 1);
      const targetScroll = st.start + (st.end - st.start) * Math.min(0.98, fraction + 0.02);
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(targetScroll, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  const activeStage = BEAN_TO_BREW_STAGES[activeIndex];

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#291B16] text-[#E9DFD0]"
    >
      {isDesktop ? (
        <div className="mx-auto flex h-screen max-w-[1440px] flex-col justify-between px-14 py-24">
          <div className="flex items-baseline justify-between border-b border-[#E9DFD0]/12 pb-5">
            <span className="font-serif text-lg text-[#B77A4C] italic">From Origin to Cup</span>

            <div className="flex items-center gap-8">
              {BEAN_TO_BREW_STAGES.map((stage, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={stage.slug}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`text-xs transition-colors ${
                      active ? 'text-[#E9DFD0]' : 'text-[#E9DFD0]/40 hover:text-[#E9DFD0]/75'
                    }`}
                  >
                    <span className="mr-1.5 text-[#B77A4C]">{stage.number}</span>
                    {stage.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-14">
            <div className="col-span-5 pr-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.slug}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-xs tracking-[0.14em] text-[#B77A4C] uppercase">
                    {activeStage.number} · {activeStage.eyebrow}
                  </p>

                  <h2 className="mt-4 font-serif text-[clamp(3.6rem,6vw,5.8rem)] leading-[0.9] font-light text-[#E9DFD0]">
                    {activeStage.title}
                  </h2>

                  <p className="mt-6 max-w-md text-base leading-[1.8] text-[#E9DFD0]/82">
                    {activeStage.description}
                  </p>

                  <p className="mt-6 border-t border-[#E9DFD0]/12 pt-5 text-xs text-[#E9DFD0]/55">
                    {activeStage.metricLabel}:{' '}
                    <span className="text-[#E9DFD0]/90">{activeStage.metricValue}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#17110E]">
                <AnimatePresence mode="wait">
                  {activeStage.video ? (
                    <StageVideo
                      key={activeStage.slug}
                      stage={activeStage}
                      isMobile={isMobile}
                      isSectionInView={isSectionInView}
                    />
                  ) : (
                    <motion.img
                      key={activeStage.image}
                      src={activeStage.image}
                      alt={activeStage.alt}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#E9DFD0]/45">
            <span>{activeStage.detail}</span>
            <span>Stage {activeStage.number} of 04</span>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-14">
          <div className="mb-12">
            <p className="font-serif text-lg text-[#B77A4C] italic">From Origin to Cup</p>
            <h2 className="mt-3 font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.95] font-light">
              Four stages of discipline.
            </h2>
          </div>

          <div className="space-y-16">
            {BEAN_TO_BREW_STAGES.map((stage) => (
              <article
                key={stage.slug}
                className="grid grid-cols-1 gap-6 border-t border-[#E9DFD0]/12 pt-8 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-6">
                  <p className="text-xs text-[#B77A4C]">
                    {stage.number} · {stage.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-4xl font-light text-[#E9DFD0]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#E9DFD0]/78">
                    {stage.description}
                  </p>
                  <p className="mt-3 text-xs text-[#E9DFD0]/50">
                    {stage.metricLabel}: {stage.metricValue}
                  </p>
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-[#17110E] md:col-span-6">
                  {stage.video ? (
                    <StageVideo
                      stage={stage}
                      isMobile={isMobile}
                      isSectionInView={isSectionInView}
                    />
                  ) : (
                    <img
                      src={stage.image}
                      alt={stage.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
