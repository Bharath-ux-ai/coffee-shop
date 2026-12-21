import { useEffect, useState } from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { scrollToTarget } from '../utils/smoothScroll';

export const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Collection', href: '#collection' },
  { label: 'Menu', href: '#menu' },
  { label: 'Origin', href: '#process' },
  { label: 'Gallery', href: '#experience' },
  { label: 'Visit', href: '#visit' },
];

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export function Navbar({ onOpenMobileMenu }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { totalCount, openCart, openReserve } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-400 ${
        scrolled
          ? 'border-b border-[#E9DFD0]/10 bg-[#17110E]/96 py-4'
          : 'bg-gradient-to-b from-[#17110E]/80 via-[#17110E]/35 to-transparent py-6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-14"
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, '#top')}
          className="font-serif text-xl font-normal tracking-[0.26em] text-[#E9DFD0] transition-opacity duration-300 hover:opacity-75 md:text-2xl"
        >
          NOIRÉ
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs font-normal tracking-[0.14em] text-[#E9DFD0]/70 transition-colors duration-300 hover:text-[#E9DFD0]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={openReserve}
            className="hidden border-b border-[#B77A4C]/70 pb-0.5 text-xs tracking-[0.14em] text-[#E9DFD0]/90 transition-colors duration-300 hover:border-[#E9DFD0] hover:text-[#E9DFD0] md:inline-block"
          >
            Reserve
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open tasting bag (${totalCount} items)`}
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#E9DFD0]/85 transition-colors hover:text-[#B77A4C]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#B77A4C]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="text-[#E9DFD0]/55">({totalCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-[#E9DFD0]/85 lg:hidden"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
