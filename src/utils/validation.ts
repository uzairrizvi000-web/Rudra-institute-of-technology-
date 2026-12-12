export interface AdmissionFormValues {
  studentName: string;
  mobile: string;
  email: string;
  interestedCourse: string;
  previousQualification: string;
  message: string;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function validateAdmissionForm(values: AdmissionFormValues): ValidationErrors<AdmissionFormValues> {
  const errors: ValidationErrors<AdmissionFormValues> = {};

  if (!values.studentName.trim() || values.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name (at least 2 characters).';
  }
  if (!isValidIndianMobile(values.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.interestedCourse.trim()) {
    errors.interestedCourse = 'Please select an interested course.';
  }
  if (!values.previousQualification.trim()) {
    errors.previousQualification = 'Please specify your previous qualification.';
  }
  if (values.message.trim().length > 1000) {
    errors.message = 'Message must be under 1,000 characters.';
  }

  return errors;
}

export function validateContactForm(values: ContactFormValues): ValidationErrors<ContactFormValues> {
  const errors: ValidationErrors<ContactFormValues> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone.trim() && !isValidIndianMobile(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number or leave blank.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please provide a subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}
