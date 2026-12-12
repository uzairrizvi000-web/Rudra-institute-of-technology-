import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CourseItem } from '../data/ritData';
import { formatINR } from '../utils/catalog';

interface CourseModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onApply: (courseName: string) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose, onApply }) => {
  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#091424]/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F3] text-[#131B26] w-full max-w-2xl rounded-lg border border-[#C8A45D]/50 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0F1F38] text-[#FAF8F3] px-6 py-5 flex items-start justify-between gap-4 border-b-2 border-[#C8A45D]">
          <div>
            <div className="text-xs text-[#C8A45D] font-medium">
              {course.category} · {course.level} · {course.institute}
            </div>
            <h2 id="course-modal-title" className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
              {course.name}
            </h2>
            <p className="text-xs text-[#EFE2BF]/80 mt-1">{course.instituteFullName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#FAF8F3]/80 hover:text-white hover:bg-white/10 rounded transition-colors"
            aria-label="Close course details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-[#E2DAC8] pb-5">
            <div>
              <div className="text-xs uppercase tracking-wider text-[#5A6577]">Duration</div>
              <div className="font-semibold text-[#0F1F38] mt-1">{course.duration}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-[#5A6577]">Sanctioned Intake</div>
              <div className="font-tabular font-semibold text-[#0F1F38] mt-1">
                {course.intake !== null ? `${course.intake} Seats` : 'Information will be updated soon.'}
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-[#5A6577]">Annual Fee (2026-27)</div>
              <div className="font-tabular font-semibold text-[#14532D] mt-1">
                {course.annualFee !== null ? formatINR(course.annualFee) : 'Information will be updated soon.'}
              </div>
              {course.feeNote && <div className="text-[11px] text-[#5A6577] mt-0.5">{course.feeNote}</div>}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F38] mb-2">
              Program Overview
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed">{course.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F38] mb-2">
              Verified Eligibility Criteria
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed bg-white border border-[#E2DAC8] rounded p-3.5">
              {course.eligibility}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F38] mb-2">
              Key Academic Highlights
            </h3>
            <ul className="space-y-1.5 text-sm text-[#374151]">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="text-[#C8A45D] font-bold" aria-hidden="true">·</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F2EDE2] border-t border-[#E2DAC8] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#374151] hover:text-[#0F1F38]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onApply(course.shortName);
            }}
            className="px-5 py-2.5 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors"
          >
            Apply / Enquire for {course.shortName}
          </button>
        </div>
      </div>
    </div>
  );
};
