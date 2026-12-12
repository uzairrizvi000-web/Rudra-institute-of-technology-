import React from 'react';
import { ExternalLink, FileText, HeartHandshake, ShieldAlert, Sparkles } from 'lucide-react';

export const StudentLifePage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Student Section · Holistic Development
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Student Life, Wellness &amp; Campus Conduct
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            At RIT, student life balances academic discipline with cultural festivals, sports championships, community outreach, and dedicated mental and physical wellness support.
          </p>
        </div>

        {/* Campus Activities & Events */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <article className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
            <img
              src="/images/official/s-15.jpg"
              alt="Community nutrition outreach by RIT Home Science students"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-2">
              <div className="text-xs text-[#5A6577]">Community Outreach</div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
                Social Sensitivity &amp; Rural Outreach
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Students participate in nutrition camps at Anganwadi centres, Kisan Goshthi agricultural outreach, Balika Diwas, and community awareness drives.
              </p>
            </div>
          </article>

          <article className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
            <img
              src="/images/official/event-1.jpg"
              alt="Cultural and institutional ceremony at RIT Mawana"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-2">
              <div className="text-xs text-[#5A6577]">Cultural &amp; Academic Events</div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
                Clubs, Seminars &amp; Cultural Heritage
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Annual campus events include Management Fresher “Dharohar”, Rudra Vastrotsav, International Yoga Day, National Technology Day, Science Workshops, and Investiture Ceremonies.
              </p>
            </div>
          </article>

          <article className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
            <img
              src="/images/official/s-10.jpg"
              alt="Morning campus assembly of RIT students"
              referrerPolicy="no-referrer"
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-2">
              <div className="text-xs text-[#5A6577]">Discipline &amp; Athletics</div>
              <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
                Yoga, Meditation &amp; Athletics
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Daily discipline, inter-collegiate sports training (archery, boxing, hurdles, cricket, badminton), and yoga practices build resilience and camaraderie.
              </p>
            </div>
          </article>
        </section>

        {/* Student Wellness Centre & Anti-Ragging */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#0F1F38]">
              <HeartHandshake className="w-5 h-5 text-[#B68F40]" />
              <h2 className="font-editorial text-3xl font-semibold">Student Wellness Centre</h2>
            </div>
            <p className="text-sm text-[#374151] leading-relaxed">
              The Student Wellness Centre provides confidential academic, peer, and personal counselling. Staff are bound by strict privacy ethics: no information is shared with third parties without signed consent unless legally mandated.
            </p>
            <ul className="space-y-1.5 text-sm text-[#4B5563]">
              <li>· Helping students realize they are supported and never alone</li>
              <li>· Providing a structured safety net for emotional and academic wellbeing</li>
              <li>· Encouraging healthy communication and self-confidence</li>
            </ul>
          </div>

          <div className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#C8A45D]">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="font-editorial text-3xl font-semibold text-white">
                Zero-Tolerance Anti-Ragging Policy
              </h2>
            </div>
            <p className="text-sm text-[#FAF8F3]/85 leading-relaxed">
              Bound by Hon’ble Supreme Court directions (Vishwa Jagriti Mission norms) and UGC guidelines, RIT enforces strict anti-ragging compliance through an active Anti-Ragging Committee, Internal Complaint Committee, and Grievance Redressal mechanism.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://antiragging.in/affidavit_registration_disclaimer.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C8A45D] text-[#091424] rounded hover:bg-[#DFBE78] transition-colors"
              >
                <span>UGC Anti-Ragging Affidavit Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.ritmrt.in/pdf/studemt-handbook.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-white/30 text-white rounded hover:bg-white/10 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Official Student Handbook PDF</span>
              </a>
            </div>
          </div>
        </section>

        {/* Code of Conduct Summary */}
        <section className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#0F1F38]">
            <Sparkles className="w-5 h-5 text-[#B68F40]" />
            <h2 className="font-editorial text-3xl font-semibold">Code of Conduct Highlights</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#374151]">
            <div className="p-4 bg-[#FAF8F3] border border-[#E2DAC8] rounded">
              Students must uphold institutional rules, maintain laboratory and classroom equipment responsibly, and never use laboratories without teacher supervision.
            </div>
            <div className="p-4 bg-[#FAF8F3] border border-[#E2DAC8] rounded">
              Conservation of electricity and water is mandatory — lights and fans must be switched off when vacating classrooms and laboratories.
            </div>
            <div className="p-4 bg-[#FAF8F3] border border-[#E2DAC8] rounded">
              Associations, guest lectures, debates, excursions, or fundraising require prior written approval from the Principal.
            </div>
            <div className="p-4 bg-[#FAF8F3] border border-[#E2DAC8] rounded">
              Detailed policies and disciplinary procedures are published in the official RIT Student Handbook and Academic Regulations.
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
