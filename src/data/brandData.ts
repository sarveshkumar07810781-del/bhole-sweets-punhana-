export const BRAND = {
  name: 'Bhole Sweets & Caterers',
  shortEmblem: 'BHOLE SWEETS & CATERERS — EST. 1970',
  estYear: '1970',
  rating: '4.4',
  phoneDisplay: '01169269214',
  phoneRaw: '01169269214',
  whatsappDisplay: '+91 98126 72542',
  whatsappRaw: '919812672542',
  whatsappBase: 'https://wa.me/919812672542',
  address: 'Jamalgarh Road, Near Sabji Mandi, Punhana, District Nuh, Haryana',
  timings: '7:00 AM – 10:30 PM',
  timingsNote: 'Open All 7 Days',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return BRAND.whatsappBase;
  }
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export interface SpecialtyCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
  inquiryPreset: string;
}

export const SPECIALTIES: SpecialtyCategory[] = [
  {
    id: 'mithai',
    number: '01',
    title: 'Pure Desi Ghee Mithai',
    subtitle: 'Prepared Fresh Daily in Traditional Halwai Kadhai',
    description:
      'Crafted using pure desi ghee, saffron strands, and hand-picked dry fruits following recipes perfected in Punhana since 1970.',
    image: '/src/assets/images/card_desi_ghee_mithai_1797582865035.jpg',
    imageAlt:
      'Pure Desi Ghee Mithai platter featuring Kaju Katli, Motichoor Laddu, Milk Cake, and Gulab Jamun',
    items: ['Kaju Katli', 'Motichoor Laddu', 'Milk Cake', 'Gulab Jamun', 'Rasmalai'],
    inquiryPreset:
      'Namaste Bhole Sweets & Caterers! I would like to order Pure Desi Ghee Mithai (Kaju Katli / Motichoor Laddu / Milk Cake / Gulab Jamun / Rasmalai). Please share availability and rates.',
  },
  {
    id: 'snacks',
    number: '02',
    title: 'Hot Snacks & Chaat',
    subtitle: 'Crisp Morning Nashta & Evening Family Chaat',
    description:
      'Served piping hot from morning till night with house-ground spice blends, tangy tamarind chutney, and fresh mint curd.',
    image: '/src/assets/images/card_hot_snacks_chaat_1797582863133.jpg',
    imageAlt:
      'Freshly fried Samosa, Khasta Kachori, Dhokla, Chole Bhature, and Dahi Bhalla with chutneys',
    items: ['Samosa', 'Kachori', 'Dhokla', 'Chole Bhature', 'Dahi Bhalla'],
    inquiryPreset:
      'Namaste Bhole Sweets & Caterers! I would like to order Hot Snacks & Chaat (Samosa / Kachori / Dhokla / Chole Bhature / Dahi Bhalla). Please share parcel details.',
  },
  {
    id: 'gift-boxes',
    number: '03',
    title: 'Wedding & Festive Gift Boxes',
    subtitle: 'Shaadi Bhaji Boxes & Dry Fruit Hampers',
    description:
      'Custom-packed royal velvet and gold-embossed boxes tailored for weddings, engagements, Diwali, and family celebrations.',
    image: '/src/assets/images/card_wedding_gift_boxes_1797582865532.jpg',
    imageAlt:
      'Royal maroon and gold embossed Shaadi Bhaji gift boxes and dry fruit hampers',
    items: [
      'Shaadi Bhaji Boxes',
      'Dry Fruit Hampers',
      'Custom Assorted Mithai Boxes',
      'Bulk Wedding Packaging',
    ],
    inquiryPreset:
      'Namaste Bhole Sweets & Caterers! I would like to inquire about bulk Wedding Shaadi Bhaji Boxes & Dry Fruit Hampers. Please share box sizes and pricing.',
  },
  {
    id: 'catering',
    number: '04',
    title: 'Royal Outdoor Catering',
    subtitle: 'Complete Wedding, Haldi & Event Food Management',
    description:
      'End-to-end royal hospitality with veteran halwais, gleaming copper chafing counters, live food stations, and disciplined service.',
    image: '/src/assets/images/card_royal_catering_1797582865193.jpg',
    imageAlt:
      'Royal Indian wedding outdoor catering buffet with copper chafing vessels and live chaat station',
    items: [
      'Complete Wedding Catering',
      'Haldi & Mehndi Functions',
      'Live Chaat & Jalebi Counters',
      'Full Event Food Management',
    ],
    inquiryPreset:
      'Namaste Bhole Sweets & Caterers! I would like to inquire about Royal Outdoor Catering for an upcoming Wedding / Haldi / Family Event.',
  },
];

export interface CateringHighlight {
  title: string;
  detail: string;
}

export const CATERING_HIGHLIGHTS: CateringHighlight[] = [
  {
    title: 'Customizable Regional Menus',
    detail:
      'Tailored vegetarian feasts spanning traditional North Indian, Rajasthani, and heritage halwai delicacies for 100 to 3,000+ guests.',
  },
  {
    title: 'Live Food Counters',
    detail:
      'On-site sizzling Chaat corners, crisp Desi Ghee Jalebi, live Tandoor breads, and freshly brewed Kulhad Chai stations.',
  },
  {
    title: 'Bulk Shaadi Bhaji Box Orders',
    detail:
      'Uniformly packed, fresh-sealed mithai and dry fruit boxes in custom family monogrammed packaging ready for guest distribution.',
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  occasion: string;
  rating: number;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Kumar Aggarwal',
    location: 'Punhana, District Nuh',
    occasion: 'Daughter’s Wedding Catering & Shaadi Bhaji',
    rating: 5,
    quote:
      'We booked Bhole Sweets & Caterers for 800 guests and 250 Shaadi Bhaji boxes. Every guest praised the pure desi ghee Motichoor Laddu and live chaat counter. Punctual, hygienic, and unmatched taste in the area.',
  },
  {
    id: 'rev-2',
    author: 'Meena Sharma',
    location: 'Near Sabji Mandi, Punhana',
    occasion: 'Festive Mithai & Family Snacks',
    rating: 4,
    quote:
      'Our family has been buying Milk Cake, Kaju Katli, and morning Kachori from their Jamalgarh Road shop for over twenty years. The quality of ghee and freshness has remained consistent since day one.',
  },
  {
    id: 'rev-3',
    author: 'Haji Mohammad Ilyas',
    location: 'Pinangwan Road, Nuh',
    occasion: 'Bulk Dry Fruit Hampers & Reception Feast',
    rating: 5,
    quote:
      'Their team handled our entire family reception menu seamlessly. The Gulab Jamun and Rasmalai were unforgettable, and the custom dry fruit gift hampers looked genuinely royal.',
  },
];
