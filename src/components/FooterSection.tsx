import { type FormEvent, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { NAV_LINKS } from './Navbar';
import { VISIT_INFO } from '../data/coffeeData';
import { scrollToTarget } from '../utils/smoothScroll';

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="border-t border-[#E9DFD0]/10 bg-[#17110E] pt-20 pb-12 text-[#E9DFD0]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12 md:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#top"
              onClick={(e) => handleNav(e, '#top')}
              className="inline-block font-serif text-3xl font-light tracking-[0.28em] text-[#E9DFD0]"
            >
              NOIRÉ
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E9DFD0]/55">
              More than coffee. It’s a ritual. Single-estate roasts, patient extraction, and quiet
              hospitality.
            </p>
            <p className="mt-5 text-xs text-[#E9DFD0]/45">{VISIT_INFO.addressLines[0]}</p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs text-[#B77A4C]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9DFD0]/65">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="transition-colors hover:text-[#E9DFD0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs text-[#B77A4C]">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9DFD0]/65">
              <li>
                <a
                  href="#visit"
                  onClick={(e) => handleNav(e, '#visit')}
                  className="transition-colors hover:text-[#E9DFD0]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#visit"
                  onClick={(e) => handleNav(e, '#visit')}
                  className="transition-colors hover:text-[#E9DFD0]"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  onClick={(e) => handleNav(e, '#story')}
                  className="transition-colors hover:text-[#E9DFD0]"
                >
                  Journal
                </a>
              </li>
              <li className="pt-2 text-xs text-[#E9DFD0]/45">{VISIT_INFO.contact.email}</li>
            </ul>
          </div>

          {/* Newsletter UI Column (Frontend Demonstration Only) */}
          <div className="md:col-span-4">
            <h3 className="text-xs text-[#B77A4C]">Journal Dispatch</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#E9DFD0]/60">
              Notes on seasonal micro-lots, private cuppings, and limited reserve releases.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6">
              <div className="flex items-center border-b border-[#E9DFD0]/20 pb-2 transition-colors focus-within:border-[#B77A4C]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Email address"
                  aria-label="Email address for newsletter"
                  className="w-full bg-transparent text-sm text-[#E9DFD0] placeholder:text-[#E9DFD0]/35 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="inline-flex shrink-0 items-center gap-1.5 pl-3 text-xs text-[#B77A4C] transition-colors hover:text-[#E9DFD0]"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {subscribed && (
              <p
                role="status"
                className="mt-3 inline-flex items-center gap-2 text-xs text-[#B77A4C]"
              >
                <Check className="h-3.5 w-3.5" />
                Subscribed — UI showcase demonstration only.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E9DFD0]/10 pt-8 text-xs text-[#E9DFD0]/40 sm:flex-row sm:items-center">
          <span>© 2026 NOIRÉ COFFEE</span>
          <span>Frontend Showcase · Single-Estate Specialty Coffee</span>
        </div>
      </div>
    </footer>
  );
}
