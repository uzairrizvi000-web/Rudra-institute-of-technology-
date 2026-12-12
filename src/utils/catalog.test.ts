import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, FEE_STRUCTURE_2026, FEE_SUMMARY_2026 } from '../data/ritData';
import { filterCourses, filterFeeRows, formatINR, summarizeFeeRows } from './catalog';
import { isValidIndianMobile, validateAdmissionForm, validateContactForm } from './validation';

test('2026-27 Fee Structure seat totals match official PDF summary exactly (2,170 UG + 1,090 PG = 3,260)', () => {
  const summary = summarizeFeeRows(FEE_STRUCTURE_2026);
  assert.equal(summary.ugSeats, FEE_SUMMARY_2026.ugSeats);
  assert.equal(summary.pgSeats, FEE_SUMMARY_2026.pgSeats);
  assert.equal(summary.totalSeats, FEE_SUMMARY_2026.grandTotalSeats);
  assert.equal(summary.ugSeats, 2170);
  assert.equal(summary.pgSeats, 1090);
  assert.equal(summary.totalSeats, 3260);
});

test('filterFeeRows filters accurately by institute and level', () => {
  const rclRows = filterFeeRows(FEE_STRUCTURE_2026, { institute: 'RCL MAWANA' });
  assert.equal(rclRows.length, 3); // BALLB, LLM, LLB
  const mbaRows = filterFeeRows(FEE_STRUCTURE_2026, { query: 'MBA' });
  assert.equal(mbaRows.length, 1);
  assert.equal(mbaRows[0].institute, 'RGI MAWANA');
  assert.equal(mbaRows[0].annualFee, 51000);
});

test('filterCourses filters by category and search query', () => {
  const csCourses = filterCourses(COURSES, { category: 'Computer Science' });
  assert.equal(csCourses.length, 2);
  const bcaSearch = filterCourses(COURSES, { query: 'BCA' });
  assert.ok(bcaSearch.some((c) => c.id === 'bca'));
});

test('formatINR formats Indian rupee figures cleanly', () => {
  assert.equal(formatINR(41000), '₹41,000');
  assert.equal(formatINR(16000), '₹16,000');
});

test('validateAdmissionForm rejects empty required fields and accepts valid input', () => {
  const emptyErrors = validateAdmissionForm({
    studentName: '',
    mobile: '12345',
    email: 'not-an-email',
    interestedCourse: '',
    previousQualification: '',
    message: '',
  });
  assert.ok(emptyErrors.studentName);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.interestedCourse);
  assert.ok(emptyErrors.previousQualification);

  const validErrors = validateAdmissionForm({
    studentName: 'Aarav Sharma',
    mobile: '+91 9876543210',
    email: 'aarav@example.com',
    interestedCourse: 'BCA',
    previousQualification: '10+2 PCM (82%)',
    message: 'Interested in hostel and scholarship details.',
  });
  assert.deepEqual(validErrors, {});
});

test('isValidIndianMobile and validateContactForm enforce clean constraints', () => {
  assert.equal(isValidIndianMobile('9927800201'), true);
  assert.equal(isValidIndianMobile('1234567890'), false);
  const err = validateContactForm({
    fullName: 'R',
    email: 'bad',
    phone: '111',
    subject: '',
    message: 'hi',
  });
  assert.ok(err.fullName && err.email && err.phone && err.subject && err.message);
});
