import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { sendOrderEmail } from '../utils/sendOrderEmail';

type TestPaymentKind = 'card' | 'upi' | 'counter';

interface ConfirmedOrder {
  orderId: string;
  customerName: string;
  customerEmail: string;
  pickupWindow: string;
  paymentMethod: string;
  paymentStatus: string;
  total: string;
}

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
    showToast,
  } = useCart();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [pickupWindow, setPickupWindow] = useState('In 15 mins');

  const [paymentKind, setPaymentKind] = useState<TestPaymentKind>('card');
  const [testCardNumber, setTestCardNumber] = useState('4242 4242 4242 4242');
  const [testCardExpiry, setTestCardExpiry] = useState('12/28');
  const [testCardCvv, setTestCardCvv] = useState('424');
  const [testUpiId, setTestUpiId] = useState('guest@okaxis');

  const [stage, setStage] = useState<'idle' | 'authorizing' | 'sending'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen && stage === 'idle') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, stage, closeCart]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (stage !== 'idle' || items.length === 0) return;

    const cleanName = customerName.trim();
    const cleanEmail = customerEmail.trim();
    if (!cleanName || !cleanEmail) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    if (paymentKind === 'card' && testCardNumber.replace(/\s+/g, '').length < 12) {
      setErrorMsg('Please enter a valid test card number (e.g. 4242 4242 4242 4242).');
      return;
    }
    if (paymentKind === 'upi' && !testUpiId.includes('@')) {
      setErrorMsg('Please enter a valid test UPI ID (e.g. guest@okaxis).');
      return;
    }

    setErrorMsg(null);
    const orderId = `NC-${Math.floor(1000 + Math.random() * 9000)}`;
    const refId = `TEST-${Math.floor(100000 + Math.random() * 900000)}`;

    let paymentMethod = 'Pay at Counter';
    let paymentStatus = 'Pay on Pickup';

    if (paymentKind === 'card') {
      const last4 = testCardNumber.replace(/\s+/g, '').slice(-4) || '4242';
      paymentMethod = `Test Card (•••• ${last4})`;
      paymentStatus = `Test Approved · ${refId}`;
    } else if (paymentKind === 'upi') {
      paymentMethod = `Test UPI (${testUpiId.trim()})`;
      paymentStatus = `Test Approved · ${refId}`;
    }

    try {
      if (paymentKind !== 'counter') {
        setStage('authorizing');
        await new Promise((resolve) => setTimeout(resolve, 650));
      }

      setStage('sending');
      await sendOrderEmail({
        orderId,
        customerName: cleanName,
        customerEmail: cleanEmail,
        pickupWindow,
        paymentMethod,
        paymentStatus,
        items,
        subtotal,
      });

      const snapshotTotal = `₹${Math.round(subtotal)}`;
      clearCart();
      setConfirmedOrder({
        orderId,
        customerName: cleanName,
        customerEmail: cleanEmail,
        pickupWindow,
        paymentMethod,
        paymentStatus,
        total: snapshotTotal,
      });
      showToast(`Order ${orderId} sent to café`);
    } catch (err) {
      const fallback =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null && 'text' in err
            ? String((err as { text: unknown }).text)
            : 'Unable to send order email. Please verify your EmailJS template settings and retry.';
      setErrorMsg(fallback);
    } finally {
      setStage('idle');
    }
  };

  const handleClose = () => {
    if (stage !== 'idle') return;
    setConfirmedOrder(null);
    setErrorMsg(null);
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
          className="fixed inset-0 z-50 flex justify-end bg-[#17110E]/82"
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
                disabled={stage !== 'idle'}
                aria-label="Close tasting bag"
                className="flex h-8 w-8 items-center justify-center text-[#E9DFD0]/70 transition-colors hover:text-[#B77A4C] disabled:opacity-40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {confirmedOrder ? (
                <div className="my-6 border-t border-b border-[#E9DFD0]/15 py-8 text-center">
                  <CheckCircle2 className="mx-auto h-9 w-9 text-[#B77A4C]" />
                  <p className="mt-4 font-serif text-base text-[#B77A4C] italic">
                    Order Dispatched via EmailJS
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-light text-[#E9DFD0]">
                    Order {confirmedOrder.orderId}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E9DFD0]/75">
                    Thank you, <span className="text-[#E9DFD0]">{confirmedOrder.customerName}</span>.
                    Your order ({confirmedOrder.total}) has been emailed to the café bar for pickup{' '}
                    <span className="text-[#E9DFD0]">{confirmedOrder.pickupWindow}</span>.
                  </p>

                  <div className="mt-6 space-y-2 border-t border-[#E9DFD0]/10 pt-4 text-left text-xs text-[#E9DFD0]/60">
                    <div className="flex justify-between">
                      <span>Payment</span>
                      <span className="text-[#E9DFD0]">{confirmedOrder.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status</span>
                      <span className="text-[#B77A4C]">{confirmedOrder.paymentStatus}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Guest Email</span>
                      <span className="text-[#E9DFD0]">{confirmedOrder.customerEmail}</span>
                    </div>
                  </div>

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
                    Select creations from our Signature Collection or Menu to place a test order.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#E9DFD0]/10">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-18 w-14 shrink-0 object-cover"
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
                            ₹{Math.round(item.numericPrice * item.quantity)}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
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

            {/* Footer Checkout + Test Payment Method */}
            {items.length > 0 && !confirmedOrder && (
              <form
                onSubmit={handleCheckout}
                className="border-t border-[#E9DFD0]/10 bg-[#291B16]/55 px-7 py-5"
              >
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="pickup-name" className="block text-[11px] text-[#E9DFD0]/55">
                      Name
                    </label>
                    <input
                      id="pickup-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full border-b border-[#E9DFD0]/20 bg-transparent py-1 text-sm text-[#E9DFD0] placeholder:text-[#E9DFD0]/30 focus:border-[#B77A4C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="pickup-window" className="block text-[11px] text-[#E9DFD0]/55">
                      Pickup
                    </label>
                    <select
                      id="pickup-window"
                      value={pickupWindow}
                      onChange={(e) => setPickupWindow(e.target.value)}
                      className="mt-1 w-full border-b border-[#E9DFD0]/20 bg-[#17110E] py-1 text-sm text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                    >
                      <option value="In 15 mins">In 15 mins</option>
                      <option value="In 30 mins">In 30 mins</option>
                      <option value="In 45 mins">In 45 mins</option>
                    </select>
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor="pickup-email" className="block text-[11px] text-[#E9DFD0]/55">
                    Your Email
                  </label>
                  <input
                    id="pickup-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1 w-full border-b border-[#E9DFD0]/20 bg-transparent py-1 text-sm text-[#E9DFD0] placeholder:text-[#E9DFD0]/30 focus:border-[#B77A4C] focus:outline-none"
                  />
                </div>

                {/* Test Payment Method Tabs */}
                <div className="mt-4 border-t border-[#E9DFD0]/10 pt-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#E9DFD0]/55">Payment Method</span>
                    <span className="text-[10px] tracking-[0.14em] text-[#B77A4C] uppercase">
                      Test Mode
                    </span>
                  </div>

                  <div className="mt-2 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentKind('card')}
                      className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] transition-colors ${
                        paymentKind === 'card'
                          ? 'border-[#B77A4C] bg-[#17110E] text-[#E9DFD0]'
                          : 'border-[#E9DFD0]/15 text-[#E9DFD0]/55 hover:text-[#E9DFD0]'
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5 text-[#B77A4C]" />
                      <span>Test Card</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentKind('upi')}
                      className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] transition-colors ${
                        paymentKind === 'upi'
                          ? 'border-[#B77A4C] bg-[#17110E] text-[#E9DFD0]'
                          : 'border-[#E9DFD0]/15 text-[#E9DFD0]/55 hover:text-[#E9DFD0]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5 text-[#B77A4C]" />
                      <span>Test UPI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentKind('counter')}
                      className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] transition-colors ${
                        paymentKind === 'counter'
                          ? 'border-[#B77A4C] bg-[#17110E] text-[#E9DFD0]'
                          : 'border-[#E9DFD0]/15 text-[#E9DFD0]/55 hover:text-[#E9DFD0]'
                      }`}
                    >
                      <Store className="h-3.5 w-3.5 text-[#B77A4C]" />
                      <span>Counter</span>
                    </button>
                  </div>

                  {paymentKind === 'card' && (
                    <div className="mt-3 grid grid-cols-12 gap-2.5">
                      <input
                        type="text"
                        value={testCardNumber}
                        onChange={(e) => setTestCardNumber(e.target.value)}
                        aria-label="Test card number"
                        className="col-span-7 border-b border-[#E9DFD0]/20 bg-transparent py-1 text-xs text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={testCardExpiry}
                        onChange={(e) => setTestCardExpiry(e.target.value)}
                        aria-label="Test card expiry"
                        className="col-span-3 border-b border-[#E9DFD0]/20 bg-transparent py-1 text-xs text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={testCardCvv}
                        onChange={(e) => setTestCardCvv(e.target.value)}
                        aria-label="Test card CVV"
                        className="col-span-2 border-b border-[#E9DFD0]/20 bg-transparent py-1 text-xs text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                      />
                    </div>
                  )}

                  {paymentKind === 'upi' && (
                    <input
                      type="text"
                      value={testUpiId}
                      onChange={(e) => setTestUpiId(e.target.value)}
                      placeholder="guest@okaxis"
                      aria-label="Test UPI ID"
                      className="mt-3 w-full border-b border-[#E9DFD0]/20 bg-transparent py-1 text-xs text-[#E9DFD0] placeholder:text-[#E9DFD0]/30 focus:border-[#B77A4C] focus:outline-none"
                    />
                  )}
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="mt-3 flex items-start gap-2 text-xs text-[#E9DFD0] bg-[#17110E] border border-[#B77A4C]/50 px-3 py-2"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B77A4C]" />
                    <span>{errorMsg}</span>
                  </p>
                )}

                <div className="mt-4 flex items-baseline justify-between border-t border-[#E9DFD0]/10 pt-3.5 text-sm">
                  <span className="text-[#E9DFD0]/65">Order Total</span>
                  <span className="font-serif text-2xl text-[#E9DFD0]">
                    ₹{Math.round(subtotal)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={stage !== 'idle'}
                  className="mt-3.5 inline-flex w-full items-center justify-center gap-2 bg-[#E9DFD0] py-3.5 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C] disabled:opacity-60"
                >
                  {stage === 'authorizing' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Authorizing Test Payment...</span>
                    </>
                  ) : stage === 'sending' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending Order Email...</span>
                    </>
                  ) : paymentKind === 'counter' ? (
                    <span>Place Order · Pay at Bar</span>
                  ) : (
                    <span>Pay (Test Mode) &amp; Place Order</span>
                  )}
                </button>
              </form>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
