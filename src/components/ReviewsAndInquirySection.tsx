import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Star } from 'lucide-react';
import { BRAND, CUSTOMER_REVIEWS, buildWhatsAppUrl } from '../data/brandData';
import { AnimatedCounter, Reveal } from './Motion';

export type InquiryType =
  | 'Pure Desi Ghee Mithai Order'
  | 'Wedding & Event Catering'
  | 'Shaadi Bhaji & Festive Gift Boxes'
  | 'Hot Snacks & Chaat Order';

interface ReviewsAndInquirySectionProps {
  presetCategory?: InquiryType;
  presetNotes?: string;
  presetKey?: number;
}

export function ReviewsAndInquirySection({
  presetCategory,
  presetNotes,
  presetKey = 0,
}: ReviewsAndInquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    presetCategory ?? 'Pure Desi Ghee Mithai Order'
  );
  const [eventDate, setEventDate] = useState('');
  const [details, setDetails] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (presetKey > 0) {
      if (presetCategory) {
        setInquiryType(presetCategory);
      }
      if (presetNotes) {
        setDetails(presetNotes);
      }
      setSubmittedUrl(null);
      setErrorMessage(null);
    }
  }, [presetCategory, presetNotes, presetKey]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnlyPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (digitsOnlyPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setErrorMessage(null);

    const lines = [
      'Namaste Bhole Sweets & Caterers!',
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Inquiry Type: ${inquiryType}`,
    ];

    if (eventDate.trim()) {
      lines.push(`Date / Timing: ${eventDate.trim()}`);
    }
    if (details.trim()) {
      lines.push(`Order / Event Details: ${details.trim()}`);
    }

    const whatsappUrl = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(whatsappUrl);

    // Open WhatsApp via a synthetic anchor click rather than window.open
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="reviews"
      className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E5D9C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (5 cols): Google Reviews Highlight */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-wider text-[#C9932B] uppercase mb-2">
                Trusted Across Punhana &amp; Nuh
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#2A0A10] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Patron Reviews
              </h2>
            </Reveal>

            {/* 4.4 Google Rating Summary Box */}
            <Reveal delay={80}>
              <div className="card-hover-lift-dark beam-border-dark bg-[#4A0E17] text-[#FAF5EB] rounded-xl p-6 border border-[#C9932B]/40 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <AnimatedCounter
                      end={Number(BRAND.rating)}
                      decimals={1}
                      duration={1100}
                      className="font-display text-4xl font-bold text-[#F3D06B]"
                    />
                    <span className="text-sm text-[#FAF5EB]/80 tabular-nums">/ 5.0</span>
                  </div>
                  <p className="text-sm font-semibold text-[#FAF5EB] mt-1">
                    Rated on Google Maps
                  </p>
                  <p className="text-xs text-[#FAF5EB]/75 mt-0.5">
                    Serving families in Punhana since {BRAND.estYear}
                  </p>
                </div>
                <div className="flex items-center gap-1" aria-label="4.4 out of 5 stars">
                  {[1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 text-[#F3D06B] fill-[#F3D06B]"
                      aria-hidden="true"
                    />
                  ))}
                  <Star
                    className="w-5 h-5 text-[#F3D06B] fill-[#F3D06B]/45"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Reveal>

            {/* Customer Testimonial List */}
            <div className="space-y-4">
              {CUSTOMER_REVIEWS.map((review, index) => (
                <Reveal key={review.id} delay={120 + index * 80}>
                  <article className="card-hover-lift bg-[#FFFDF8] border border-[#E5D9C3] rounded-xl p-5">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 text-[#C9932B] fill-[#C9932B]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#5E4347]">{review.occasion}</span>
                    </div>
                    <p className="text-sm text-[#2A0A10] leading-relaxed">
                      “{review.quote}”
                    </p>
                    <div className="mt-3 pt-3 border-t border-[#E5D9C3]/70 flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#4A0E17]">{review.author}</span>
                      <span className="text-[#5E4347]">{review.location}</span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column (7 cols): Quick Order / Catering Inquiry Form */}
          <Reveal delay={100} className="lg:col-span-7 scroll-mt-24">
            <div id="inquiry-form" className="beam-border-light scroll-mt-24 bg-[#FFFDF8] border border-[#C9932B]/45 rounded-xl p-6 sm:p-8 shadow-sm">
              <div className="mb-6 pb-5 border-b border-[#E5D9C3]">
                <p className="text-xs font-semibold tracking-wider text-[#C9932B] uppercase mb-1.5">
                  Direct Shop Desk · {BRAND.phoneDisplay}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A0A10] tracking-tight">
                  Quick Order &amp; Catering Inquiry
                </h2>
                <p className="text-sm text-[#5E4347] mt-1.5">
                  Fill in your details below to open WhatsApp directly with your message
                  pre-filled for our team.
                </p>
              </div>

              {submittedUrl ? (
                <div className="bg-[#FAF5EB] border border-[#1F8A4C]/35 rounded-xl p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#1F8A4C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#2A0A10]">
                        Your WhatsApp Inquiry Is Ready
                      </h3>
                      <p className="text-sm text-[#5E4347] mt-1 leading-relaxed">
                        If WhatsApp did not open automatically, click the button below to
                        send your pre-filled order directly to{' '}
                        <span className="font-semibold text-[#2A0A10] tabular-nums">
                          {BRAND.whatsappDisplay}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine btn-beam inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedUrl(null)}
                      className="px-4 py-3 min-h-[44px] rounded-lg border border-[#E5D9C3] text-sm font-semibold text-[#4A0E17] hover:bg-[#EFE6D5] transition-colors duration-150"
                    >
                      Edit Inquiry Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="px-4 py-3 rounded-lg bg-[#4A0E17]/10 border border-[#4A0E17]/30 text-sm font-medium text-[#4A0E17]"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-sm font-semibold text-[#2A0A10] mb-1.5"
                      >
                        Your Name <span className="text-[#4A0E17]">*</span>
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Suresh Gupta"
                        className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#FAF5EB] border border-[#E5D9C3] text-[#2A0A10] placeholder:text-[#5E4347]/60 text-sm focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-sm font-semibold text-[#2A0A10] mb-1.5"
                      >
                        Mobile / WhatsApp Number <span className="text-[#4A0E17]">*</span>
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 98120 XXXXX"
                        className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#FAF5EB] border border-[#E5D9C3] text-[#2A0A10] placeholder:text-[#5E4347]/60 text-sm tabular-nums focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-type"
                        className="block text-sm font-semibold text-[#2A0A10] mb-1.5"
                      >
                        Service / Order Type
                      </label>
                      <select
                        id="inquiry-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                        className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#FAF5EB] border border-[#E5D9C3] text-[#2A0A10] text-sm focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]"
                      >
                        <option value="Pure Desi Ghee Mithai Order">
                          Pure Desi Ghee Mithai Order
                        </option>
                        <option value="Wedding & Event Catering">
                          Wedding &amp; Event Catering
                        </option>
                        <option value="Shaadi Bhaji & Festive Gift Boxes">
                          Shaadi Bhaji &amp; Festive Gift Boxes
                        </option>
                        <option value="Hot Snacks & Chaat Order">
                          Hot Snacks &amp; Chaat Order
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="event-date"
                        className="block text-sm font-semibold text-[#2A0A10] mb-1.5"
                      >
                        Event or Pickup Date (Optional)
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-4 py-2.5 min-h-[44px] rounded-lg bg-[#FAF5EB] border border-[#E5D9C3] text-[#2A0A10] text-sm tabular-nums focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="order-details"
                      className="block text-sm font-semibold text-[#2A0A10] mb-1.5"
                    >
                      Items, Quantity or Guest Count
                    </label>
                    <textarea
                      id="order-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us the sweets (e.g. 5 kg Kaju Katli, 2 kg Milk Cake), number of Shaadi Bhaji boxes, or estimated wedding guests..."
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF5EB] border border-[#E5D9C3] text-[#2A0A10] placeholder:text-[#5E4347]/60 text-sm focus:outline-none focus:border-[#4A0E17] focus:ring-1 focus:ring-[#4A0E17]"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="btn-shine btn-beam inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17]"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
                      <span>Send Inquiry on WhatsApp</span>
                    </button>

                    <p className="text-xs text-[#5E4347]">
                      Opens WhatsApp directly with your details pre-filled.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
