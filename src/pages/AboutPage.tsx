import React from 'react';
import { INSTITUTION, SISTER_BRANCHES, SPORTS_MEDALISTS } from '../data/ritData';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Masthead */}
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Institutional Heritage · Est. {INSTITUTION.established}
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            About Rudra Institute of Technology
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Founded in 2010 by educationist Dr. Somendra Tomar, Rudra Institute of Technology (RIT), Mawana Khurd, Meerut combines foundational Indian values with contemporary academic and scientific training.
          </p>
        </div>

        {/* History & Geography */}
        <section id="history" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              History &amp; Educational Philosophy
            </h2>
            <p className="text-base text-[#374151] leading-relaxed">
              Rudra Institute of Technology was established in 2010 under the aegis of the Neelkanth Educational Trust with the mission of making higher education accessible to deserving students across rural and urban Western Uttar Pradesh, bridging barriers of distance and affordability.
            </p>
            <p className="text-base text-[#374151] leading-relaxed">
              Located along NH-119 (NH-34) at Mawana Khurd — roughly 18 km from Meerut City and 16 km from historic Hastinapur, at {INSTITUTION.coordinates} ({INSTITUTION.elevation}) — the campus offers a calm, pollution-free academic setting.
            </p>
            <blockquote className="py-5 border-y border-[#D8D0C0] font-editorial italic text-2xl text-[#0F1F38]">
              “The primary aim of education is the manifestation of perfection already present in man and woman.”
              <footer className="text-xs font-sans not-italic text-[#5A6577] mt-2">
                — Swami Vivekananda (Institutional Inspiration cited by RIT)
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
            <img
              src="/images/official/s-13.jpg"
              alt="Faculty of Rudra Institute of Technology at the Mawana Khurd campus"
              referrerPolicy="no-referrer"
              className="w-full h-64 object-cover"
            />
            <div className="p-4 text-xs text-[#4B5563]">
              Academic Faculty Cohort at Rudra Institute of Technology, Mawana Khurd
            </div>
          </div>
        </section>

        {/* Vision, Mission, Belief & Core Values */}
        <section id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-8">
            <div className="text-xs uppercase tracking-widest text-[#C8A45D]">Institutional Vision</div>
            <h2 className="font-editorial text-3xl font-semibold mt-2 text-white">Vision</h2>
            <p className="mt-3 text-base text-[#FAF8F3]/85 leading-relaxed">
              Educate, train, and develop the truest potential of each and every student and mould them into worthy citizens of the future, capable of taking on life’s challenges head-on and contributing toward building a better, prosperous India.
            </p>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg p-8">
            <div className="text-xs uppercase tracking-widest text-[#9E2424]">Institutional Mission</div>
            <h2 className="font-editorial text-3xl font-semibold mt-2 text-[#0F1F38]">Mission</h2>
            <p className="mt-3 text-base text-[#374151] leading-relaxed">
              To remain at the forefront in the region as an outstanding institution, imparting value-based education with sound practical exposure to a competitive world full of opportunities.
            </p>
          </div>
        </section>

        <section className="bg-[#F2EDE2] border border-[#E2DAC8] rounded-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-widest text-[#9E2424] font-semibold">Our Belief</div>
              <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-1">
                ‘Atmanam Vidhi’ — Discovering Your Sacred Self
              </h3>
              <p className="mt-3 text-sm text-[#374151] leading-relaxed">
                Through yoga, meditation, sports, and disciplined academic routines, RIT cultivates self-awareness, self-regulation, self-motivation, and selflessness as stepping stones toward enlightened citizenship.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                { title: 'Student Success & Completion', desc: 'Creating an environment where students attain academic and personal goals.' },
                { title: 'Academic Excellence', desc: 'Upholding high standards of integrity and rigorous performance.' },
                { title: 'Collaboration & Diversity', desc: 'Welcoming diverse learners and partnering with regional communities.' },
                { title: 'Lifelong Learning & Technology', desc: 'Promoting continuous skill growth and ICT-enabled instruction.' },
              ].map((val) => (
                <div key={val.title} className="bg-white border border-[#D8D0C0] rounded p-4">
                  <div className="font-semibold text-[#0F1F38]">{val.title}</div>
                  <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Governance */}
        <section id="leadership" className="space-y-8">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Leadership &amp; Governance
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38] mt-1">
              Institutional Leadership Desks
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src="/images/official/chairman.jpg"
                  alt="Dr. Somendra Tomar, Founder and Chairman"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover object-top border border-[#C8A45D]"
                />
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Dr. Somendra Tomar</h3>
                  <div className="text-xs text-[#9E2424] font-medium">Founder &amp; Chairman</div>
                </div>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                “Our focus is to instill professional, moral, and intellectual values in the youth. Learning should be based on doing things and not merely knowing things — connecting classroom theory with real life and industry.”
              </p>
            </article>

            <article className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Dr. Anuprita Sharma</h3>
                <div className="text-xs text-[#9E2424] font-medium">Principal (Verified on Official Inauguration Plaque, Dec 2021)</div>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                “Education does not mean providing answers; it means equipping the pupil with the means to find the answers within themselves — empowering every student with physical, mental, emotional, and spiritual fitness.”
              </p>
            </article>

            <article className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-4">
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">Executive Director’s Desk</h3>
                <div className="text-xs text-[#5A6577] font-medium">Current Officeholder Name: Information will be updated soon.</div>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                “Inspired by our motto ‘always aim high’, our institution strives to impart academic excellence, a sense of duty, discipline, and humanitarian values with the active cooperation of parents and faculty.”
              </p>
            </article>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mb-3">
              Statutory &amp; Academic Governance Bodies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-[#374151]">
              {[
                'Board of Management',
                'Planning and Monitoring Board',
                'Academic Advisory Council',
                'Internal Quality Assurance Cell (IQAC)',
                'Research & Development Committee',
                'Anti-Ragging & Grievance Committees',
              ].map((body) => (
                <div key={body} className="px-4 py-3 bg-[#FAF8F3] border border-[#E2DAC8] rounded font-medium text-[#0F1F38]">
                  {body}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones & Sister Branches Distinction */}
        <section id="milestones" className="space-y-8">
          <div>
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Verified Records &amp; Institutional Structure
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38] mt-1">
              Sports Milestones &amp; Rudra Group Distinction
            </h2>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
            <div className="px-6 py-4 bg-[#0F1F38] text-[#FAF8F3]">
              <h3 className="font-editorial text-xl font-semibold">
                Verified Athletics &amp; CCSU Championship Medalists (ritmrt.in/rudra-milestones.html)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#F2EDE2] text-[#0F1F38] text-xs uppercase tracking-wider">
                    <th className="py-3 px-4">Student Athlete</th>
                    <th className="py-3 px-4">Program</th>
                    <th className="py-3 px-4">Discipline / Event</th>
                    <th className="py-3 px-4">Medal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7E1D3]">
                  {SPORTS_MEDALISTS.map((m) => (
                    <tr key={`${m.name}-${m.event}`}>
                      <td className="py-2.5 px-4 font-medium text-[#0F1F38]">{m.name}</td>
                      <td className="py-2.5 px-4 text-[#4B5563]">{m.course}</td>
                      <td className="py-2.5 px-4 text-[#374151]">{m.event}</td>
                      <td className="py-2.5 px-4 font-semibold text-[#9E2424]">{m.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6">
            <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
              Distinguishing RIT Mawana from Sister Group Institutions
            </h3>
            <p className="text-sm text-[#4B5563] mt-1 mb-5">
              Rudra Institute of Technology (RIT Mawana) is the flagship institute within the broader Rudra Group of Institutions. Law, Pharmacy, Nursing, and certain Education programs operate under dedicated sister institutions listed on ritmrt.in:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {SISTER_BRANCHES.map((b) => (
                <div key={b.name} className="p-3.5 bg-[#FAF8F3] border border-[#E2DAC8] rounded flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-[#0F1F38]">{b.name}</div>
                    <div className="text-xs text-[#4B5563] mt-0.5">{b.role}</div>
                  </div>
                  <span className="text-[11px] font-tabular font-semibold text-[#9E2424] shrink-0">
                    {b.code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
