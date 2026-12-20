import { ArrowRight, MessageCircle } from 'lucide-react';
import { CATERING_HIGHLIGHTS, buildWhatsAppUrl } from '../data/brandData';
import { Reveal } from './Motion';
import { SafeImage } from './SafeImage';

interface WeddingCateringBannerProps {
  onRequestCateringQuote: () => void;
}

export function WeddingCateringBanner({
  onRequestCateringQuote,
}: WeddingCateringBannerProps) {
  const cateringWhatsAppHref = buildWhatsAppUrl(
    'Namaste Bhole Sweets & Caterers! We are planning an upcoming Wedding / Event and would like to discuss customizable catering menus, live food counters, and bulk Shaadi Bhaji box orders.'
  );

  return (
    <section
      id="catering"
      className="relative bg-[#32070E] text-[#FAF5EB] border-b border-[#C9932B]/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Royal Catering Story & 3 Core Highlights */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#F3D06B] uppercase">
                Royal Event Hospitality
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF5EB] leading-[1.15] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Complete Wedding &amp; Event Catering
              </h2>
              <p className="text-[#FAF5EB]/85 text-base leading-relaxed">
                From grand Baraat receptions and Haldi ceremonies across Punhana and Nuh
                to intimate family gatherings, our veteran halwais manage every course
                with traditional warmth and precision.
              </p>
            </div>

            {/* 3 Core Catering Pillars (clean hairline separators, no nested heavy cards) */}
            <div className="divide-y divide-[#C9932B]/25 border-y border-[#C9932B]/25">
              {CATERING_HIGHLIGHTS.map((item, idx) => (
                <div key={item.title} className="py-4 flex items-start gap-4">
                  <span className="font-display text-lg font-semibold text-[#F3D06B] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h3 className="font-semibold text-base text-[#FAF5EB]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#FAF5EB]/80 mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Banner CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={cateringWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine btn-beam inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
                <span>Inquire for Catering on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onRequestCateringQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg border border-[#E5B94E] text-[#F3D06B] hover:bg-[#E5B94E] hover:text-[#2A0A10] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5EB]"
              >
                <span>Customize Event Form</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
              </button>
            </div>
          </Reveal>

          {/* Right Column: Grand Catering Banquet Photography */}
          <Reveal delay={140} className="lg:col-span-6 flex flex-col">
            <div className="card-hover-lift-dark beam-border-dark relative flex-1 min-h-[280px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#C9932B]/45 bg-[#240409]">
              <SafeImage
                src="/src/assets/images/banner_wedding_catering_1797582866949.jpg"
                alt="Grand Indian wedding catering reception with live jalebi station, chaat counter, and brass chafing vessels"
                fallbackTitle="Complete Wedding & Event Catering"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#240409]/85 via-[#240409]/20 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#F3D06B] tracking-wide">
                    Live Halwai &amp; Chaat Counters
                  </p>
                  <p className="font-display text-xl font-medium text-[#FAF5EB] mt-0.5">
                    Weddings · Haldi · Bulk Shaadi Bhaji Boxes
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
