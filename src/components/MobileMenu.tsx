import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Calendar, ShoppingBag } from 'lucide-react';
import { NAV_LINKS } from './Navbar';
import { useCart } from '../context/CartContext';
import { scrollToTarget } from '../utils/smoothScroll';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { totalCount, openCart, openReserve } = useCart();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      scrollToTarget(href);
    }, 280);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#17110E] px-8 py-8 text-[#E9DFD0]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between border-b border-[#E9DFD0]/12 pb-6">
            <span className="font-serif text-xl tracking-[0.26em] text-[#E9DFD0]">NOIRÉ</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-1.5 text-xs text-[#E9DFD0]/75 hover:text-[#B77A4C]"
            >
              <span>Close</span>
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-1">
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.04, duration: 0.4 }}
                className="group flex items-baseline justify-between border-b border-[#E9DFD0]/10 py-3"
              >
                <span className="font-serif text-3xl font-light text-[#E9DFD0] transition-colors group-hover:text-[#B77A4C] sm:text-5xl">
                  {link.label}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#B77A4C] opacity-70" />
              </motion.a>
            ))}

            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setTimeout(openReserve, 220);
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#E9DFD0] py-3 text-xs font-medium tracking-[0.14em] text-[#17110E] uppercase"
              >
                <Calendar className="h-3.5 w-3.5" />
                Reserve
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  setTimeout(openCart, 220);
                }}
                className="inline-flex items-center justify-center gap-2 border border-[#E9DFD0]/20 py-3 text-xs tracking-[0.14em] text-[#E9DFD0] uppercase"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#B77A4C]" />
                Bag ({totalCount})
              </button>
            </div>
          </nav>

          <div className="flex flex-col gap-1 border-t border-[#E9DFD0]/12 pt-5 text-xs text-[#E9DFD0]/50 sm:flex-row sm:items-center sm:justify-between">
            <span>42 Atelier Passage · Mercer Quarter</span>
            <span>07:00 – 20:00</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
