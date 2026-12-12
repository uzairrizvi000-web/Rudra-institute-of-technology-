import React from 'react';
import { Briefcase, Building, Compass, Mail, Users } from 'lucide-react';
import { INSTITUTION, RECRUITERS } from '../data/ritData';

export const PlacementsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Training &amp; Placement Office · Career Development Cell
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Training, Internships &amp; Placements
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            The Career Development Cell (CDC) and Training &amp; Placement Office coordinate skill grooming, industrial visits, internships, and recruitment drives for graduating students.
          </p>
        </div>

        {/* TPO Head & CDC Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-4">
            <img
              src="/images/official/tpo-head.jpg"
              alt="Mr. Praveen Sharma, Head - Training & Placement at Rudra Institute of Technology"
              referrerPolicy="no-referrer"
              className="w-full rounded border border-[#E2DAC8] bg-white"
            />
            <div className="text-sm text-[#374151] leading-relaxed">
              <strong>Mr. Praveen Sharma</strong> brings 18 years of experience in education, coordinating year-round training modules, technical &amp; HR mock interviews, and alumni mentorship sessions.
            </div>
            <div className="text-xs text-[#0F1F38] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#B68F40]" />
              <a href={`mailto:${INSTITUTION.tpoEmail}`} className="font-semibold hover:underline">
                {INSTITUTION.tpoEmail}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Compass,
                title: 'Career Development Cell (CDC)',
                desc: 'Facilitates structured career guidance, aptitude training, group discussion readiness, and CV workshops across academic departments.',
              },
              {
                icon: Briefcase,
                title: 'Remote & In-Person Internships',
                desc: 'Connects students with practical workplace internships prior to graduation so they build verified portfolios alongside coursework.',
              },
              {
                icon: Building,
                title: 'Industrial Visits & Field Tours',
                desc: 'Organizes supervised industrial visits and academic excursions (such as the National Science Centre visit) to bridge classroom concepts with live operations.',
              },
              {
                icon: Users,
                title: 'Placement Preparation',
                desc: 'Conducts sessions led by professional trainers and RIT alumni covering technical domain interviews, HR rounds, and communication labs.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#D8D0C0] rounded-lg p-6 space-y-2.5">
                <item.icon className="w-5 h-5 text-[#B68F40]" />
                <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38]">{item.title}</h2>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Recruiters Named by ritmrt.in */}
        <section className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-8 space-y-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#C8A45D]">
              Official Recruitment Showcase (ritmrt.in/training-and-placement.html)
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-white mt-1">
              Companies Participating in Placement &amp; Hiring Drives
            </h2>
            <p className="text-sm text-[#FAF8F3]/75 mt-2 max-w-3xl">
              The companies listed below are named on RIT’s official Training &amp; Placement portal as participating in campus placement and hiring drives. Placement outcomes depend on individual student eligibility and interview performance; specific placement percentages and salary packages are not published without verified institutional audit records.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {RECRUITERS.map((r) => (
              <div
                key={r}
                className="bg-[#182E52] border border-[#C8A45D]/30 rounded px-4 py-4 text-center font-semibold text-sm text-white"
              >
                {r}
              </div>
            ))}
          </div>
        </section>

        {/* Alumni Spotlight */}
        <section className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <img
              src="/images/official/alumni.jpg"
              alt="Miss Areeba Khanam — Department of Home Science Alumna at AIIMS New Delhi"
              referrerPolicy="no-referrer"
              className="w-full max-w-xs mx-auto rounded-lg border border-[#D8D0C0]"
            />
          </div>
          <div className="md:col-span-8 space-y-3">
            <div className="text-xs uppercase tracking-widest text-[#9E2424] font-semibold">
              Verified Alumni Achievement &amp; Lecture Series
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
              Miss Areeba Khanam — AIIMS New Delhi
            </h2>
            <p className="text-sm text-[#4B5563]">
              Department of Home Science Alumna · Centre for Community Medicine, All India Institute of Medical Sciences (AIIMS), New Delhi
            </p>
            <p className="text-base text-[#374151] leading-relaxed">
              Featured on RIT’s official Alumni Section for her Alumni Lecture invited by the Department of Home Science, sharing practical insights from community medicine and nutrition research with current students.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
