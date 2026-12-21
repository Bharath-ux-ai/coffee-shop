import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { scrollToTarget } from '../utils/smoothScroll';

export function FloatingControls() {
  const { toastMessage } = useCart();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > window.innerHeight * 0.9);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 border border-[#E9DFD0]/15 bg-[#17110E] px-5 py-2.5 text-xs text-[#E9DFD0]"
          >
            <Check className="h-3.5 w-3.5 text-[#B77A4C]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={() => scrollToTarget('#top')}
            aria-label="Scroll back to top"
            className="fixed right-6 bottom-6 z-40 flex h-10 w-10 items-center justify-center border border-[#E9DFD0]/20 bg-[#17110E] text-[#E9DFD0]/80 transition-colors hover:border-[#B77A4C] hover:text-[#B77A4C]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
