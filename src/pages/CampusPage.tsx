import React from 'react';
import { BookOpen, Cpu, Dumbbell, FlaskConical, Landmark, Leaf, Sun, Utensils } from 'lucide-react';

export const CampusPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            NH-119, Mawana Khurd, Meerut
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Campus &amp; Infrastructure
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            A calm, landscaped campus uniting smart classrooms, specialized scientific laboratories, a digital Central Library, indoor sports halls, and solar sustainability infrastructure.
          </p>
        </div>

        {/* Academic Blocks & IT Infrastructure */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-[#D8D0C0] bg-white flex flex-col">
            <img
              src="/images/official/campus-1.jpg"
              alt="Main Academic Building facade at Rudra Institute of Technology"
              referrerPolicy="no-referrer"
              className="w-full h-72 lg:h-full object-cover"
            />
            <div className="p-3.5 text-xs text-[#4B5563] border-t border-[#E7E1D3]">
              Main Academic Block — Administrative Cells, Smart Classrooms &amp; Account Cell (Room G-01)
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0F1F38]">
                <Cpu className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold">IT &amp; Smart Classrooms</h2>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                The campus is equipped with <strong>50+ ICT-enabled classrooms</strong> and <strong>20+ smart classrooms</strong> with audio systems and smart projectors, supported by campus-wide Wi-Fi, high-speed internet, interactive teaching boxes, and Google Classroom e-learning workflows.
              </p>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0F1F38]">
                <BookOpen className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold">Central Library</h2>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                Housing curated collections of textbooks, reference volumes, national and international journals across Mathematics, Sciences, Biotechnology, Humanities, Education, Management, and Legal Studies, alongside a videoconferencing facility and SWAYAM Government of India e-learning resources.
              </p>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0F1F38]">
                <Landmark className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold">Auditorium &amp; Conference Hall</h2>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                An air-conditioned indoor auditorium seating <strong>250+ participants</strong> with acoustic deployment and AV projection, complemented by an oval Conference Hall with individual delegate microphones for national and international seminars.
              </p>
            </div>
          </div>
        </section>

        {/* Laboratories */}
        <section className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-[#B68F40]" />
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              Specialized Academic &amp; Research Laboratories
            </h2>
          </div>
          <p className="text-sm text-[#4B5563] max-w-3xl leading-relaxed">
            Dedicated departmental laboratories supervised by qualified faculty ensure disciplined hands-on scientific experimentation. Pharmacy-specific labs serve the sister Rudra College of Pharmacy unit on campus.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
            {[
              'Physics Laboratory',
              'Chemistry Laboratory',
              'Botany Laboratory',
              'Zoology Laboratory',
              'Biotechnology Laboratory',
              'Microbiology Laboratory',
              'Computer & IT Laboratories',
              'Central Instrumentation Facility (CIF)',
              'Agriculture Research Field & Vermicompost Unit',
              'Pharmacology & Pharmaceutics Labs (Sister Pharmacy Unit)',
              'Pharmacognosy & Analysis Labs (Sister Pharmacy Unit)',
              'Crafts & Home Science Studio Labs',
            ].map((lab) => (
              <div key={lab} className="p-3.5 bg-[#FAF8F3] border border-[#E2DAC8] rounded font-medium text-[#0F1F38]">
                {lab}
              </div>
            ))}
          </div>
        </section>

        {/* Sports, Gymnasium & Cafeteria */}
        <section id="sports" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#0F1F38]">
                <Dumbbell className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold">Sports Complex &amp; Gymnasium</h2>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                Dedicated courts and grounds foster both competitive athletics and everyday student fitness:
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold text-[#0F1F38]">
                {[
                  'Indoor Badminton Court',
                  'Cricket Ground & Athletics Track',
                  'Basketball Court',
                  'Volleyball Court',
                  'Table Tennis Arena',
                  'In-House Advanced Gymnasium',
                ].map((s) => (
                  <div key={s} className="px-3 py-2 bg-[#FAF8F3] border border-[#E2DAC8] rounded">
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#0F1F38]">
                <Utensils className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold">Campus Cafeteria</h2>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                Accommodating <strong>100+ students</strong>, the RIT cafeteria adheres to strict hygiene standards and offers wholesome meals and multi-cuisine refreshments for students and faculty.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
              <img
                src="/images/official/campus-7.jpg"
                alt="Indoor Badminton Hall at RIT Mawana"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
              <div className="p-3 text-xs text-[#4B5563]">Indoor Badminton Court</div>
            </div>
            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
              <img
                src="/images/official/solar-1.jpg"
                alt="Solar power panels installed across Rudra Group campus"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
              <div className="p-3 text-xs text-[#4B5563]">Campus Solar Infrastructure</div>
            </div>
            <div className="sm:col-span-2 bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 space-y-2">
              <div className="flex items-center gap-4 text-[#C8A45D]">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                  <Leaf className="w-4 h-4" /> Green Campus
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider">
                  <Sun className="w-4 h-4" /> Solar Energy
                </span>
              </div>
              <h3 className="font-editorial text-2xl font-semibold text-white">
                Sustainability &amp; Horticulture Care
              </h3>
              <p className="text-sm text-[#FAF8F3]/80 leading-relaxed">
                Solar panels have been deployed across college and school buildings on the campus, paired with manicured lawns, permanent trees, seasonal horticulture maintenance, and Green Campus Committee oversight.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
