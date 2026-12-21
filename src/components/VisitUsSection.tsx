import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { VISIT_INFO } from '../data/coffeeData';
import { MagneticButton } from './MagneticButton';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const LANDMARKS = [
  { id: 'bar', name: 'NOIRÉ Flagship Bar', detail: '42 Atelier Passage · Espresso Counter' },
  { id: 'transit', name: 'Canal St Station', detail: '3 min walk · Lines A / C / E' },
  { id: 'roastery', name: 'Roastery Courtyard', detail: 'Quiet garden tables · Until 20:00' },
] as const;

export function VisitUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { openReserve, showToast } = useCart();
  const [mapNoteVisible, setMapNoteVisible] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'address' | 'email' | null>(null);
  const [activeLandmark, setActiveLandmark] = useState<(typeof LANDMARKS)[number]>(LANDMARKS[0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.visit-reveal', {
        y: 32,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCopy = async (text: string, type: 'address' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback gracefully if clipboard API unavailable
    }
    setCopiedKey(type);
    showToast(type === 'address' ? 'Address copied' : 'Email copied');
    setTimeout(() => setCopiedKey((prev) => (prev === type ? null : prev)), 2000);
  };

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#291B16] py-28 md:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-6 md:px-14 lg:grid-cols-12 lg:items-center">
        {/* Left Details */}
        <div className="lg:col-span-6">
          <p className="visit-reveal font-serif text-lg text-[#B77A4C] italic">Visit Us</p>

          <h2 className="visit-reveal mt-3 font-serif text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.95] font-light text-[#E9DFD0]">
            {VISIT_INFO.headingTop}
            <br />
            <span className="italic text-[#E9DFD0]/85">{VISIT_INFO.headingAccent}</span>
          </h2>

          <dl className="visit-reveal mt-12 space-y-7 border-t border-[#E9DFD0]/15 pt-8">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <dt className="text-xs text-[#E9DFD0]/45 sm:col-span-4">Address</dt>
              <dd className="text-base leading-relaxed text-[#E9DFD0]/90 sm:col-span-8">
                {VISIT_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => handleCopy(VISIT_INFO.addressLines.join(', '), 'address')}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#B77A4C] transition-colors hover:text-[#E9DFD0]"
                >
                  {copiedKey === 'address' ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy address
                    </>
                  )}
                </button>
              </dd>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[#E9DFD0]/10 pt-6 sm:grid-cols-12">
              <dt className="text-xs text-[#E9DFD0]/45 sm:col-span-4">Hours</dt>
              <dd className="space-y-1.5 text-sm text-[#E9DFD0]/90 sm:col-span-8">
                {VISIT_INFO.hours.map((row) => (
                  <div key={row.days} className="flex max-w-xs items-baseline justify-between gap-4">
                    <span className="text-[#E9DFD0]/65">{row.days}</span>
                    <span className="font-serif text-lg text-[#E9DFD0]">{row.time}</span>
                  </div>
                ))}
              </dd>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-[#E9DFD0]/10 pt-6 sm:grid-cols-12">
              <dt className="text-xs text-[#E9DFD0]/45 sm:col-span-4">Concierge</dt>
              <dd className="space-y-1 text-sm text-[#E9DFD0]/85 sm:col-span-8">
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${VISIT_INFO.contact.email}`}
                    className="transition-colors hover:text-[#B77A4C]"
                  >
                    {VISIT_INFO.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(VISIT_INFO.contact.email, 'email')}
                    aria-label="Copy concierge email"
                    className="text-[#B77A4C] hover:text-[#E9DFD0]"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
                <a
                  href="tel:+10005550194"
                  className="block text-[#E9DFD0]/65 transition-colors hover:text-[#B77A4C]"
                >
                  {VISIT_INFO.contact.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="visit-reveal mt-10">
            <MagneticButton
              as="button"
              type="button"
              onClick={openReserve}
              className="bg-[#E9DFD0] px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
            >
              Reserve a Table
            </MagneticButton>
          </div>
        </div>

        {/* Clean Architectural Street Map Visual (No artificial glowing radar/ping) */}
        <div className="visit-reveal lg:col-span-6">
          <div className="relative flex min-h-[430px] flex-col justify-between overflow-hidden bg-[#17110E] p-7">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 420"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* City blocks & architectural avenues */}
              <path d="M 0 110 L 600 78" stroke="#76513B" strokeOpacity="0.45" strokeWidth="1.2" />
              <path d="M 0 218 L 600 186" stroke="#B77A4C" strokeOpacity="0.45" strokeWidth="1.6" />
              <path d="M 0 326 L 600 294" stroke="#76513B" strokeOpacity="0.45" strokeWidth="1.2" />
              <path d="M 148 0 L 184 420" stroke="#76513B" strokeOpacity="0.45" strokeWidth="1.2" />
              <path d="M 306 0 L 342 420" stroke="#B77A4C" strokeOpacity="0.45" strokeWidth="1.6" />
              <path d="M 464 0 L 500 420" stroke="#76513B" strokeOpacity="0.45" strokeWidth="1.2" />
              <text
                x="56"
                y="196"
                fill="#E9DFD0"
                fillOpacity="0.32"
                fontSize="10"
                letterSpacing="3"
                transform="rotate(-3 56 196)"
              >
                ATELIER PASSAGE
              </text>
              <text
                x="336"
                y="372"
                fill="#E9DFD0"
                fillOpacity="0.32"
                fontSize="10"
                letterSpacing="3"
                transform="rotate(-85 336 372)"
              >
                MERCER ST
              </text>
            </svg>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#E9DFD0]/55">{VISIT_INFO.coordinates}</span>
              <div className="flex gap-4">
                {LANDMARKS.map((lm) => (
                  <button
                    key={lm.id}
                    type="button"
                    onClick={() => setActiveLandmark(lm)}
                    className={`border-b pb-0.5 capitalize transition-colors ${
                      activeLandmark.id === lm.id
                        ? 'border-[#B77A4C] text-[#E9DFD0]'
                        : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]/80'
                    }`}
                  >
                    {lm.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative z-10 my-auto flex flex-col items-center justify-center py-8">
              <span className="h-3 w-3 rounded-full bg-[#B77A4C]" />
              <div className="mt-4 bg-[#17110E]/92 px-5 py-3 text-center">
                <span className="block font-serif text-xl font-light text-[#E9DFD0]">
                  {activeLandmark.name}
                </span>
                <span className="mt-0.5 block text-xs text-[#E9DFD0]/55">
                  {activeLandmark.detail}
                </span>
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-3 border-t border-[#E9DFD0]/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs text-[#E9DFD0]/50">
                {mapNoteVisible
                  ? 'Placeholder map link — frontend showcase only.'
                  : 'Mercer Quarter · Placeholder location'}
              </span>

              <button
                type="button"
                onClick={() => setMapNoteVisible((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs text-[#B77A4C] transition-colors hover:text-[#E9DFD0]"
              >
                <span>Open map placeholder</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
