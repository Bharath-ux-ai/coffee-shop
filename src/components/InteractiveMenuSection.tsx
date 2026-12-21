import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import {
  CATEGORY_IMAGES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
  type TempFilter,
} from '../data/coffeeData';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

export function InteractiveMenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();

  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Espresso');
  const [searchQuery, setSearchQuery] = useState('');
  const [tempFilter, setTempFilter] = useState<TempFilter>('All');
  const [milkOption, setMilkOption] = useState<'Whole Milk' | 'Oat Milk'>('Whole Milk');
  const [tempOption, setTempOption] = useState<'Hot' | 'Iced'>('Hot');

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = trimmedQuery.length > 0 ? true : item.category === activeCategory;
      const matchesSearch =
        trimmedQuery.length === 0 ||
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.description.toLowerCase().includes(trimmedQuery) ||
        item.tastingNotes.toLowerCase().includes(trimmedQuery) ||
        item.category.toLowerCase().includes(trimmedQuery);
      const matchesTemp =
        tempFilter === 'All' ||
        item.temp === tempFilter ||
        (item.temp === 'Both' && (tempFilter === 'Hot' || tempFilter === 'Iced'));
      return matchesCategory && matchesSearch && matchesTemp;
    });
  }, [activeCategory, trimmedQuery, tempFilter]);

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(MENU_ITEMS[0]);

  useEffect(() => {
    if (filteredItems.length === 0) {
      setSelectedItem(null);
      return;
    }
    if (!selectedItem || !filteredItems.some((item) => item.id === selectedItem.id)) {
      const next = filteredItems[0];
      setSelectedItem(next);
      setTempOption(next.temp === 'Iced' ? 'Iced' : 'Hot');
    }
  }, [filteredItems, selectedItem]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.menu-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelect = (item: MenuItem) => {
    setSelectedItem(item);
    setTempOption(item.temp === 'Iced' ? 'Iced' : 'Hot');
  };

  const handleAdd = (
    item: MenuItem,
    customTemp?: 'Hot' | 'Iced',
    customMilk?: 'Whole Milk' | 'Oat Milk'
  ) => {
    addItem({
      id: item.id,
      name: item.name,
      numericPrice: item.numericPrice,
      image: item.featuredImage,
      tempOption:
        item.temp === 'Pastry'
          ? undefined
          : customTemp ?? (item.temp === 'Iced' ? 'Iced' : 'Hot'),
      milkOption: item.supportsMilkOption ? customMilk ?? 'Whole Milk' : undefined,
    });
  };

  const previewImage = selectedItem?.featuredImage || CATEGORY_IMAGES[activeCategory];

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative border-t border-[#E9DFD0]/10 bg-[#17110E] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="menu-reveal font-serif text-lg text-[#B77A4C] italic">The Menu</p>
            <h2 className="menu-reveal mt-3 font-serif text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[0.95] font-light text-[#E9DFD0]">
              Curated, never crowded.
            </h2>
          </div>

          <p className="menu-reveal max-w-sm text-sm leading-relaxed text-[#E9DFD0]/58">
            Seasonal single-origin pours, ceremonial Uji matcha, and morning patisserie prepared in
            small daily batches.
          </p>
        </div>

        {/* Fine-Dining Category Tabs + Minimal Search/Filter */}
        <div className="menu-reveal flex flex-col gap-5 border-b border-[#E9DFD0]/12 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Menu Categories" className="flex flex-wrap gap-x-7 gap-y-2">
            {MENU_CATEGORIES.map((category) => {
              const isActive = trimmedQuery.length === 0 && category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(category);
                  }}
                  className={`relative pb-2 text-xs tracking-[0.12em] uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#E9DFD0]' : 'text-[#E9DFD0]/45 hover:text-[#E9DFD0]/80'
                  }`}
                >
                  <span>{category}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuUnderline"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-px bg-[#B77A4C]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-4 text-xs">
              {(['All', 'Hot', 'Iced'] as const).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTempFilter(tf)}
                  className={`transition-colors ${
                    tempFilter === tf
                      ? 'text-[#B77A4C]'
                      : 'text-[#E9DFD0]/45 hover:text-[#E9DFD0]/80'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="relative min-w-[200px] border-b border-[#E9DFD0]/20 focus-within:border-[#B77A4C]">
              <Search className="pointer-events-none absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-[#E9DFD0]/45" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasting notes..."
                aria-label="Search menu items"
                className="w-full bg-transparent py-1.5 pr-6 pl-6 text-xs text-[#E9DFD0] placeholder:text-[#E9DFD0]/35 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="absolute top-1/2 right-0 -translate-y-1/2 text-[#E9DFD0]/45 hover:text-[#E9DFD0]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Ledger Rows + Clean Visual Pairing */}
        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-serif text-2xl font-light text-[#E9DFD0]">
                  Nothing matches “{searchQuery || tempFilter}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setTempFilter('All');
                  }}
                  className="mt-4 border-b border-[#B77A4C] pb-0.5 text-xs text-[#B77A4C] transition-colors hover:text-[#E9DFD0]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${trimmedQuery ? 'search' : activeCategory}-${tempFilter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="divide-y divide-[#E9DFD0]/10"
                >
                  {filteredItems.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => handleSelect(item)}
                        onClick={() => handleSelect(item)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelect(item);
                          }
                        }}
                        className={`group cursor-pointer py-6 transition-opacity duration-200 focus:outline-none ${
                          isSelected ? 'opacity-100' : 'opacity-78 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h3
                            className={`font-serif text-2xl font-light transition-colors duration-200 sm:text-3xl ${
                              isSelected ? 'text-[#B77A4C]' : 'text-[#E9DFD0]'
                            }`}
                          >
                            {item.name}
                          </h3>

                          <div className="flex shrink-0 items-baseline gap-5">
                            <span className="text-sm text-[#E9DFD0]/85">{item.price}</span>
                            <button
                              type="button"
                              aria-label={`Add ${item.name} to bag`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAdd(item);
                              }}
                              className="inline-flex items-center gap-1 text-xs text-[#E9DFD0]/45 transition-colors hover:text-[#B77A4C]"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>

                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#E9DFD0]/60">
                          {item.description}
                        </p>

                        <p className="mt-2 text-xs text-[#E9DFD0]/40">
                          {item.tastingNotes} · {item.sizeOrTemp}
                        </p>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Unframed Sticky Photography Study */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#291B16]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewImage}
                    src={previewImage}
                    alt={selectedItem?.name || activeCategory}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {selectedItem && (
                <div className="mt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-serif text-3xl font-light text-[#E9DFD0]">
                      {selectedItem.name}
                    </h4>
                    <span className="text-sm text-[#B77A4C]">{selectedItem.price}</span>
                  </div>

                  <p className="mt-2 text-xs text-[#E9DFD0]/55">{selectedItem.originOrCraft}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9DFD0]/70">
                    {selectedItem.tastingNotes}
                  </p>

                  {(selectedItem.temp === 'Both' || selectedItem.supportsMilkOption) && (
                    <div className="mt-5 flex flex-wrap gap-8 border-t border-[#E9DFD0]/10 pt-4 text-xs">
                      {selectedItem.temp === 'Both' && (
                        <div className="flex items-center gap-3">
                          <span className="text-[#E9DFD0]/45">Serve</span>
                          {(['Hot', 'Iced'] as const).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setTempOption(t)}
                              className={`border-b pb-0.5 transition-colors ${
                                tempOption === t
                                  ? 'border-[#B77A4C] text-[#E9DFD0]'
                                  : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      )}
                      {selectedItem.supportsMilkOption && (
                        <div className="flex items-center gap-3">
                          <span className="text-[#E9DFD0]/45">Milk</span>
                          {(['Whole Milk', 'Oat Milk'] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setMilkOption(m)}
                              className={`border-b pb-0.5 transition-colors ${
                                milkOption === m
                                  ? 'border-[#B77A4C] text-[#E9DFD0]'
                                  : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                              }`}
                            >
                              {m === 'Whole Milk' ? 'Whole' : 'Oat'}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      handleAdd(
                        selectedItem,
                        selectedItem.temp === 'Both' ? tempOption : undefined,
                        selectedItem.supportsMilkOption ? milkOption : undefined
                      )
                    }
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#E9DFD0] py-3.5 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add to Bag · {selectedItem.price}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
