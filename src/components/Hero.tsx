import { useEffect, useState } from 'react';
import { ArrowDownRight, MessageCircle, Star } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';
import { AnimatedCounter } from './Motion';
import { SafeImage } from './SafeImage';

interface HeroSlide {
  src: string;
  alt: string;
  kicker: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/src/assets/images/hero_royal_mithai_1797582861961.jpg',
    alt: 'Royal brass thali of Kaju Katli, Motichoor Laddu, Milk Cake, Gulab Jamun, and Rasmalai from Bhole Sweets & Caterers',
    kicker: 'Signature Halwai Craft',
    caption: 'Kaju Katli, Motichoor Laddu & Saffron Rasmalai',
  },
  {
    src: '/src/assets/images/card_wedding_gift_boxes_1797582865532.jpg',
    alt: 'Royal maroon and gold festive Indian sweets and dry fruit gift hampers',
    kicker: 'Royal Festive Gift Boxes',
    caption: 'Custom Wedding & Corporate Hampers',
  },
  {
    src: '/src/assets/images/banner_wedding_catering_1797582866949.jpg',
    alt: 'Grand Indian wedding catering reception and live food counter setup in pure desi ghee',
    kicker: 'Grand Wedding & Event Catering',
    caption: 'Pure Desi Ghee Preparations',
  },
  {
    src: '/src/assets/images/hero_snacks_jalebi_platter_1797784749991.jpg',
    alt: 'Fresh morning platter of hot desi ghee jalebi, crispy samosas, kachori, and special namkeen',
    kicker: 'Fresh Morning Snacks',
    caption: 'Hot Jalebi, Samosa & Special Namkeen',
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];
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
              <div
                className="hero-enter inline-flex items-center gap-2.5 pb-2 border-b border-[#C9932B]/45 text-xs sm:text-sm font-semibold tracking-wide text-[#4A0E17]"
                style={{ animationDelay: '0ms' }}
              >
                <Star
                  className="w-4 h-4 text-[#C9932B] fill-[#C9932B] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <AnimatedCounter
                    end={Number(BRAND.rating)}
                    decimals={1}
                    duration={1100}
                  />{' '}
                  ★ Rated on Google
                </span>
                <span aria-hidden="true" className="text-[#C9932B]">
                  •
                </span>
                <span>Serving Since {BRAND.estYear}</span>
              </div>

              <h1
                className="hero-enter hero-text-shimmer font-display font-semibold leading-[1.12] tracking-tight"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.45rem)',
                  textWrap: 'balance',
                  animationDelay: '80ms',
                }}
              >
                Punhana’s Heritage Taste in Pure Desi Ghee Sweets &amp; Royal Catering
              </h1>

              <p
                className="hero-enter text-base sm:text-lg text-[#5E4347] leading-relaxed max-w-2xl"
                style={{ animationDelay: '150ms' }}
              >
                Authentic Mithai, Crispy Namkeen, Family Snacks &amp; Complete Wedding
                Catering Services
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div
                className="hero-enter flex flex-wrap items-center gap-4 pt-2"
                style={{ animationDelay: '220ms' }}
              >
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine btn-beam inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href="#specialties"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] rounded-lg border border-[#4A0E17] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FAF5EB] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B]"
                >
                  <span>Explore Menu</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </a>
              </div>
            </div>

            {/* Quiet Unboxed Heritage Strip with Animated Counters */}
            <div
              className="hero-enter pt-6 border-t border-[#E5D9C3] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm"
              style={{ animationDelay: '290ms' }}
            >
              <div>
                <p className="font-semibold text-[#4A0E17]">
                  <AnimatedCounter end={100} suffix="%" duration={1200} /> Pure Desi Ghee
                </p>
                <p className="text-[#5E4347] text-xs mt-0.5">
                  Freshly churned mithai batches daily
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#4A0E17]">
                  <AnimatedCounter end={55} suffix="+" duration={1100} /> Years in Punhana
                </p>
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

          {/* Right Column: Auto-Sliding Royal Showcase Carousel */}
          <div
            className="hero-enter lg:col-span-5 flex flex-col"
            style={{ animationDelay: '180ms' }}
          >
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Signature sweets, gift boxes, catering, and snacks showcase"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
              className="card-hover-lift-dark beam-border-dark relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-[#C9932B]/45 bg-[#32070E]"
            >
              {/* Crossfading Slides */}
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <SafeImage
                      src={slide.src}
                      alt={slide.alt}
                      fallbackTitle={`${slide.kicker} — ${slide.caption}`}
                      className={`w-full h-full object-cover transition-transform duration-[2200ms] ease-out ${
                        isActive ? 'scale-[1.03]' : 'scale-100'
                      }`}
                    />
                  </div>
                );
              })}

              {/* Bottom contrast scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-20 bg-gradient-to-t from-[#240409]/90 via-[#240409]/20 to-transparent pointer-events-none"
              />

              {/* Caption + Subtle Clickable Dots at Bottom-Right */}
              <div className="absolute bottom-0 inset-x-0 z-30 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="min-w-0 pointer-events-none">
                  <p className="text-xs font-medium text-[#F3D06B] tracking-wide transition-opacity duration-500">
                    {currentSlide.kicker}
                  </p>
                  <p
                    key={currentSlide.caption}
                    className="font-display text-lg sm:text-xl font-medium text-[#FAF5EB] mt-0.5 leading-snug hero-enter"
                  >
                    {currentSlide.caption}
                  </p>
                </div>

                {/* Slide Indicator Dots */}
                <div
                  className="flex items-center gap-0.5 shrink-0 pb-0.5"
                  role="tablist"
                  aria-label="Choose hero slide"
                >
                  {HERO_SLIDES.map((slide, index) => {
                    const isActive = index === activeSlide;
                    return (
                      <button
                        key={slide.kicker}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show slide ${index + 1}: ${slide.kicker}`}
                        onClick={() => setActiveSlide(index)}
                        className="p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B] cursor-pointer"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'w-5 bg-[#F3D06B]'
                              : 'w-2 bg-[#FAF5EB]/55 hover:bg-[#FAF5EB]/90'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
