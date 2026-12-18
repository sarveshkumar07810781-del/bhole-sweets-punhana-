import { ArrowDownRight, MessageCircle, Star } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';
import { SafeImage } from './SafeImage';

export function Hero() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Namaste Bhole Sweets & Caterers! I would like to place an order for pure desi ghee sweets / inquiry.'
  );

  return (
    <section
      id="top"
      className="relative bg-[#FAF5EB] border-b border-[#E5D9C3] overflow-hidden"
    >
      {/* Subtle top ornamental gold rule */}
      <div className="h-1 w-full bg-gradient-to-r from-[#4A0E17] via-[#C9932B] to-[#4A0E17]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Heritage Typography & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {/* Verified Google Rating & Heritage Lockup (unboxed editorial hairline) */}
              <div className="inline-flex items-center gap-2.5 pb-2 border-b border-[#C9932B]/45 text-xs sm:text-sm font-semibold tracking-wide text-[#4A0E17]">
                <Star
                  className="w-4 h-4 text-[#C9932B] fill-[#C9932B] shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  {BRAND.rating} ★ Rated on Google
                </span>
                <span aria-hidden="true" className="text-[#C9932B]">
                  •
                </span>
                <span>Serving Since {BRAND.estYear}</span>
              </div>

              <h1
                className="font-display font-semibold text-[#2A0A10] leading-[1.12] tracking-tight"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.45rem)',
                  textWrap: 'balance',
                }}
              >
                Punhana’s Heritage Taste in Pure Desi Ghee Sweets &amp; Royal Catering
              </h1>

              <p className="text-base sm:text-lg text-[#5E4347] leading-relaxed max-w-2xl">
                Authentic Mithai, Crispy Namkeen, Family Snacks &amp; Complete Wedding
                Catering Services
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href="#specialties"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg border border-[#4A0E17] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FAF5EB] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B]"
                >
                  <span>Explore Menu</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Heritage Strip */}
            <div className="pt-6 border-t border-[#E5D9C3] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-semibold text-[#4A0E17]">100% Pure Desi Ghee</p>
                <p className="text-[#5E4347] text-xs mt-0.5">
                  Freshly churned mithai batches daily
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#4A0E17]">55+ Years in Punhana</p>
                <p className="text-[#5E4347] text-xs mt-0.5">
                  Trusted landmark near Sabji Mandi
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#4A0E17]">
                  Open {BRAND.timings}
                </p>
                <p className="text-[#5E4347] text-xs mt-0.5 tabular-nums">
                  {BRAND.phoneDisplay} · Walk-in &amp; Catering
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Royal Mithai Showcase */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#C9932B]/45 bg-[#32070E] shadow-md">
              <SafeImage
                src="/src/assets/images/hero_royal_mithai_1797582861961.jpg"
                alt="Royal brass thali of Kaju Katli, Motichoor Laddu, Milk Cake, Gulab Jamun, and Rasmalai from Bhole Sweets & Caterers"
                fallbackTitle="Pure Desi Ghee Mithai — Bhole Sweets & Caterers"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#240409]/85 via-[#240409]/15 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F3D06B] tracking-wide">
                    Signature Halwai Craft
                  </p>
                  <p className="font-display text-lg sm:text-xl font-medium text-[#FAF5EB] mt-0.5">
                    Kaju Katli, Motichoor Laddu &amp; Saffron Rasmalai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
