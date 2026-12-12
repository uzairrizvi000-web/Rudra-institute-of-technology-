import React, { useMemo, useState } from 'react';
import { OFFICIAL_GALLERY, type GalleryItem } from '../data/ritData';

interface GalleryPageProps {
  onOpenGalleryAt: (items: GalleryItem[], index: number) => void;
}

const GALLERY_CATS: Array<GalleryItem['category'] | 'All'> = [
  'All',
  'Campus',
  'Academics',
  'Sports',
  'Events',
  'Sustainability',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenGalleryAt }) => {
  const [category, setCategory] = useState<GalleryItem['category'] | 'All'>('All');

  const items = useMemo(
    () => (category === 'All' ? OFFICIAL_GALLERY : OFFICIAL_GALLERY.filter((g) => g.category === category)),
    [category]
  );

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Authentic Institutional Photography · ritmrt.in Archive
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Campus Photo Gallery
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Genuine campus photographs documenting academic blocks, faculty cohorts, sports facilities, seminars, student outreach, and solar infrastructure at RIT Mawana Khurd.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
          {GALLERY_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold rounded transition-colors ${
                category === cat
                  ? 'bg-[#0F1F38] text-[#EFE2BF]'
                  : 'bg-white border border-[#D8D0C0] text-[#374151] hover:border-[#0F1F38]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenGalleryAt(items, index)}
              className="break-inside-avoid w-full text-left bg-white border border-[#D8D0C0] rounded-lg overflow-hidden group hover:border-[#0F1F38] transition-colors block"
            >
              <div className="overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] uppercase tracking-wider text-[#9E2424] font-semibold">
                  {item.category}
                </div>
                <div className="text-sm font-medium text-[#0F1F38] mt-1">{item.caption}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
