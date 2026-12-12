import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseClient } from './supabaseClient';
import {
  type AdmissionFormValues,
  type ContactFormValues,
  normalizeIndianPhone,
} from './validation';

export interface AdmissionDbRow {
  student_name: string;
  mobile: string;
  email: string;
  interested_course: string;
  previous_qualification: string;
  message: string;
  source_page: string;
}

export interface ContactDbRow {
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  source_page: string;
}

export interface SubmissionOutcome {
  status: 'submitted' | 'preview-fallback' | 'error';
  message: string;
  transport: 'supabase' | 'netlify' | 'preview' | 'error';
}

export interface SubmissionDependencies {
  supabaseClient?: SupabaseClient | null;
  fetchFn?: typeof fetch;
  helplineDisplay?: string;
  instituteEmail?: string;
}

export function buildAdmissionPayload(
  values: AdmissionFormValues,
  sourcePage = 'admissions'
): AdmissionDbRow {
  return {
    student_name: values.studentName.trim(),
    mobile: normalizeIndianPhone(values.mobile),
    email: values.email.trim().toLowerCase(),
    interested_course: values.interestedCourse.trim(),
    previous_qualification: values.previousQualification.trim(),
    message: values.message.trim(),
    source_page: sourcePage,
  };
}

export function buildContactPayload(
  values: ContactFormValues,
  sourcePage = 'contact'
): ContactDbRow {
  const trimmedPhone = values.phone.trim();
  return {
    full_name: values.fullName.trim(),
    email: values.email.trim().toLowerCase(),
    phone: trimmedPhone ? normalizeIndianPhone(trimmedPhone) : '',
    subject: values.subject.trim(),
    message: values.message.trim(),
    source_page: sourcePage,
  };
}

async function submitToNetlifyForms(
  formName: string,
  fields: Record<string, string>,
  fetchFn: typeof fetch
): Promise<{ captured: boolean }> {
  const body = new URLSearchParams({
    'form-name': formName,
    'bot-field': '',
    ...fields,
  });

  const res = await fetchFn('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const contentType = res.headers.get('content-type') || '';
  return {
    captured: res.ok && !contentType.includes('text/html'),
  };
}

export async function submitAdmissionEnquiry(
  values: AdmissionFormValues,
  deps: SubmissionDependencies = {}
): Promise<SubmissionOutcome> {
  const helpline = deps.helplineDisplay ?? '+91 9927800201';
  const email = deps.instituteEmail ?? 'ritmawana2@gmail.com';
  const client =
    deps.supabaseClient !== undefined ? deps.supabaseClient : getSupabaseClient();

  if (client) {
    try {
      const payload = buildAdmissionPayload(values);
      const { error } = await client.from('admission_enquiries').insert([payload]);
      if (error) {
        return {
          status: 'error',
          transport: 'error',
          message: `Could not save your enquiry right now. Please call the Admission Helpline (${helpline}) or email ${email}.`,
        };
      }
      return {
        status: 'submitted',
        transport: 'supabase',
        message:
          'Your admission enquiry has been saved securely for the RIT Admission Cell.',
      };
    } catch {
      return {
        status: 'error',
        transport: 'error',
        message: `Network error saving enquiry. Please call the Admission Helpline (${helpline}) or email ${email}.`,
      };
    }
  }

  try {
    const fetchFn = deps.fetchFn ?? fetch;
    const { captured } = await submitToNetlifyForms(
      'rit-admission-enquiry',
      {
        studentName: values.studentName.trim(),
        mobile: values.mobile.trim(),
        email: values.email.trim(),
        interestedCourse: values.interestedCourse.trim(),
        previousQualification: values.previousQualification.trim(),
        message: values.message.trim(),
      },
      fetchFn
    );

    if (captured) {
      return {
        status: 'submitted',
        transport: 'netlify',
        message:
          'Your admission enquiry has been transmitted via Netlify Forms to the RIT Admission Cell.',
      };
    }

    return {
      status: 'preview-fallback',
      transport: 'preview',
      message: `Form validated locally. Because database secrets are not configured in this preview server, please also contact the Admission Helpline (${helpline}) or email ${email} to confirm your seat enquiry.`,
    };
  } catch {
    return {
      status: 'error',
      transport: 'error',
      message: `Network error submitting enquiry. Please call the Admission Helpline (${helpline}) or email ${email}.`,
    };
  }
}

export async function submitContactMessage(
  values: ContactFormValues,
  deps: SubmissionDependencies = {}
): Promise<SubmissionOutcome> {
  const helpline = deps.helplineDisplay ?? '+91 9927800201';
  const email = deps.instituteEmail ?? 'ritmawana2@gmail.com';
  const client =
    deps.supabaseClient !== undefined ? deps.supabaseClient : getSupabaseClient();

  if (client) {
    try {
      const payload = buildContactPayload(values);
      const { error } = await client.from('contact_messages').insert([payload]);
      if (error) {
        return {
          status: 'error',
          transport: 'error',
          message: `Could not deliver your message right now. Please email ${email} or call ${helpline} directly.`,
        };
      }
      return {
        status: 'submitted',
        transport: 'supabase',
        message:
          'Your message has been saved securely for RIT Administration.',
      };
    } catch {
      return {
        status: 'error',
        transport: 'error',
        message: `Network error submitting message. Please contact ${email} directly.`,
      };
    }
  }

  try {
    const fetchFn = deps.fetchFn ?? fetch;
    const { captured } = await submitToNetlifyForms(
      'rit-contact',
      {
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      },
      fetchFn
    );

    if (captured) {
      return {
        status: 'submitted',
        transport: 'netlify',
        message:
          'Your message has been delivered via Netlify Forms to RIT Administration.',
      };
    }

    return {
      status: 'preview-fallback',
      transport: 'preview',
      message: `Message validated locally. Because database secrets are not configured in this preview server, please email ${email} or call ${helpline} directly.`,
    };
  } catch {
    return {
      status: 'error',
      transport: 'error',
      message: `Network error submitting message. Please contact ${email} directly.`,
    };
  }
}
