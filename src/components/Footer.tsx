import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';
import { HeritageEmblem } from './Navbar';
import { Reveal } from './Motion';

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Namaste Bhole Sweets & Caterers! I found your website and would like to connect.'
  );

  return (
    <footer
      id="visit"
      className="bg-[#32070E] text-[#FAF5EB] border-t border-[#C9932B]/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[#C9932B]/25">
          {/* Brand Heritage Column */}
          <div className="md:col-span-2 lg:col-span-4 space-y-4 min-w-0">
            <div className="flex items-center gap-3">
              <HeritageEmblem className="w-8 h-8 shrink-0" />
              <div>
                <p className="font-display text-lg font-semibold text-[#F3D06B] tracking-wide">
                  {BRAND.name}
                </p>
                <p className="text-xs text-[#FAF5EB]/75">
                  Serving Punhana Since {BRAND.estYear} · Pure Desi Ghee Mithai &amp; Catering
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF5EB]/80 leading-relaxed max-w-md">
              Generations of Punhana families have trusted Bhole Sweets &amp; Caterers
              for festival mithai, crisp daily nashta, Shaadi Bhaji boxes, and complete
              wedding catering.
            </p>
          </div>

          {/* Address & Shop Timings */}
          <div className="lg:col-span-4 space-y-4 text-sm min-w-0">
            <h3 className="font-display text-base font-semibold text-[#F3D06B]">
              Visit Our Shop
            </h3>
            <div className="flex items-start gap-3">
              <MapPin
                className="w-4 h-4 text-[#E5B94E] shrink-0 mt-1"
                aria-hidden="true"
              />
              <p className="text-[#FAF5EB]/90 leading-relaxed">{BRAND.address}</p>
            </div>
            <div className="flex items-start gap-3">
              <Clock
                className="w-4 h-4 text-[#E5B94E] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#FAF5EB] tabular-nums">
                  {BRAND.timings}
                </p>
                <p className="text-xs text-[#FAF5EB]/75 mt-0.5">{BRAND.timingsNote}</p>
              </div>
            </div>
          </div>

          {/* Direct Call & WhatsApp Buttons */}
          <div className="lg:col-span-4 space-y-4 min-w-0">
            <h3 className="font-display text-base font-semibold text-[#F3D06B]">
              Orders &amp; Catering Desk
            </h3>
            <p className="text-lg font-semibold text-[#FAF5EB] tabular-nums tracking-wide">
              {BRAND.phoneDisplay}
            </p>
            <div className="flex flex-col gap-3 w-full">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#E5B94E] text-[#F3D06B] hover:bg-[#E5B94E] hover:text-[#2A0A10] text-sm font-semibold tabular-nums whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB]"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="truncate">Call {BRAND.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine btn-beam w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm font-semibold tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="truncate">WhatsApp {BRAND.whatsappDisplay}</span>
              </a>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Quiet Footer Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EB]/70">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Punhana, District Nuh, Haryana.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#specialties" className="hover:text-[#F3D06B] transition-colors">
              Specialties
            </a>
            <a href="#catering" className="hover:text-[#F3D06B] transition-colors">
              Wedding Catering
            </a>
            <a href="#reviews" className="hover:text-[#F3D06B] transition-colors">
              Google Reviews
            </a>
            <a href="#inquiry-form" className="hover:text-[#F3D06B] transition-colors">
              Quick Order
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
