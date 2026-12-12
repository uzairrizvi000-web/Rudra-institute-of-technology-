import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  type CourseCategory,
  type DegreeLevel,
  type InstituteCode,
} from '../data/ritData';
import { filterCourses, formatINR } from '../utils/catalog';

interface CoursesPageProps {
  onSelectCourseForModal: (courseId: string) => void;
  onApplyCourse: (courseName: string) => void;
}

const LEVELS: Array<DegreeLevel | 'All'> = ['All', 'UG', 'PG', 'Diploma'];
const INSTITUTES: Array<InstituteCode | 'All'> = [
  'All',
  'RIT MAWANA',
  'GCE MAWANA',
  'RCL MAWANA',
  'RGI MAWANA',
  'RUDRA GROUP',
];

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onSelectCourseForModal,
  onApplyCourse,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CourseCategory | 'All'>('All');
  const [level, setLevel] = useState<DegreeLevel | 'All'>('All');
  const [institute, setInstitute] = useState<InstituteCode | 'All'>('All');

  const filtered = useMemo(
    () => filterCourses(COURSES, { query, category, level, institute }),
    [query, category, level, institute]
  );

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Academic Directory · Session 2026-27
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Courses &amp; Programs
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Browse verified undergraduate, postgraduate, and diploma programs across RIT Mawana and designated sister institutions of the Rudra Group.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-[#D8D0C0] rounded-lg p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-[#5A6577] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="course-search" className="sr-only">
                Search programs
              </label>
              <input
                id="course-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by course name, eligibility, or stream..."
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="level-select" className="sr-only">
                Degree level
              </label>
              <select
                id="level-select"
                value={level}
                onChange={(e) => setLevel(e.target.value as DegreeLevel | 'All')}
                className="w-full px-3 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:outline-none focus:border-[#0F1F38]"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All' ? 'All Degree Levels' : `${l} Programs`}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="institute-select" className="sr-only">
                Institution unit
              </label>
              <select
                id="institute-select"
                value={institute}
                onChange={(e) => setInstitute(e.target.value as InstituteCode | 'All')}
                className="w-full px-3 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:outline-none focus:border-[#0F1F38]"
              >
                {INSTITUTES.map((inst) => (
                  <option key={inst} value={inst}>
                    {inst === 'All' ? 'All Campus Institutes' : inst}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E7E1D3]" role="group" aria-label="Course categories">
            <button
              type="button"
              onClick={() => setCategory('All')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                category === 'All'
                  ? 'bg-[#0F1F38] text-[#EFE2BF]'
                  : 'bg-[#FAF8F3] text-[#374151] hover:bg-[#EFE2BF]/60'
              }`}
            >
              All Streams
            </button>
            {COURSE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#0F1F38] text-[#EFE2BF]'
                    : 'bg-[#FAF8F3] text-[#374151] hover:bg-[#EFE2BF]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[#5A6577]">
          <span>
            Showing <strong className="text-[#0F1F38] font-tabular">{filtered.length}</strong> verified program entries
          </span>
          {(query || category !== 'All' || level !== 'All' || institute !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setLevel('All');
                setInstitute('All');
              }}
              className="font-semibold text-[#9E2424] hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Course Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#D8D0C0] rounded-lg p-12 text-center text-[#5A6577]">
            No courses matched your current filter selection. Try resetting your search or stream filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course) => (
              <article
                key={course.id}
                className="bg-white border border-[#D8D0C0] rounded-lg p-6 flex flex-col justify-between hover:border-[#0F1F38]/50 transition-colors"
              >
                <div>
                  <div className="text-xs text-[#5A6577] font-medium">
                    {course.category} · {course.level} · {course.institute}
                  </div>
                  <h2 className="font-editorial text-2xl font-semibold text-[#0F1F38] mt-2">
                    {course.name}
                  </h2>
                  <div className="text-xs text-[#9E2424] mt-1">{course.instituteFullName}</div>
                  <p className="text-sm text-[#374151] mt-3 leading-relaxed">{course.description}</p>

                  <div className="mt-4 pt-3 border-t border-[#E7E1D3] text-xs text-[#4B5563]">
                    <strong className="text-[#0F1F38]">Eligibility:</strong> {course.eligibility}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E7E1D3]">
                  <div className="grid grid-cols-3 gap-2 text-xs mb-4">
                    <div>
                      <span className="text-[#5A6577] block">Duration</span>
                      <strong className="text-[#0F1F38]">{course.duration}</strong>
                    </div>
                    <div>
                      <span className="text-[#5A6577] block">Intake</span>
                      <strong className="font-tabular text-[#0F1F38]">
                        {course.intake !== null ? `${course.intake} Seats` : 'TBA'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#5A6577] block">2026-27 Fee</span>
                      <strong className="font-tabular text-[#14532D]">
                        {course.annualFee !== null ? formatINR(course.annualFee) : 'TBA'}
                      </strong>
                    </div>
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
        )}
      </div>
    </div>
  );
};
