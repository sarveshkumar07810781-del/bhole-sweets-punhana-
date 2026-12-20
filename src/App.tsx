import { useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import {
  InquiryType,
  ReviewsAndInquirySection,
} from './components/ReviewsAndInquirySection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { WeddingCateringBanner } from './components/WeddingCateringBanner';
import { FloatingWhatsAppButton } from './components/Motion';

function mapSpecialtyTitleToInquiryType(title: string): InquiryType {
  if (title.includes('Mithai')) return 'Pure Desi Ghee Mithai Order';
  if (title.includes('Snacks')) return 'Hot Snacks & Chaat Order';
  if (title.includes('Gift')) return 'Shaadi Bhaji & Festive Gift Boxes';
  return 'Wedding & Event Catering';
}

export default function App() {
  const [formPreset, setFormPreset] = useState<{
    category?: InquiryType;
    notes?: string;
    key: number;
  }>({ key: 0 });

  const scrollToInquiryForm = (category: InquiryType, notes?: string) => {
    setFormPreset((prev) => ({
      category,
      notes,
      key: prev.key + 1,
    }));
    const formEl = document.getElementById('inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EB] text-[#2A0A10]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SpecialtiesSection
          onSelectCategoryForForm={(title, selectedItems) => {
            const category = mapSpecialtyTitleToInquiryType(title);
            const notes =
              selectedItems.length > 0
                ? `Interested in ${title}: ${selectedItems.join(', ')}.`
                : `Interested in ${title}.`;
            scrollToInquiryForm(category, notes);
          }}
        />
        <WeddingCateringBanner
          onRequestCateringQuote={() =>
            scrollToInquiryForm(
              'Wedding & Event Catering',
              'Looking for complete wedding catering (customizable menu, live food counters, and bulk Shaadi Bhaji boxes).'
            )
          }
        />
        <ReviewsAndInquirySection
          presetCategory={formPreset.category}
          presetNotes={formPreset.notes}
          presetKey={formPreset.key}
        />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
