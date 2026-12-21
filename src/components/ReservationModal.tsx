import { type FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const TIME_SLOTS = ['08:30', '10:00', '12:00', '14:30', '16:30', '18:00'];
const SEATING_AREAS = ['Espresso Bar', 'Quiet Courtyard', 'Roastery Table'] as const;

export function ReservationModal() {
  const { isReserveOpen, closeReserve } = useCart();

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('10:00');
  const [seating, setSeating] = useState<(typeof SEATING_AREAS)[number]>('Espresso Bar');
  const [guestName, setGuestName] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isReserveOpen) closeReserve();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isReserveOpen, closeReserve]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmedRef(`RES-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleClose = () => {
    setConfirmedRef(null);
    closeReserve();
  };

  return (
    <AnimatePresence>
      {isReserveOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17110E]/86 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-[#E9DFD0]/15 bg-[#17110E] p-8 text-[#E9DFD0] sm:p-10"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close reservation modal"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center text-[#E9DFD0]/70 transition-colors hover:text-[#B77A4C]"
            >
              <X className="h-4 w-4" />
            </button>

            {confirmedRef ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#B77A4C]" />
                <p className="mt-4 font-serif text-base text-[#B77A4C] italic">
                  Reservation Confirmed
                </p>
                <h3 className="mt-1 font-serif text-4xl font-light text-[#E9DFD0]">
                  Table Held · {confirmedRef}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E9DFD0]/75">
                  {guests} {guests === 1 ? 'Guest' : 'Guests'} · {date} at {timeSlot} · {seating}
                  {guestName ? ` (${guestName})` : ''}.
                </p>
                <p className="mt-2 text-xs text-[#E9DFD0]/45">
                  We look forward to welcoming you at the tasting bar.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-7 bg-[#E9DFD0] px-8 py-3 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="font-serif text-base text-[#B77A4C] italic">Tasting Sanctuary</p>
                <h3
                  id="reserve-modal-title"
                  className="mt-2 font-serif text-3xl font-light text-[#E9DFD0] sm:text-4xl"
                >
                  Reserve a Table
                </h3>

                <div className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reserve-guests" className="block text-xs text-[#E9DFD0]/55">
                        Guests
                      </label>
                      <select
                        id="reserve-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full border-b border-[#E9DFD0]/20 bg-[#17110E] py-2 text-sm text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="reserve-date" className="block text-xs text-[#E9DFD0]/55">
                        Date
                      </label>
                      <input
                        id="reserve-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="mt-1.5 w-full border-b border-[#E9DFD0]/20 bg-transparent py-2 text-sm text-[#E9DFD0] focus:border-[#B77A4C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-[#E9DFD0]/55">Arrival Time</span>
                    <div className="mt-2.5 flex flex-wrap gap-4">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`border-b pb-0.5 text-sm transition-colors ${
                            timeSlot === slot
                              ? 'border-[#B77A4C] text-[#E9DFD0]'
                              : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs text-[#E9DFD0]/55">Seating</span>
                    <div className="mt-2.5 flex flex-wrap gap-5">
                      {SEATING_AREAS.map((area) => (
                        <button
                          key={area}
                          type="button"
                          onClick={() => setSeating(area)}
                          className={`border-b pb-0.5 text-sm transition-colors ${
                            seating === area
                              ? 'border-[#B77A4C] text-[#E9DFD0]'
                              : 'border-transparent text-[#E9DFD0]/45 hover:text-[#E9DFD0]'
                          }`}
                        >
                          {area}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reserve-name" className="block text-xs text-[#E9DFD0]/55">
                      Name
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full border-b border-[#E9DFD0]/20 bg-transparent py-2 text-sm text-[#E9DFD0] placeholder:text-[#E9DFD0]/30 focus:border-[#B77A4C] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-8 w-full bg-[#E9DFD0] py-3.5 text-xs font-medium tracking-[0.16em] text-[#17110E] uppercase transition-colors hover:bg-[#B77A4C]"
                >
                  Hold Table
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
