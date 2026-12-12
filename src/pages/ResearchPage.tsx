import React from 'react';
import { Award, BookMarked, Download, ExternalLink, FlaskConical, ShieldCheck } from 'lucide-react';

export const ResearchPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="border-b border-[#D8D0C0] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
              Research &amp; Development Cell · IQAC
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
              Research &amp; Innovation
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
              Dedicated to cultivating academic inquiry across Basic &amp; Applied Sciences, Biotechnology, Agriculture, Management Studies, Education, and Constitutional Studies.
            </p>
          </div>
          <a
            href="/docs/RESEARCH-POLICY.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download Research Policy PDF</span>
          </a>
        </div>

        {/* Research Committee & Policy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#0F1F38]">
              <FlaskConical className="w-5 h-5 text-[#B68F40]" />
              <h2 className="font-editorial text-3xl font-semibold">Research &amp; Development Cell</h2>
            </div>
            <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
              The institutionalized <strong>Research Committee</strong> enhances RIT’s scholarly profile through faculty and student workshops, experimental instrument seminars, and interdisciplinary problem-solving.
            </p>
            <ul className="space-y-2.5 text-sm text-[#374151] pt-2">
              <li>· Motivating faculty and scholars to engage with emerging scientific and social questions.</li>
              <li>· Upgrading pedagogies and course materials by integrating active research insights.</li>
              <li>· Supporting sponsored research proposals funded by external public or private agencies.</li>
              <li>· Hosting analytical instrumentation workshops (such as the Science &amp; Agriculture experimental science workshop).</li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#C8A45D]">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-editorial text-3xl font-semibold text-white">IQAC Cell</h2>
            </div>
            <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
              The <strong>Internal Quality Assurance Cell (IQAC)</strong> operates along NAAC quality guidelines as an internal mechanism for quality sustenance, best-practice dissemination, and preparation of the Annual Quality Assurance Report (AQAR).
            </p>
            <ul className="space-y-2 text-xs text-[#EFE2BF]/90 pt-2">
              <li>· Nodal agency coordinating institutional quality enhancement</li>
              <li>· Institutionalizing measurable academic &amp; administrative benchmarks</li>
              <li>· Structured feedback collection from students, alumni, faculty, and non-teaching staff</li>
            </ul>
          </div>
        </section>

        {/* Academic Research, Patents, Collaborations, Recent Studies */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: BookMarked,
              title: 'Academic & Sponsored Research',
              body: 'Covers faculty-guided departmental projects and externally funded sponsored research aligned with the official RIT Research Policy.',
              note: 'Detailed grant ledger: Information will be updated soon.',
            },
            {
              icon: Award,
              title: 'Patents Registry',
              body: 'Institutional patent filings and intellectual property records coordinated with the Innovation Cell (IIC).',
              note: 'Verified patent filing numbers: Information will be updated soon.',
            },
            {
              icon: ExternalLink,
              title: 'Collaborations & MoUs',
              body: 'Academic seminars, agricultural outreach, and corporate skill collaborations documented via ritmrt.in.',
              note: 'Full MoU partner directory: Information will be updated soon.',
            },
            {
              icon: FlaskConical,
              title: 'Recent Studies',
              body: 'Experimental work across Life Sciences, Microbiology, Biotechnology, Agronomy, and Home Science Nutrition.',
              note: 'Annual publication archive: Information will be updated soon.',
            },
          ].map((card) => (
            <article key={card.title} className="bg-white border border-[#D8D0C0] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <card.icon className="w-5 h-5 text-[#B68F40] mb-3" />
                <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">{card.title}</h3>
                <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">{card.body}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E1D3] text-xs text-[#5A6577] italic">
                {card.note}
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};
