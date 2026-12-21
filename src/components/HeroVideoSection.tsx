import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { HERO_MEDIA } from '../data/coffeeData';
import { MagneticButton } from './MagneticButton';
import { scrollToTarget } from '../utils/smoothScroll';

const HeroAtmosphereCanvas = lazy(() =>
  import('./HeroAtmosphereCanvas').then((m) => ({ default: m.HeroAtmosphereCanvas }))
);

const TOTAL_FRAMES = 192;
const FRAME_WIDTH = 960;
const FRAME_HEIGHT = 540;
const COARSE_STRIDE = 8;

const getFrameUrl = (index: number) =>
  `/hero-frames/frame_${String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(3, '0')}.webp`;

export function HeroVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLSpanElement>(null);

  const blobsRef = useRef<(Blob | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const bitmapsRef = useRef<(ImageBitmap | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const decodingSetRef = useRef<Set<number>>(new Set());

  const currentFrameRef = useRef(0);
  const lastRenderedIdxRef = useRef(-1);
  const metricsRef = useRef({ top: 0, scrollable: 1 });

  const [isMobile, setIsMobile] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [framesReady, setFramesReady] = useState(false);
  const [isLoopPreview, setIsLoopPreview] = useState(false);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setIsMobile(mqMobile.matches);
      setPrefersReduced(mqReduced.matches);
    };
    sync();
    mqMobile.addEventListener('change', sync);
    mqReduced.addEventListener('change', sync);
    return () => {
      mqMobile.removeEventListener('change', sync);
      mqReduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const updateMetrics = () => {
      const rect = el.getBoundingClientRect();
      metricsRef.current = {
        top: rect.top + window.scrollY,
        scrollable: Math.max(1, el.offsetHeight - window.innerHeight),
      };
    };
    updateMetrics();
    window.addEventListener('resize', updateMetrics, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(el);

    return () => {
      window.removeEventListener('resize', updateMetrics);
      observer.disconnect();
    };
  }, []);

  const ensureDecoded = useCallback((idx: number) => {
    if (idx < 0 || idx >= TOTAL_FRAMES) return;
    if (bitmapsRef.current[idx] || decodingSetRef.current.has(idx)) return;
    const blob = blobsRef.current[idx];
    if (!blob) return;

    decodingSetRef.current.add(idx);
    createImageBitmap(blob)
      .then((bmp) => {
        bitmapsRef.current[idx] = bmp;
      })
      .catch(() => {})
      .finally(() => {
        decodingSetRef.current.delete(idx);
      });
  }, []);

  const syncMobileBitmapWindow = useCallback(
    (centerIdx: number) => {
      if (!isMobile) return;
      const minKeep = Math.max(0, centerIdx - 12);
      const maxKeep = Math.min(TOTAL_FRAMES - 1, centerIdx + 18);

      for (let i = minKeep; i <= maxKeep; i++) {
        ensureDecoded(i);
      }

      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (i % COARSE_STRIDE === 0) continue;
        if (i < minKeep - 6 || i > maxKeep + 6) {
          const bmp = bitmapsRef.current[i];
          if (bmp) {
            bmp.close();
            bitmapsRef.current[i] = null;
          }
        }
      }
    },
    [ensureDecoded, isMobile]
  );

  const findNearestBitmap = useCallback((idx: number): ImageBitmap | null => {
    const exact = bitmapsRef.current[idx];
    if (exact) return exact;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const down = idx - offset;
      if (down >= 0 && bitmapsRef.current[down]) return bitmapsRef.current[down];
      const up = idx + offset;
      if (up < TOTAL_FRAMES && bitmapsRef.current[up]) return bitmapsRef.current[up];
    }
    return null;
  }, []);

  const drawFrame = useCallback(
    (idx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const bmp = findNearestBitmap(idx);
      if (!bmp) return;

      ctx.drawImage(bmp, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      lastRenderedIdxRef.current = idx;
    },
    [findNearestBitmap]
  );

  useEffect(() => {
    let cancelled = false;
    const decodeAll = !window.matchMedia('(max-width: 767px)').matches;

    const fetchFrame = async (idx: number, keepDecoded: boolean) => {
      if (blobsRef.current[idx]) {
        if (keepDecoded) ensureDecoded(idx);
        return;
      }
      try {
        const res = await fetch(getFrameUrl(idx));
        if (!res.ok || cancelled) return;
        const blob = await res.blob();
        if (cancelled) return;
        blobsRef.current[idx] = blob;

        if (keepDecoded || idx === 0) {
          const bmp = await createImageBitmap(blob);
          if (cancelled) {
            bmp.close();
            return;
          }
          bitmapsRef.current[idx] = bmp;
          if (idx === 0) {
            setFramesReady(true);
            drawFrame(0);
          }
        }
      } catch {
        // Ignore transient failure cleanly
      }
    };

    (async () => {
      await fetchFrame(0, true);
      await Promise.all(
        Array.from({ length: 20 }, (_, i) => i + 1).map((idx) => fetchFrame(idx, true))
      );

      const coarseIndices: number[] = [];
      for (let i = COARSE_STRIDE; i < TOTAL_FRAMES; i += COARSE_STRIDE) {
        if (i > 20) coarseIndices.push(i);
      }
      await Promise.all(coarseIndices.map((idx) => fetchFrame(idx, true)));

      const rest: number[] = [];
      for (let i = 21; i < TOTAL_FRAMES; i++) {
        if (i % COARSE_STRIDE !== 0) rest.push(i);
      }
      for (let i = 0; i < rest.length; i += 10) {
        if (cancelled) break;
        await Promise.all(rest.slice(i, i + 10).map((idx) => fetchFrame(idx, decodeAll)));
      }
    })();

    return () => {
      cancelled = true;
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        bitmapsRef.current[i]?.close();
        bitmapsRef.current[i] = null;
      }
    };
  }, [drawFrame, ensureDecoded]);

  useEffect(() => {
    if (isLoopPreview || !framesReady || !isHeroInView) return;
    let rafId = 0;
    let prevTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const { top, scrollable } = metricsRef.current;
      const progress = Math.min(1, Math.max(0, (window.scrollY - top) / scrollable));
      const targetFrame = progress * (TOTAL_FRAMES - 1);

      if (prefersReduced) {
        currentFrameRef.current = targetFrame;
      } else {
        const damping = 1 - Math.exp(-15 * dt);
        currentFrameRef.current += (targetFrame - currentFrameRef.current) * damping;
        if (Math.abs(targetFrame - currentFrameRef.current) < 0.02) {
          currentFrameRef.current = targetFrame;
        }
      }

      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrameRef.current)));
      syncMobileBitmapWindow(idx);

      if (idx !== lastRenderedIdxRef.current) {
        drawFrame(idx);
      }

      if (scrollCueRef.current) {
        const label = progress < 0.85 ? 'Scroll' : 'Continue';
        if (scrollCueRef.current.textContent !== label) {
          scrollCueRef.current.textContent = label;
        }
      }

      if (heroTextRef.current) {
        const fadeOut = progress > 0.48 ? Math.max(0.15, 1 - (progress - 0.48) * 1.65) : 1;
        const shiftY = progress * -36;
        heroTextRef.current.style.opacity = String(fadeOut);
        heroTextRef.current.style.transform = `translate3d(0, ${shiftY}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isLoopPreview, framesReady, isHeroInView, prefersReduced, drawFrame, syncMobileBitmapWindow]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHeroInView && (isLoopPreview || !framesReady)) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isHeroInView, isLoopPreview, framesReady, isMobile]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 115,
        opacity: 0,
        duration: 1.25,
        ease: 'power4.out',
        stagger: 0.12,
        delay: 0.12,
      });

      gsap.from('.hero-fade-in', {
        y: 22,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 0.5,
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    scrollToTarget(selector);
  };

  const activeVideoSrc = isMobile ? HERO_MEDIA.mobileVideo : HERO_MEDIA.desktopVideo;
  const showCanvas = framesReady && !isLoopPreview;

  return (
    <section id="top" ref={sectionRef} className="relative h-[340vh] w-full bg-[#17110E]">
      <div className="sticky top-0 flex h-[100svh] w-full items-end overflow-hidden pt-28 pb-12 md:pb-16">
        {/* Background Media Stage: Real Video + Pre-Decoded GPU ImageBitmap Canvas */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <video
            ref={videoRef}
            key={activeVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_MEDIA.poster}
            aria-hidden="true"
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              showCanvas ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <source src={activeVideoSrc} type="video/mp4" />
          </video>

          <canvas
            ref={canvasRef}
            width={FRAME_WIDTH}
            height={FRAME_HEIGHT}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              showCanvas ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Natural Dark Studio Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#17110E] via-[#17110E]/35 to-[#17110E]/65"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#17110E]/82 via-[#17110E]/28 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_95%_95%,rgba(23,17,14,0.92)_0%,transparent_24%)]"
          />
        </div>

        {/* Subtle Three.js Atmospheric Depth (desktop only) */}
        {!isMobile && !prefersReduced && (
          <Suspense fallback={null}>
            <HeroAtmosphereCanvas active={isHeroInView} />
          </Suspense>
        )}

        {/* Quiet Editorial Foreground */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-8 px-6 md:px-14">
          <div ref={heroTextRef} className="max-w-4xl will-change-transform">
            <h1 className="font-serif text-[clamp(3.6rem,10.5vw,8.8rem)] leading-[0.87] font-light tracking-[-0.02em] text-[#E9DFD0]">
              <span className="reveal-line">
                <span className="hero-line-inner">NOIRÉ</span>
              </span>
              <span className="reveal-line">
                <span className="hero-line-inner text-[#E9DFD0]/95">COFFEE</span>
              </span>
            </h1>

            <p className="reveal-line mt-6 font-serif text-[clamp(1.2rem,2.3vw,1.9rem)] leading-[1.25] font-light tracking-[0.06em] text-[#E9DFD0]/90">
              <span className="hero-line-inner">
                MORE THAN COFFEE. <span className="text-[#B77A4C] italic">IT’S A RITUAL.</span>
              </span>
            </p>

            <p className="hero-fade-in mt-4 max-w-md text-sm leading-relaxed text-[#E9DFD0]/70">
              Discover the art of exceptional coffee, thoughtfully sourced and beautifully crafted.
            </p>

            <div className="hero-fade-in mt-8 flex flex-wrap items-center gap-7">
              <MagneticButton
                as="a"
                href="#menu"
                onClick={(e) => handleAnchor(e, '#menu')}
                className="group inline-flex items-center gap-3 bg-[#E9DFD0] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#17110E] uppercase transition-colors duration-300 hover:bg-[#B77A4C]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#story"
                onClick={(e) => handleAnchor(e, '#story')}
                className="border-b border-[#E9DFD0]/45 pb-1 text-xs tracking-[0.18em] text-[#E9DFD0]/90 uppercase transition-colors duration-300 hover:border-[#B77A4C] hover:text-[#B77A4C]"
              >
                Our Story
              </MagneticButton>
            </div>
          </div>

          {/* Discreet Bottom-Right Controls */}
          <div className="hero-fade-in hidden flex-col items-end gap-5 md:flex">
            <button
              type="button"
              onClick={() => setIsLoopPreview((v) => !v)}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#E9DFD0]/55 transition-colors hover:text-[#E9DFD0]"
            >
              {isLoopPreview ? (
                <>
                  <Pause className="h-3 w-3 text-[#B77A4C]" />
                  <span>Scroll mode</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-[#B77A4C]" />
                  <span>Play loop</span>
                </>
              )}
            </button>

            <a
              href="#story"
              onClick={(e) => handleAnchor(e, '#story')}
              aria-label="Scroll to Brand Story"
              className="flex flex-col items-center gap-3 text-[10px] tracking-[0.24em] text-[#E9DFD0]/55 uppercase transition-colors hover:text-[#E9DFD0]"
            >
              <span ref={scrollCueRef} className="[writing-mode:vertical-rl]">
                Scroll
              </span>
              <span className="relative h-12 w-px overflow-hidden bg-[#E9DFD0]/20">
                <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollPulse_2.2s_ease-in-out_infinite] bg-[#B77A4C]" />
              </span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0% { transform: translateY(-100%); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translateY(200%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
