import React from 'react';
import { ArrowRight, BookOpen, Building2, Compass, GraduationCap, Landmark, Microscope, ShieldCheck, Sun, Trophy } from 'lucide-react';
import { AdmissionEnquiryForm } from '../components/AdmissionEnquiryForm';
import { FeeStructureTable } from '../components/FeeStructureTable';
import { HeroCampus3D } from '../components/HeroCampus3D';
import {
  COURSES,
  FEE_SUMMARY_2026,
  INSTITUTION,
  OFFICIAL_GALLERY,
  RECRUITERS,
  VERIFIED_NEWS,
} from '../data/ritData';
import type { PageRoute } from '../components/Navbar';
import { formatINR } from '../utils/catalog';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectCourseForModal: (courseId: string) => void;
  onApplyCourse: (courseName: string) => void;
  onOpenGalleryAt: (index: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectCourseForModal,
  onApplyCourse,
  onOpenGalleryAt,
}) => {
  const featuredCourses = COURSES.filter((c) =>
    ['bba', 'bca', 'bsc-cs', 'bsc-ag', 'bsc-biotech', 'bed-rit'].includes(c.id)
  );

  return (
    <div>
      {/* 1. CINEMATIC FULL-SCREEN 3D ARCHITECTURAL HERO */}
      <section className="relative min-h-[640px] md:min-h-[700px] h-auto md:h-[90vh] max-h-[900px] w-full flex items-end md:items-center overflow-hidden bg-[#091424]">
        <div className="absolute inset-0">
          <HeroCampus3D />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-44 pb-16 md:pt-24 md:pb-20 pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <div className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8A45D] mb-4">
              Mawana Khurd, Meerut · Established {INSTITUTION.established} · {INSTITUTION.mottoSanskrit}
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.06] text-[#FAF8F3] text-balance">
              Where Knowledge Meets Possibility
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#FAF8F3]/85 leading-relaxed max-w-xl">
              Rudra Institute of Technology (RIT) unites classical Indian values with contemporary academic rigour across Science, Computer Science, Agriculture, Commerce, Management, Education, and Humanities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#C8A45D] text-[#091424] rounded hover:bg-[#DFBE78] transition-colors whitespace-nowrap"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admissions', 'enquiry-form')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] border border-[#FAF8F3]/40 bg-[#091424]/65 rounded hover:bg-[#0F1F38] hover:border-[#C8A45D] transition-colors whitespace-nowrap"
              >
                <span>Apply for Admission</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Ribbon */}
      <section className="bg-[#0F1F38] text-[#FAF8F3] border-y border-[#C8A45D]/30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xs uppercase tracking-wider text-[#C8A45D]">Founded</div>
            <div className="font-editorial text-2xl font-semibold mt-0.5 font-tabular">2010</div>
            <div className="text-xs text-[#FAF8F3]/70">Dr. Somendra Tomar, Founder</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[#C8A45D]">2026-27 Intake</div>
            <div className="font-editorial text-2xl font-semibold mt-0.5 font-tabular">
              {FEE_SUMMARY_2026.grandTotalSeats.toLocaleString('en-IN')} Seats
            </div>
            <div className="text-xs text-[#FAF8F3]/70">
              {FEE_SUMMARY_2026.ugSeats.toLocaleString('en-IN')} UG · {FEE_SUMMARY_2026.pgSeats.toLocaleString('en-IN')} PG
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[#C8A45D]">Affiliations &amp; Approvals</div>
            <div className="font-editorial text-xl font-semibold mt-0.5">CCSU · AKTU · NCTE</div>
            <div className="text-xs text-[#FAF8F3]/70">Verified Statutory Frameworks</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-[#C8A45D]">Campus Location</div>
            <div className="font-editorial text-xl font-semibold mt-0.5">NH-119, Mawana Khurd</div>
            <div className="text-xs text-[#FAF8F3]/70">Meerut, Uttar Pradesh – 250401</div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT RIT INTRODUCTION */}
      <section className="py-16 lg:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              About Rudra Institute of Technology
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F1F38] mt-2 text-balance">
              Rooted in Indian Values, Oriented Toward Global Standards
            </h2>
            <p className="mt-5 text-base text-[#374151] leading-relaxed">
              Founded in 2010 by educationist Dr. Somendra Tomar, Rudra Institute of Technology (RIT) sits in a serene campus along NH-119 (NH-34) at Mawana Khurd, approximately 18 km from Meerut City and 16 km from Hastinapur.
            </p>
            <p className="mt-4 text-base text-[#374151] leading-relaxed">
              Guided by the Upanishadic call <em>“Atmanam Vidhi”</em> — discovering one’s sacred self — and Swami Vivekananda’s ideal of manifesting human perfection, RIT fosters intellectual inquiry, practical experimentation, and moral character.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors"
              >
                <span>Read Our History &amp; Leadership</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about', 'milestones')}
                className="text-sm font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
              >
                View Rudra Group Distinction
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden border border-[#D8D0C0] bg-white flex flex-col">
              <img
                src="/images/official/s-20.jpg"
                alt="Main Academic Complex and green campus lawn at RIT Mawana Khurd"
                referrerPolicy="no-referrer"
                className="w-full h-56 lg:h-full object-cover"
              />
              <div className="p-3 bg-white text-xs text-[#4B5563] border-t border-[#E7E1D3]">
                Fig. 1 — Main Academic Complex &amp; Quad Lawn, Mawana Khurd
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-[#D8D0C0] bg-white flex flex-col">
              <img
                src="/images/official/chairman.jpg"
                alt="Dr. Somendra Singh Tomar, Founder and Chairman of Rudra Group of Institutions"
                referrerPolicy="no-referrer"
                className="w-full h-56 lg:h-full object-cover object-top"
              />
              <div className="p-3 bg-white text-xs text-[#4B5563] border-t border-[#E7E1D3]">
                Fig. 2 — Dr. Somendra Tomar, Founder &amp; Chairman
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PROGRAMS OVERVIEW */}
      <section className="py-16 lg:py-22 bg-[#F2EDE2] border-y border-[#E2DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
                Academic Divisions
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1F38] mt-1">
                Verified Undergraduate &amp; Postgraduate Programs
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] mt-2 max-w-2xl">
                Programs at RIT Mawana Khurd alongside dedicated sister institutions (Rudra College of Law, Gaurinath College of Education, and Rudra Group of Institutions).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <span>Browse All {COURSES.length} Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="bg-white border border-[#D8D0C0] rounded-lg p-6 flex flex-col justify-between hover:border-[#0F1F38]/50 transition-colors"
              >
                <div>
                  <div className="text-xs text-[#5A6577] font-medium">
                    {course.category} · {course.level} · {course.institute}
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-2">
                    {course.name}
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-2.5 leading-relaxed line-clamp-3">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7E1D3]">
                  <div className="flex items-center justify-between text-xs text-[#374151] mb-4">
                    <span>Duration: <strong>{course.duration}</strong></span>
                    <span className="font-tabular font-semibold text-[#14532D]">
                      {course.annualFee ? `${formatINR(course.annualFee)} / yr` : 'Fee TBA'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectCourseForModal(course.id)}
                      className="flex-1 py-2 text-xs font-semibold text-[#0F1F38] border border-[#0F1F38]/30 rounded hover:bg-[#FAF8F3] transition-colors"
                    >
                      Learn More
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyCourse(course.shortName)}
                      className="flex-1 py-2 text-xs font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE RIT */}
      <section className="py-16 lg:py-20 bg-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Institutional Pillars
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1F38] mt-1">
              Why Scholars Choose RIT Mawana
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Inquiry-Based Pedagogy',
                desc: 'Students learn through questioning, analytical deduction, laboratory experiments, and practical projects rather than rote memorization.',
              },
              {
                icon: Compass,
                title: 'ICT & Smart Infrastructure',
                desc: '50+ ICT-enabled classrooms, 20+ smart classrooms, campus-wide Wi-Fi, SWAYAM videoconferencing library, and dedicated computing labs.',
              },
              {
                icon: Trophy,
                title: 'Sports & Holistic Formation',
                desc: 'Indoor Badminton Hall, Cricket Ground, Gymnasium, Basketball & Volleyball courts producing CCSU inter-collegiate gold medalists.',
              },
              {
                icon: ShieldCheck,
                title: 'Student Wellness & Ethics',
                desc: 'Confidential Student Wellness Centre, statutory Anti-Ragging Committee, IQAC quality framework, and value-driven mentorship.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#D8D0C0] rounded-lg p-6">
                <item.icon className="w-6 h-6 text-[#B68F40] mb-4" />
                <h3 className="font-editorial text-xl font-semibold text-[#0F1F38]">{item.title}</h3>
                <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 2026-27 FEE STRUCTURE & INTAKE MATRIX */}
      <section id="home-fee-structure" className="py-16 lg:py-22 bg-[#F2EDE2] border-y border-[#E2DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Transparent Admissions Schedule
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1F38] mt-1">
              Fee Structure &amp; Seat Intake — 2026-27
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-2">
              Official course-wise annual fees and sanctioned seat intake across RIT Mawana, GCE Mawana, RCL Mawana, and RGI Mawana.
            </p>
          </div>
          <FeeStructureTable onApplyCourse={onApplyCourse} />
        </div>
      </section>

      {/* 6. CAMPUS FACILITIES, RESEARCH & STUDENT LIFE */}
      <section className="py-16 lg:py-22 bg-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
                Campus, Research &amp; Athletics
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1F38] mt-1">
                Life &amp; Infrastructure on Campus
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('campus')}
              className="text-sm font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
            >
              Explore Full Campus Infrastructure →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden flex flex-col">
              <img
                src="/images/official/campus-5.jpg"
                alt="International Seminar and Research Conference at RIT Auditorium"
                referrerPolicy="no-referrer"
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5A6577]">
                    <Landmark className="w-4 h-4 text-[#B68F40]" />
                    <span>Auditorium &amp; Academic Seminars</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-2">
                    250+ Seat Acoustic Auditorium &amp; Central Library
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                    Air-conditioned conference halls, oval seminar room, and a Central Library equipped with print collections, SWAYAM e-learning, and videoconferencing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('campus')}
                  className="mt-4 text-xs font-semibold text-[#0F1F38] hover:text-[#9E2424] text-left"
                >
                  View Facilities →
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden flex flex-col">
              <img
                src="/images/official/solar-1.jpg"
                alt="Solar photovoltaic infrastructure at Rudra Group campus"
                referrerPolicy="no-referrer"
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5A6577]">
                    <Sun className="w-4 h-4 text-[#B68F40]" />
                    <span>Sustainability &amp; Laboratories</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-2">
                    Solar Energy, Research Fields &amp; Science Labs
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                    Rooftop solar arrays across campus buildings, dedicated Chemistry, Physics, Biotech, Microbiology, and Agriculture experimental blocks with vermicompost units.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="mt-4 text-xs font-semibold text-[#0F1F38] hover:text-[#9E2424] text-left"
                >
                  Explore Research &amp; IQAC →
                </button>
              </div>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden flex flex-col">
              <img
                src="/images/official/campus-7.jpg"
                alt="Indoor Badminton Court at Rudra Institute of Technology"
                referrerPolicy="no-referrer"
                className="w-full h-52 object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#5A6577]">
                    <Trophy className="w-4 h-4 text-[#B68F40]" />
                    <span>Athletics &amp; Student Wellness</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-2">
                    Indoor Badminton Hall, Cricket Ground &amp; Gym
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                    Championship-grade indoor badminton court, basketball and volleyball courts, table tennis, fitness gymnasium, and a 100+ seat hygienic cafeteria.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('student-life')}
                  className="mt-4 text-xs font-semibold text-[#0F1F38] hover:text-[#9E2424] text-left"
                >
                  Explore Student Life →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAINING, PLACEMENT & ALUMNI SPOTLIGHT */}
      <section className="py-16 lg:py-20 bg-[#0F1F38] text-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs uppercase tracking-[0.16em] text-[#C8A45D] font-semibold">
              Career Development &amp; Training and Placement Office
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
              Bridging Academic Study and Professional Practice
            </h2>
            <p className="text-base text-[#FAF8F3]/80 leading-relaxed">
              Led by Head of Training &amp; Placement Mr. Praveen Sharma, the Career Development Cell coordinates technical and HR mock interviews, group discussions, industrial visits, and remote/in-person internships.
            </p>
            <div>
              <div className="text-xs uppercase tracking-wider text-[#C8A45D] mb-3">
                Organizations Participating in Placement &amp; Hiring Drives (per ritmrt.in)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {RECRUITERS.map((name) => (
                  <div
                    key={name}
                    className="px-3 py-2.5 bg-[#182E52] border border-[#C8A45D]/25 rounded text-xs font-semibold text-[#FAF8F3] text-center"
                  >
                    {name}
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('placements')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C8A45D] text-[#091424] rounded hover:bg-[#DFBE78] transition-colors"
              >
                <span>Training &amp; Placement Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#182E52] border border-[#C8A45D]/35 rounded-lg p-6">
            <div className="text-xs uppercase tracking-wider text-[#C8A45D] font-semibold mb-3">
              Verified Alumni Spotlight
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
              <img
                src="/images/official/alumni.jpg"
                alt="Alumni Lecture announcement featuring Miss Areeba Khanam at AIIMS New Delhi"
                referrerPolicy="no-referrer"
                className="w-32 h-32 object-cover rounded border border-[#C8A45D]/40 shrink-0"
              />
              <div>
                <h3 className="font-editorial text-2xl font-semibold text-white">Miss Areeba Khanam</h3>
                <p className="text-xs text-[#EFE2BF] mt-1">
                  Department of Home Science Alumna · Centre for Community Medicine, AIIMS New Delhi
                </p>
                <p className="text-sm text-[#FAF8F3]/80 mt-3 leading-relaxed">
                  Invited speaker for the Department of Home Science Alumni Lecture series, mentoring RIT students on public health and clinical nutrition pathways.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LATEST NEWS & CAMPUS GALLERY PREVIEW */}
      <section className="py-16 lg:py-22 bg-[#FAF8F3]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* News & Circulars */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
                  Notices &amp; Announcements
                </div>
                <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38] mt-1">
                  Latest News &amp; Circulars
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-xs font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
              >
                All Notices →
              </button>
            </div>

            <div className="divide-y divide-[#E2DAC8] border-y border-[#E2DAC8]">
              {VERIFIED_NEWS.slice(0, 5).map((item) => (
                <div key={item.id} className="py-4">
                  <div className="text-xs text-[#5A6577]">
                    {item.category} · {item.date}
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0F1F38] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Gallery Preview */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
                  Visual Archive
                </div>
                <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38] mt-1">
                  Official Campus Gallery
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="text-xs font-semibold text-[#0F1F38] underline underline-offset-4 hover:text-[#9E2424]"
              >
                Open Full Gallery →
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {OFFICIAL_GALLERY.slice(0, 4).map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenGalleryAt(idx)}
                  className="group relative rounded-lg overflow-hidden border border-[#D8D0C0] bg-white text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-2.5 text-xs text-[#0F1F38] font-medium truncate">
                    {photo.caption}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. ADMISSION ENQUIRY SECTION */}
      <section className="py-16 lg:py-22 bg-[#F2EDE2] border-t border-[#E2DAC8]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="text-xs uppercase tracking-[0.16em] text-[#9E2424] font-semibold">
              Session 2026-27 Admissions
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F1F38]">
              Begin Your Academic Journey at RIT
            </h2>
            <p className="text-base text-[#374151] leading-relaxed">
              Connect with the RIT Admission Office for guidance on CCSU / AKTU / NCTE eligibility criteria, the 2026-27 Fee Structure, and Parishram 2026 scholarship updates.
            </p>
            <div className="bg-white border border-[#D8D0C0] rounded-lg p-5 space-y-3 text-sm">
              <div className="flex items-center gap-2.5 font-semibold text-[#0F1F38]">
                <GraduationCap className="w-5 h-5 text-[#B68F40]" />
                <span>Direct Admission Helplines</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-tabular text-xs text-[#374151]">
                {INSTITUTION.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-[#9E2424] underline underline-offset-2">
                    {p.display}
                  </a>
                ))}
              </div>
              <div className="text-xs text-[#4B5563] pt-1">
                Email: <a href={`mailto:${INSTITUTION.email}`} className="font-semibold text-[#0F1F38] hover:underline">{INSTITUTION.email}</a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-[#5A6577]">
              <span className="inline-flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> Account Cell: Room G-01 (Mon–Sat, 9 AM – 5 PM)</span>
              <span className="inline-flex items-center gap-1"><Microscope className="w-3.5 h-3.5" /> Campus Visits Welcomed</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AdmissionEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
};
