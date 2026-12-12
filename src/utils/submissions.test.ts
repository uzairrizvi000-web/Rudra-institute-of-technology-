import test from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import { hasValidSupabaseConfig } from './supabaseClient';
import {
  buildAdmissionPayload,
  buildContactPayload,
  submitAdmissionEnquiry,
  submitContactMessage,
} from './submissions';

test('hasValidSupabaseConfig validates URLs and keys without accepting placeholders', () => {
  assert.equal(
    hasValidSupabaseConfig('https://exampleproj.supabase.co', 'anon_key_12345678901234567890'),
    true
  );
  assert.equal(hasValidSupabaseConfig('', 'anon_key_12345678901234567890'), false);
  assert.equal(
    hasValidSupabaseConfig('MY_SUPABASE_URL', 'MY_SUPABASE_ANON_KEY'),
    false
  );
  assert.equal(
    hasValidSupabaseConfig('http://example.com', 'anon_key_12345678901234567890'),
    false
  );
  assert.equal(
    hasValidSupabaseConfig('http://localhost:54321', 'anon_key_12345678901234567890'),
    true
  );
});

test('buildAdmissionPayload trims fields and normalizes Indian phone numbers', () => {
  const row = buildAdmissionPayload({
    studentName: '  Aarav Sharma ',
    mobile: '+91 98765-43210',
    email: ' Aarav@Example.COM ',
    interestedCourse: 'B.Sc. (Agri.)',
    previousQualification: ' 10+2 CBSE (PCB) ',
    message: ' Hostel enquiry ',
  });

  assert.deepEqual(row, {
    student_name: 'Aarav Sharma',
    mobile: '9876543210',
    email: 'aarav@example.com',
    interested_course: 'B.Sc. (Agri.)',
    previous_qualification: '10+2 CBSE (PCB)',
    message: 'Hostel enquiry',
    source_page: 'admissions',
  });
});

test('buildContactPayload preserves empty optional phone and normalizes provided phone', () => {
  const withoutPhone = buildContactPayload({
    fullName: ' Priya Verma ',
    email: 'priya@example.com',
    phone: '   ',
    subject: ' Fee details ',
    message: ' Please share B.Ed. counselling dates. ',
  });
  assert.equal(withoutPhone.phone, '');

  const withPhone = buildContactPayload({
    fullName: 'Priya Verma',
    email: 'priya@example.com',
    phone: '09876543210',
    subject: 'Fee details',
    message: 'Please share B.Ed. counselling dates.',
  });
  assert.equal(withPhone.phone, '9876543210');
});

test('submitAdmissionEnquiry inserts into admission_enquiries when Supabase client is present', async () => {
  const recorded: Array<{ table: string; rows: unknown[] }> = [];
  const fakeClient = {
    from(table: string) {
      return {
        async insert(rows: unknown[]) {
          recorded.push({ table, rows });
          return { error: null };
        },
      };
    },
  } as unknown as SupabaseClient;

  const outcome = await submitAdmissionEnquiry(
    {
      studentName: 'Rohan Chauhan',
      mobile: '9876543210',
      email: 'rohan@example.com',
      interestedCourse: 'BCA',
      previousQualification: '10+2 UP Board',
      message: 'Interested in BCA',
    },
    { supabaseClient: fakeClient }
  );

  assert.equal(outcome.status, 'submitted');
  assert.equal(outcome.transport, 'supabase');
  assert.equal(recorded.length, 1);
  assert.equal(recorded[0].table, 'admission_enquiries');
});

test('submitContactMessage handles Supabase error gracefully without exposing internals', async () => {
  const fakeClient = {
    from() {
      return {
        async insert() {
          return { error: { message: 'relation "public.contact_messages" does not exist' } };
        },
      };
    },
  } as unknown as SupabaseClient;

  const outcome = await submitContactMessage(
    {
      fullName: 'Neha Singh',
      email: 'neha@example.com',
      phone: '',
      subject: 'Campus Visit',
      message: 'Would like to visit the campus on Saturday morning.',
    },
    { supabaseClient: fakeClient }
  );

  assert.equal(outcome.status, 'error');
  assert.equal(outcome.message.includes('relation'), false);
  assert.equal(outcome.message.includes('ritmawana2@gmail.com'), true);
});
