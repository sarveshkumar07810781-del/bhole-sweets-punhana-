import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { SPECIALTIES, buildWhatsAppUrl } from '../data/brandData';
import { Reveal } from './Motion';
import { SafeImage } from './SafeImage';

interface SpecialtiesSectionProps {
  onSelectCategoryForForm: (categoryTitle: string, selectedItems: string[]) => void;
}

export function SpecialtiesSection({
  onSelectCategoryForForm,
}: SpecialtiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedItemsByCard, setSelectedItemsByCard] = useState<
    Record<string, string[]>
  >({});

  const filterOptions = [
    { id: 'all', label: 'All Specialties' },
    { id: 'mithai', label: 'Desi Ghee Mithai' },
    { id: 'snacks', label: 'Snacks & Chaat' },
    { id: 'gift-boxes', label: 'Gift Boxes' },
    { id: 'catering', label: 'Outdoor Catering' },
  ];

  const visibleSpecialties =
    activeFilter === 'all'
      ? SPECIALTIES
      : SPECIALTIES.filter((s) => s.id === activeFilter);

  const toggleItem = (cardId: string, item: string) => {
    setSelectedItemsByCard((prev) => {
      const current = prev[cardId] ?? [];
      const next = current.includes(item)
        ? current.filter((i) => i !== item)
        : [...current, item];
      return { ...prev, [cardId]: next };
    });
  };

  return (
    <section
      id="specialties"
      className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E5D9C3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#C9932B] uppercase mb-2">
              Crafted Since 1970
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#2A0A10] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our Specialties &amp; Menu
            </h2>
            <p className="text-[#5E4347] text-base mt-2.5 leading-relaxed">
              Select any signature items below to customize your WhatsApp inquiry, or
              message us directly for today’s fresh batch rates.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter menu specialties"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE6D5] border border-[#E5D9C3] rounded-lg self-start lg:self-auto"
          >
            {filterOptions.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17] ${
                    isActive
                      ? 'bg-[#4A0E17] text-[#FAF5EB] shadow-sm'
                      : 'text-[#4A0E17] hover:bg-[#FAF5EB]/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          </div>
        </Reveal>

        {/* 4 Rich Specialty Cards Grid */}
        <div
          className={`grid grid-cols-1 ${
            visibleSpecialties.length === 1 ? 'max-w-2xl mx-auto' : 'md:grid-cols-2'
          } gap-8`}
        >
          {visibleSpecialties.map((card, index) => {
            const selectedItems = selectedItemsByCard[card.id] ?? [];
            const customMessage =
              selectedItems.length > 0
                ? `Namaste Bhole Sweets & Caterers! I would like to inquire about ${card.title}: ${selectedItems.join(', ')}. Please share availability and pricing.`
                : card.inquiryPreset;
            const whatsappHref = buildWhatsAppUrl(customMessage);

            return (
              <Reveal key={card.id} delay={(index % 2) * 100} className="flex">
                <article className="card-hover-lift beam-border-light group w-full bg-[#FFFDF8] border border-[#E5D9C3] rounded-xl overflow-hidden flex flex-col justify-between shadow-sm">
                <div>
                  {/* 4:3 Culinary Photography */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#32070E]">
                    <SafeImage
                      src={card.image}
                      alt={card.imageAlt}
                      fallbackTitle={card.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#240409]/55 via-transparent to-transparent"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-7">
                    {/* Clean unboxed metadata lead-in */}
                    <div className="flex items-center gap-2 text-xs font-medium text-[#8C5E14] mb-2">
                      <span className="tabular-nums font-semibold">{card.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{card.subtitle}</span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#2A0A10] tracking-tight">
                      {card.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#5E4347] mt-2 leading-relaxed">
                      {card.description}
                    </p>

                    {/* Selectable Signature Menu Items (zero pill clutter; clean interactive menu tiles) */}
                    <div className="mt-5 pt-5 border-t border-[#E5D9C3]">
                      <p className="text-xs font-semibold text-[#4A0E17] mb-3">
                        Signature Offerings (tap items to include in inquiry):
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {card.items.map((item) => {
                          const isSelected = selectedItems.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleItem(card.id, item)}
                              aria-pressed={isSelected}
                              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-md border text-left text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17] ${
                                isSelected
                                  ? 'bg-[#4A0E17] border-[#4A0E17] text-[#FAF5EB] font-medium'
                                  : 'bg-[#FAF5EB]/70 border-[#E5D9C3] text-[#2A0A10] hover:border-[#C9932B]'
                              }`}
                            >
                              <span className="truncate">{item}</span>
                              {isSelected ? (
                                <Check
                                  className="w-4 h-4 text-[#F3D06B] shrink-0"
                                  strokeWidth={2.5}
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="text-[#C9932B] text-xs shrink-0"
                                >
                                  ◆
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Action Row */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine btn-beam inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A0E17]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                    <span>
                      Inquire on WhatsApp
                      {selectedItems.length > 0 ? ` (${selectedItems.length})` : ''}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectCategoryForForm(card.title, selectedItems)}
                    className="text-sm font-semibold text-[#4A0E17] hover:text-[#8C5E14] underline underline-offset-4 py-2 px-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9932B] rounded"
                  >
                    Fill Inquiry Form
                  </button>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
