import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [pickupName, setPickupName] = useState('');
  const [pickupWindow, setPickupWindow] = useState('In 15 mins');
  const [confirmedTicket, setConfirmedTicket] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, closeCart]);

  const handleConfirmDemo = (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = `NC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedTicket(ticket);
    clearCart();
  };

  const handleClose = () => {
    setConfirmedTicket(null);
    closeCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#17110E]/80"
          role="dialog"
          aria-modal="true"
          aria-label="Tasting Order Bag"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col justify-between border-l border-[#E9DFD0]/12 bg-[#17110E] text-[#E9DFD0]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E9DFD0]/10 px-7 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#B77A4C]" />
                <span className="font-serif text-2xl font-light">
                  Tasting Bag ({totalCount})
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close tasting bag"
                className="flex h-8 w-8 items-center justify-center text-[#E9DFD0]/70 transition-colors hover:text-[#B77A4C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {confirmedTicket ? (
                <div className="my-10 border-t border-b border-[#E9DFD0]/15 py-10 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#B77A4C]" />
                  <p className="mt-4 font-serif text-base text-[#B77A4C] italic">
                    Frontend Demonstration
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-[#E9DFD0]">
                    Order {confirmedTicket}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9DFD0]/70">
                    Prepared for <span className="text-[#E9DFD0]">{pickupName || 'Guest'}</span> (
                    {pickupWindow}). Local UI demonstration only — no payment or backend request
                    was made.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-7 w-full bg-[#E9DFD0] py-3 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                  >
                    Return to Menu
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="h-8 w-8 text-[#76513B]" />
                  <h3 className="mt-4 font-serif text-2xl font-light text-[#E9DFD0]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#E9DFD0]/55">
                    Select creations from our Signature Collection or Menu to build your tasting
                    order.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E9DFD0]/10">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-16 shrink-0 object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-serif text-xl font-light text-[#E9DFD0]">
                              {item.name}
                            </h4>
                            {(item.tempOption || item.milkOption) && (
                              <p className="mt-0.5 text-xs text-[#E9DFD0]/50">
                                {[item.tempOption, item.milkOption].filter(Boolean).join(' · ')}
                              </p>
                            )}
                          </div>
                          <span className="text-sm text-[#E9DFD0]/85">
                            ${(item.numericPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E9DFD0]/15">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.key, -1)}
                              className="px-2.5 py-1 text-[#E9DFD0]/70 hover:text-[#E9DFD0]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => updateQuantity(item.key, 1)}
                              className="px-2.5 py-1 text-[#E9DFD0]/70 hover:text-[#E9DFD0]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.key)}
                            className="text-[#E9DFD0]/40 transition-colors hover:text-[#B77A4C]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Checkout Form (Demo) */}
            {items.length > 0 && !confirmedTicket && (
              <form
                onSubmit={handleConfirmDemo}
                className="border-t border-[#E9DFD0]/10 bg-[#291B16]/55 px-7 py-5"
              >
                <div className="grid grid-cols-2 gap-4 pb-4">
                  <div>
                    <label htmlFor="pickup-name" className="block text-xs text-[#E9DFD0]/55">
                      Name
                    </label>
                    <input
                      id="pickup-name"
                      type="text"
                      value={pickupName}
                      onChange={(e) => setPickupName(e.target.value)}
                      placeholder="Guest name"
                      className="mt-1 w-full border-b border-[#E9DFD0]/20 bg-transparent py-1.5 text-sm text-[#E9DFD0] placeholder:text-[#E9DFD0]/30 focus:border-[#B77A4C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pickup-window" className="block text-xs text-[#E9DFD0]/55">
                      Pickup
                    </label>
                    <select
                      id="pickup-window"
                      value={pickupWindow}
                      onChange={(e) => setPickupWindow(e.target.value)}
                      className="mt-1 w-full border-b border-[#E9DFD0]/20 bg-[#17110E] py-1.5 text-sm text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                    >
                      <option value="In 15 mins">In 15 mins</option>
                      <option value="In 30 mins">In 30 mins</option>
                      <option value="In 45 mins">In 45 mins</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-baseline justify-between border-t border-[#E9DFD0]/10 pt-4 text-sm">
                  <span className="text-[#E9DFD0]/65">Estimated Total</span>
                  <span className="font-serif text-2xl text-[#E9DFD0]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full bg-[#E9DFD0] py-3.5 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                >
                  Confirm Pickup (Demo)
                </button>
                <p className="mt-2.5 text-center text-[11px] text-[#E9DFD0]/40">
                  Frontend demonstration · No payment processed
                </p>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
