import React, { useState } from 'react';
import { ChevronDown, Download, ExternalLink, FileCheck2, Phone } from 'lucide-react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { FeeStructureTable } from '../components/FeeStructureTable';
import { INSTITUTION, OFFICIAL_DOCUMENTS } from '../data/ritData';

interface AdmissionsPageProps {
  preselectedCourse?: string;
  onApplyCourse?: (courseName: string) => void;
}

const FAQS = [
  {
    q: 'How do I apply for admission at Rudra Institute of Technology (Session 2026-27)?',
    a: 'Admissions follow the university registration schedules (such as CCSU Registration 2026-27 and AKTU/NCTE counselling norms where applicable). You can submit an Admission Enquiry below or contact the Admission Helpline (+91 9927800201) for step-by-step registration guidance.',
  },
  {
    q: 'Are all courses in the 2026-27 Fee Structure run by RIT Mawana directly?',
    a: 'Most UG and PG programs are conducted under RIT Mawana, while B.Ed. (100 seats) also has a sister unit under GCE Mawana, Law programs (BA LLB, LLB, LLM) are conducted by Rudra College of Law (RCL Mawana), and MBA is listed under RGI Mawana.',
  },
  {
    q: 'Does the MBA annual fee include university examination and registration charges?',
    a: 'Yes. In the supplied 2026-27 Fee Structure, the MBA annual fee (₹51,000) is explicitly marked as including AKTU Exam fees and Registration Fees.',
  },
  {
    q: 'What scholarships or fellowships are notified by the institute?',
    a: 'Official notifications on ritmrt.in list the UG Scholarship "Parishram 2026" and the "Shri Mahendra Singh Rural Fellowship (PG) 2026". Contact the Admission Office for current eligibility and dates.',
  },
];

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  preselectedCourse,
  onApplyCourse,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Masthead */}
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Admissions Portal · Academic Session 2026-27
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Admissions &amp; Fee Structure
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Review verified 2026-27 course-wise fees, sanctioned seat intakes, admission eligibility, required documents, official brochures, and submit an enquiry to the Admission Cell.
          </p>
        </div>

        {/* 1. Fee Structure 2026-27 */}
        <section id="fee-structure">
          <FeeStructureTable onApplyCourse={onApplyCourse} />
        </section>

        {/* 2. Admission Process & Documents */}
        <section id="process" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              Admission Process
            </h2>
            <ol className="space-y-4 text-sm text-[#374151]">
              <li className="border-b border-[#E7E1D3] pb-3">
                <strong className="text-[#0F1F38]">01. Program Selection &amp; Eligibility Verification:</strong> Confirm your qualifying marks (10+2 or Graduation) against the specific course criteria and university norms (CCSU / AKTU / NCTE).
              </li>
              <li className="border-b border-[#E7E1D3] pb-3">
                <strong className="text-[#0F1F38]">02. University Portal &amp; Institutional Registration:</strong> Complete university registration (e.g., CCSU Registration 2026-27) and submit your campus enquiry or visit Room G-01 (Account &amp; Admission Cell, Mon–Sat 9 AM – 5 PM).
              </li>
              <li className="border-b border-[#E7E1D3] pb-3">
                <strong className="text-[#0F1F38]">03. Document Verification &amp; Counselling:</strong> Present original academic certificates and identity records for verification by the Admission Committee.
              </li>
              <li>
                <strong className="text-[#0F1F38]">04. Fee Confirmation &amp; Enrollment:</strong> Confirm the applicable 2026-27 fee schedule directly with the Account Cell and complete Anti-Ragging undertaking norms.
              </li>
            </ol>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#0F1F38]">
              <FileCheck2 className="w-5 h-5 text-[#B68F40]" />
              <h2 className="font-editorial text-2xl font-semibold">Required Documents Checklist</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#374151]">
              <li>· 10th &amp; 12th Marksheets and Pass Certificates (originals &amp; photocopies)</li>
              <li>· Graduation / Provisional Certificate (for PG, LL.B., B.Ed., M.Sc. applicants)</li>
              <li>· Transfer Certificate (TC) / Migration Certificate</li>
              <li>· Character Certificate from last attended institution</li>
              <li>· Caste / Category / Domicile Certificate (where applicable)</li>
              <li>· Government Photo ID (Aadhaar Card) &amp; passport-size photographs</li>
              <li>· University Registration Form &amp; Anti-Ragging Affidavit</li>
            </ul>
          </div>
        </section>

        {/* 3. Brochure & Official PDFs */}
        <section id="brochure" className="bg-[#F2EDE2] border border-[#E2DAC8] rounded-lg p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              Official Brochures &amp; Institutional Documents
            </h2>
            <p className="text-sm text-[#4B5563] mt-1">
              Verified PDF publications hosted directly from the official RIT archive.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {OFFICIAL_DOCUMENTS.map((doc) => (
              <a
                key={doc.title}
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#D8D0C0] rounded-lg p-5 hover:border-[#0F1F38] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-xs text-[#5A6577] font-tabular">{doc.meta}</div>
                  <div className="font-editorial text-xl font-semibold text-[#0F1F38] mt-1">
                    {doc.title}
                  </div>
                  <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">{doc.description}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E2424]">
                  {doc.href.startsWith('http') ? <ExternalLink className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                  <span>Open Document</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* 4. Enquiry Form & FAQs */}
        <section id="enquiry-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <AdmissionEnquiryForm preselectedCourse={preselectedCourse} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38] mb-4">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-[#E7E1D3]">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 text-left text-sm font-semibold text-[#0F1F38]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs text-[#4B5563] leading-relaxed">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#C8A45D] text-xs font-semibold uppercase tracking-wider">
                <Phone className="w-4 h-4" />
                <span>Admission Office Contact</span>
              </div>
              <p className="text-sm text-[#FAF8F3]/85">
                {INSTITUTION.addressLine1}, {INSTITUTION.addressLine2}
              </p>
              <div className="space-y-1 font-tabular text-sm">
                {INSTITUTION.phones.map((p) => (
                  <div key={p.tel}>
                    <a href={`tel:${p.tel}`} className="hover:text-[#C8A45D]">
                      {p.display}
                    </a>
                  </div>
                ))}
              </div>
              <div className="text-xs text-[#EFE2BF]">
                Email: <a href={`mailto:${INSTITUTION.email}`} className="underline">{INSTITUTION.email}</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
