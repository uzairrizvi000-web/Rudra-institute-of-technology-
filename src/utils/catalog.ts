import type { CourseCategory, CourseItem, DegreeLevel, FeeRow, InstituteCode } from '../data/ritData';

export interface CourseFilterOptions {
  query?: string;
  category?: CourseCategory | 'All';
  level?: DegreeLevel | 'All';
  institute?: InstituteCode | 'All';
}

export function filterCourses(courses: CourseItem[], options: CourseFilterOptions): CourseItem[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'All';
  const level = options.level ?? 'All';
  const institute = options.institute ?? 'All';

  return courses.filter((course) => {
    if (category !== 'All' && course.category !== category) return false;
    if (level !== 'All' && course.level !== level) return false;
    if (institute !== 'All' && course.institute !== institute) return false;
    if (!q) return true;

    const haystack = [
      course.name,
      course.shortName,
      course.category,
      course.institute,
      course.instituteFullName,
      course.description,
      course.eligibility,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(q);
  });
}

export interface FeeFilterOptions {
  query?: string;
  level?: 'All' | 'UG' | 'PG';
  institute?: 'All' | 'RIT MAWANA' | 'GCE MAWANA' | 'RCL MAWANA' | 'RGI MAWANA';
}

export function filterFeeRows(rows: FeeRow[], options: FeeFilterOptions): FeeRow[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const level = options.level ?? 'All';
  const institute = options.institute ?? 'All';

  return rows.filter((row) => {
    if (level !== 'All' && row.level !== level) return false;
    if (institute !== 'All' && row.institute !== institute) return false;
    if (!q) return true;
    return (
      row.course.toLowerCase().includes(q) ||
      row.institute.toLowerCase().includes(q) ||
      (row.feeNote ?? '').toLowerCase().includes(q)
    );
  });
}

export function summarizeFeeRows(rows: FeeRow[]): {
  ugSeats: number;
  pgSeats: number;
  totalSeats: number;
  programCount: number;
} {
  let ugSeats = 0;
  let pgSeats = 0;
  for (const row of rows) {
    if (row.level === 'UG') ugSeats += row.totalIntake;
    else pgSeats += row.totalIntake;
  }
  return {
    ugSeats,
    pgSeats,
    totalSeats: ugSeats + pgSeats,
    programCount: rows.length,
  };
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
