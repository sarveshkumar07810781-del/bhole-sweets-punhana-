import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brandData';

export function HeritageEmblem({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" stroke="#E5B94E" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="14.5" stroke="#C9932B" strokeWidth="0.8" strokeDasharray="2 2" />
      <path
        d="M20 8L23.2 14.5L30 15.6L25 20.4L26.2 27.2L20 24L13.8 27.2L15 20.4L10 15.6L16.8 14.5L20 8Z"
        stroke="#E5B94E"
        strokeWidth="1.3"
        fill="#C9932B"
        fillOpacity="0.22"
      />
      <circle cx="20" cy="19.5" r="2.2" fill="#F3D06B" />
    </svg>
  );
}

export function Navbar() {
  const navLinks = [
    { label: 'Specialties', href: '#specialties' },
    { label: 'Catering', href: '#catering' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit Us', href: '#visit' },
  ];

  const whatsappHref = buildWhatsAppUrl(
    'Namaste Bhole Sweets & Caterers! I would like to place an order or inquire about your menu.'
  );

  return (
    <header className="sticky top-0 z-50 bg-[#32070E]/95 backdrop-blur-md border-b border-[#C9932B]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Traditional Gold Emblem & Single-Line Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B94E] rounded"
        >
          <HeritageEmblem className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display font-semibold text-[#F3D06B] tracking-[0.05em] text-[11px] sm:text-xs xl:text-sm whitespace-nowrap truncate max-w-[205px] sm:max-w-none">
            {BRAND.shortEmblem}
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FAF5EB]/85"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#F3D06B] hover:border-[#E5B94E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B94E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Green WhatsApp Action */}
        <div className="flex items-center shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-lg bg-[#1F8A4C] hover:bg-[#176E3B] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
