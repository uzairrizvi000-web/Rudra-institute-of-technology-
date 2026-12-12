import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/ritData';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      else if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091424]/92 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Campus photograph lightbox"
      onClick={onClose}
    >
      <div className="relative max-w-5xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <div className="w-full flex items-center justify-between text-[#FAF8F3] mb-3">
          <div className="text-xs text-[#C8A45D] font-tabular">
            {activeIndex + 1} / {items.length} · {current.category}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#FAF8F3]/80 hover:text-white hover:bg-white/10 rounded"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative w-full bg-[#0F1F38] rounded-lg overflow-hidden border border-white/15">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="w-full max-h-[74vh] object-contain mx-auto"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#091424]/80 text-white rounded-full hover:bg-[#0F1F38] border border-white/20"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#091424]/80 text-white rounded-full hover:bg-[#0F1F38] border border-white/20"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <p className="mt-3 text-sm text-[#EFE2BF] text-center max-w-2xl">{current.caption}</p>
      </div>
    </div>
  );
};
