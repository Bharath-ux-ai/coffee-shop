import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { SIGNATURE_DRINKS, SIGNATURE_MEDIA, type SignatureDrink } from '../data/coffeeData';
import { useCart } from '../context/CartContext';
import { getLenis } from '../utils/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

export function SignatureCollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { addItem } = useCart();
  const [selectedDrink, setSelectedDrink] = useState<SignatureDrink | null>(null);
  const [modalTemp, setModalTemp] = useState<'Hot' | 'Iced'>('Hot');
  const [modalMilk, setModalMilk] = useState<'Whole Milk' | 'Oat Milk'>('Whole Milk');
  const [isMobile, setIsMobile] = useState(false);
  const [isVideoInView, setIsVideoInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const wrap = videoWrapRef.current;
    if (!wrap) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVideoInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      return;
    }
    if (isVideoInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVideoInView, isMobile]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.sig-header-item', {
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

      if (videoWrapRef.current) {
        gsap.fromTo(
          videoWrapRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.25,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: videoWrapRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      gsap.from('.sig-card', {
        y: 52,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sig-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      if (selectedDrink) lenis.stop();
      else lenis.start();
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDrink(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      getLenis()?.start();
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedDrink]);

  const openDrinkModal = (drink: SignatureDrink) => {
    setModalTemp(drink.temp === 'Iced' ? 'Iced' : 'Hot');
    setModalMilk('Whole Milk');
    setSelectedDrink(drink);
  };

  const activeVideoSrc = isMobile ? SIGNATURE_MEDIA.mobileVideo : SIGNATURE_MEDIA.desktopVideo;

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#17110E] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Minimal Editorial Header */}
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div>
            <p className="sig-header-item font-serif text-lg text-[#B77A4C] italic">
              Signature Collection
            </p>
            <h2 className="sig-header-item mt-3 font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.95] font-light text-[#E9DFD0]">
              Three icons of the house.
            </h2>
          </div>
          <p className="sig-header-item max-w-sm text-sm leading-relaxed text-[#E9DFD0]/58">
            Single-estate espresso paired with wildflower honey, dark Ecuadorian cacao, and
            Kashmiri saffron.
          </p>
        </div>

        {/* Cinematic Barista Pour Study Video */}
        <figure className="mb-16">
          <div
            ref={videoWrapRef}
            className="relative aspect-[16/9] w-full overflow-hidden bg-[#291B16] md:aspect-[21/9]"
          >
            <video
              ref={videoRef}
              key={activeVideoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={SIGNATURE_MEDIA.poster}
              aria-label="Barista pouring steamed milk into espresso to form latte art"
              className="h-full w-full object-cover object-[50%_45%]"
            >
              <source src={activeVideoSrc} type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17110E]/65 via-transparent to-[#17110E]/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_94%_92%,rgba(23,17,14,0.92)_0%,transparent_24%)]"
            />
          </div>
          <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E9DFD0]/48">
            <span>House Pour — Steamed microfoam folded gently over fresh double ristretto</span>
            <span className="text-[#B77A4C]">60°C · Silk Texture</span>
          </figcaption>
        </figure>

        {/* Clean Unframed Gallery Prints */}
        <div className="sig-grid grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-9">
          {SIGNATURE_DRINKS.map((drink) => (
            <article key={drink.id} className="sig-card group flex flex-col">
              <div
                onClick={() => openDrinkModal(drink)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openDrinkModal(drink);
                  }
                }}
                className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#291B16] focus:outline-none"
              >
                <img
                  src={drink.image}
                  alt={drink.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3
                  onClick={() => openDrinkModal(drink)}
                  className="cursor-pointer font-serif text-3xl font-light text-[#E9DFD0] transition-colors duration-300 group-hover:text-[#B77A4C]"
                >
                  {drink.name}
                </h3>
                <span className="text-sm text-[#E9DFD0]/75">{drink.price}</span>
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#E9DFD0]/60">
                {drink.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-[#E9DFD0]/10 pt-3.5 text-xs">
                <button
                  type="button"
                  onClick={() => openDrinkModal(drink)}
                  className="text-[#E9DFD0]/65 transition-colors hover:text-[#E9DFD0]"
                >
                  Tasting notes
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      id: drink.id,
                      name: drink.name,
                      numericPrice: drink.numericPrice,
                      image: drink.image,
                      tempOption: drink.temp === 'Iced' ? 'Iced' : 'Hot',
                      milkOption: drink.supportsMilkOption ? 'Whole Milk' : undefined,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[#B77A4C] transition-colors hover:text-[#E9DFD0]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add to bag</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Tasting Modal */}
      <AnimatePresence>
        {selectedDrink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedDrink(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17110E]/88 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drink-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#E9DFD0]/15 bg-[#17110E] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setSelectedDrink(null)}
                aria-label="Close tasting sheet"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center bg-[#17110E]/80 text-[#E9DFD0]/80 transition-colors hover:text-[#B77A4C]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] bg-[#291B16] md:col-span-5 md:aspect-auto">
                <img
                  src={selectedDrink.image}
                  alt={selectedDrink.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-8 md:col-span-7 md:p-10">
                <div>
                  <p className="font-serif text-base text-[#B77A4C] italic">House Creation</p>

                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3
                      id="drink-modal-title"
                      className="font-serif text-4xl font-light text-[#E9DFD0]"
                    >
                      {selectedDrink.name}
                    </h3>
                    <span className="text-base text-[#E9DFD0]/85">{selectedDrink.price}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#E9DFD0]/75">
                    {selectedDrink.description}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-[#E9DFD0]/10 pt-5 text-xs">
                    <div>
                      <span className="block text-[#E9DFD0]/45">Tasting Notes</span>
                      <p className="mt-1 text-sm text-[#E9DFD0]/90">
                        {selectedDrink.notes.join(' · ')}
                      </p>
                    </div>

                    {(selectedDrink.temp === 'Both' || selectedDrink.supportsMilkOption) && (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {selectedDrink.temp === 'Both' && (
                          <div>
                            <span className="block text-[#E9DFD0]/45">Temperature</span>
                            <div className="mt-2 flex gap-4">
                              {(['Hot', 'Iced'] as const).map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => setModalTemp(t)}
                                  className={`border-b pb-0.5 text-xs transition-colors ${
                                    modalTemp === t
                                      ? 'border-[#B77A4C] text-[#E9DFD0]'
                                      : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                                  }`}
                                >
                                  {t}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {selectedDrink.supportsMilkOption && (
                          <div>
                            <span className="block text-[#E9DFD0]/45">Milk</span>
                            <div className="mt-2 flex gap-4">
                              {(['Whole Milk', 'Oat Milk'] as const).map((m) => (
                                <button
                                  key={m}
                                  type="button"
                                  onClick={() => setModalMilk(m)}
                                  className={`border-b pb-0.5 text-xs transition-colors ${
                                    modalMilk === m
                                      ? 'border-[#B77A4C] text-[#E9DFD0]'
                                      : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                                  }`}
                                >
                                  {m}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <span className="block text-[#E9DFD0]/45">Origin</span>
                        <span className="mt-1 block text-sm text-[#E9DFD0]/85">
                          {selectedDrink.origin}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#E9DFD0]/45">Serve</span>
                        <span className="mt-1 block text-sm text-[#E9DFD0]/85">
                          {selectedDrink.serve}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-end border-t border-[#E9DFD0]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: selectedDrink.id,
                        name: selectedDrink.name,
                        numericPrice: selectedDrink.numericPrice,
                        image: selectedDrink.image,
                        tempOption:
                          selectedDrink.temp === 'Both'
                            ? modalTemp
                            : selectedDrink.temp === 'Iced'
                              ? 'Iced'
                              : 'Hot',
                        milkOption: selectedDrink.supportsMilkOption ? modalMilk : undefined,
                      });
                      setSelectedDrink(null);
                    }}
                    className="inline-flex items-center gap-2 bg-[#E9DFD0] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Bag · {selectedDrink.price}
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
