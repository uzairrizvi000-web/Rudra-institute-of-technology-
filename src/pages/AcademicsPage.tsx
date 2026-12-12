import React from 'react';
import { ArrowRight, ExternalLink, FileText } from 'lucide-react';
import type { PageRoute } from '../components/Navbar';

interface AcademicsPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const DEPARTMENTS = [
  {
    name: 'Department of Life Science',
    description:
      'Explores animals, plants, microorganisms, biochemistry, molecular biology, and applied genetics, backed by dedicated Masters laboratories and a Central Instrumentation Facility (CIF).',
    programs: ['B.Sc. (Biology)', 'B.Sc. (Mathematics)', 'M.Sc. Botany', 'M.Sc. Zoology'],
  },
  {
    name: 'Department of Microbiology & Biotechnology',
    description:
      'Focuses on microbial life cycles, recombinant technology, pharmaceuticals, bio-pharmaceuticals, diagnostics, and environmental biotechnology.',
    programs: ['B.Sc. Microbiology', 'B.Sc. Biotechnology', 'M.Sc. Microbiology', 'M.Sc. Biotechnology'],
  },
  {
    name: 'Department of Agriculture',
    description:
      'Combines plant science, agricultural marketing, and rural field exposure with an on-campus research farm, vermicompost organic unit, and experimental crop blocks (wheat, mustard, barley, vegetables, flowers).',
    programs: ['B.Sc. Agriculture (Hons.)', 'M.Sc. Agronomy', 'M.Sc. Horticulture', 'M.Sc. Animal Husbandry & Dairy Science'],
  },
  {
    name: 'Department of Computer Science & Management',
    description:
      'Prepares students in computing, database systems, business administration, commerce, and postgraduate management specializations.',
    programs: ['BCA', 'B.Sc. Computer Science', 'BBA', 'B.Com.', 'M.Com.', 'MBA (RGI Mawana)'],
  },
  {
    name: 'Department of Education & Library Science',
    description:
      'NCTE-aligned teacher training and professional information science programs focusing on modern pedagogical techniques and digital cataloguing.',
    programs: ['B.Ed. (RIT / GCE)', 'D.El.Ed.', 'B.LI.Sc.', 'M.LI.Sc.'],
  },
  {
    name: 'Department of Humanities, Home Science & Physical Education',
    description:
      'Spans 13+ B.A. subjects, five M.A. specializations, Fine Arts, Journalism & Mass Communication, Nutrition & Home Science, and Sports Sciences.',
    programs: ['B.A.', 'M.A. (5 disciplines)', 'BFA', 'BAJMC / MAJMC', 'B.Sc. / M.Sc. Home Science', 'BPES / MPES'],
  },
];

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="border-b border-[#D8D0C0] pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
              Curriculum &amp; Pedagogy
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
              Academics at RIT Mawana
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
              Academic instruction at RIT combines foundational theory with laboratory practice, fieldwork, and co-curricular reflection aligned with Chaudhary Charan Singh University (CCSU), AKTU, and NCTE norms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors shrink-0"
          >
            <span>Open Course Directory</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Overview & Teaching Methodology */}
        <section id="overview" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              Teaching Methodology &amp; Academic Cells
            </h2>
            <p className="text-base text-[#374151] leading-relaxed">
              Students at RIT are trained to learn through questioning, structured problem-solving, and creative analysis rather than memorizing isolated facts. This sharpens analytical judgement for workplace and research settings.
            </p>
            <p className="text-base text-[#374151] leading-relaxed">
              The <strong>Academic Cell</strong> oversees syllabus alignment and internal sessional examinations, while <strong>Institutional Information Services (IIS)</strong> consolidates day-to-day academic records. Courses are supported by Google Classroom e-content, PDFs, and smart classrooms.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-4">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
              Affiliating &amp; Statutory Frameworks
            </h3>
            <ul className="space-y-3 text-sm text-[#374151]">
              <li className="border-b border-[#E7E1D3] pb-2">
                <strong>Chaudhary Charan Singh University (CCSU), Meerut</strong> — Primary affiliating university for UG &amp; PG Science, Arts, Commerce, Agriculture, Home Science, and Physical Education degrees.
              </li>
              <li className="border-b border-[#E7E1D3] pb-2">
                <strong>Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow</strong> — MBA &amp; technical circulars/affiliations.
              </li>
              <li>
                <strong>NCTE &amp; Statutory Councils</strong> — Teacher Education (B.Ed. / D.El.Ed.) and sister-college Bar Council / Pharmacy norms.
              </li>
            </ul>
          </div>
        </section>

        {/* Academic Divisions & Departments */}
        <section id="departments" className="space-y-6">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Academic Departments
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38] mt-1">
              Departments &amp; Teaching Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEPARTMENTS.map((dept) => (
              <article key={dept.name} className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-3">
                <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">{dept.name}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{dept.description}</p>
                <div className="pt-2 border-t border-[#E7E1D3] text-xs text-[#0F1F38] font-medium">
                  Programs: {dept.programs.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Calendar, Regulations & Academic Advisory Council */}
        <section id="regulations" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-3">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Academic Calendar</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Academic schedules follow the annual and NEP semester calendars issued by CCSU Meerut and AKTU Lucknow. For session 2026-27 registration and sessional dates, check News &amp; Circulars or the official university portals.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="text-xs font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
            >
              View Latest Exam &amp; Calendar Notices →
            </button>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-3">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Academic Regulations</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Official institutional ordinances governing attendance, laboratory discipline, internal assessment, and examination procedures are published in the RIT Regulations document.
            </p>
            <a
              href="/docs/RIT-REGULATION.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download RIT Regulations (PDF)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-3">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Academic Advisory Council</h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              The Academic Advisory Council reviews curriculum alignment, co-curricular workshops, and industry relevance alongside the IQAC Cell. Detailed member roster for the current term: Information will be updated soon.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
