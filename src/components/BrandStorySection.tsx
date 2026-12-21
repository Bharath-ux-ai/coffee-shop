import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CONTENT } from '../data/coffeeData';

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 34,
        opacity: 0,
        duration: 1.0,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.35,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#17110E] py-28 md:py-40"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 md:px-14 lg:grid-cols-12 lg:gap-20">
        {/* Editorial Narrative */}
        <div className="lg:col-span-6">
          <p className="story-reveal font-serif text-lg text-[#B77A4C] italic">Our Philosophy</p>

          <h2 className="story-reveal mt-4 font-serif text-[clamp(2.9rem,6vw,5.2rem)] leading-[0.94] font-light tracking-[-0.015em] text-[#E9DFD0]">
            {STORY_CONTENT.headingTop}
            <br />
            <span className="italic text-[#E9DFD0]/85">{STORY_CONTENT.headingAccent}</span>
          </h2>

          <p className="story-reveal mt-10 max-w-lg text-base leading-[1.8] text-[#E9DFD0]/85 md:text-[17px]">
            {STORY_CONTENT.lead}
          </p>

          <p className="story-reveal mt-5 max-w-md text-sm leading-[1.85] text-[#E9DFD0]/60">
            {STORY_CONTENT.body}
          </p>

          <div className="story-reveal mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#E9DFD0]/12 pt-7 text-xs text-[#E9DFD0]/55">
            {STORY_CONTENT.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <span className="block text-[11px] text-[#B77A4C]">{metric.label}</span>
                <span className="block font-serif text-base text-[#E9DFD0]/90">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Unframed Photography */}
        <div className="lg:col-span-6 lg:pl-8">
          <figure className="mx-auto max-w-lg lg:ml-auto">
            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#291B16]"
            >
              <img
                ref={imageRef}
                src={STORY_CONTENT.image}
                alt={STORY_CONTENT.alt}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>
            <figcaption className="story-reveal mt-3.5 flex items-center justify-between text-xs text-[#E9DFD0]/45">
              <span>Hand-poured V60 bloom at 92°C</span>
              <span>Atelier Roastery</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
