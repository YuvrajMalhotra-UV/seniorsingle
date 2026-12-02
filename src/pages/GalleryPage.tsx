import { useMemo, useState } from 'react';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionDivider';
import { useAccessibility } from '../context/AccessibilityContext';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/siteContent';

const CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Tea Gatherings',
  'Music & Poetry',
  'Garden Walks',
];

export function GalleryPage() {
  const { language } = useAccessibility();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxItems = filteredPhotos.map((p) => ({
    id: p.id,
    src: p.src,
    title: p.title[language],
    caption: p.caption[language],
    date: p.date,
  }));

  return (
    <div className="bg-[var(--bg-peach)] py-16 lg:py-24 min-h-[75vh]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={language === 'hi' ? 'फोटो संग्रह' : 'PHOTO GALLERY'}
            eyebrowColor="var(--color-accent)"
            title={language === 'hi' ? 'हमारे सामुदायिक मिलन की तस्वीरें' : 'Moments from Our Gatherings'}
            subtitle={
              language === 'hi'
                ? 'किसी भी फोटो पर क्लिक करके उसे बड़े आकार में देखें। कीबोर्ड से आगे-पीछे जाने के लिए तीर (Arrow) बटन का उपयोग कर सकते हैं।'
                : 'Select any photo to open it in a large viewer with captions and Previous / Next buttons.'
            }
          />
        </Reveal>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label={language === 'hi' ? 'फोटो श्रेणी चुनें' : 'Filter photos by event'}
          className="flex flex-wrap gap-3"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`senior-transition min-h-[56px] px-5 py-2.5 rounded-xl border-2 font-extrabold text-[18px] cursor-pointer ${
                  active
                    ? 'bg-[var(--color-primary)] text-[var(--text-on-primary)] border-[var(--color-primary)] shadow-md'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:border-[var(--color-primary)]'
                }`}
              >
                {cat === 'All' ? (language === 'hi' ? 'सभी फोटो' : 'All Events') : cat}
              </button>
            );
          })}
        </div>

        {/* Large Thumbnail Grid with Scale-In + Hover Zoom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPhotos.map((photo, idx) => (
            <Reveal key={photo.id} variant="scale-in" delayMs={idx * 90}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="senior-card-interactive group w-full text-left rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-[var(--shadow-card)] hover:border-[var(--color-primary)] cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[var(--bg-mint)] overflow-hidden">
                  <SafeImage
                    src={photo.src}
                    alt={photo.caption[language]}
                    className="senior-transition w-full h-full object-cover group-hover:scale-105"
                  />
                </div>
                <div className="p-6 space-y-1.5">
                  <p className="text-[18px] text-[var(--color-primary)] font-extrabold">
                    {photo.category} · {photo.date}
                  </p>
                  <h2 className="text-[22px] font-extrabold text-[var(--text-primary)]">
                    {photo.title[language]}
                  </h2>
                  <p className="text-[18px] text-[var(--text-secondary)]">{photo.caption[language]}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Lightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onSelectIndex={(idx) => setLightboxIndex(idx)}
        />
      </div>
    </div>
  );
}
