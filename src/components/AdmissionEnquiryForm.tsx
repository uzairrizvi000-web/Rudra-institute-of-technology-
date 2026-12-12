import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { COURSES, INSTITUTION } from '../data/ritData';
import { type AdmissionFormValues, type ValidationErrors, validateAdmissionForm } from '../utils/validation';

interface AdmissionEnquiryFormProps {
  preselectedCourse?: string;
}

export const AdmissionEnquiryForm: React.FC<AdmissionEnquiryFormProps> = ({ preselectedCourse = '' }) => {
  const [values, setValues] = useState<AdmissionFormValues>({
    studentName: '',
    mobile: '',
    email: '',
    interestedCourse: preselectedCourse,
    previousQualification: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<AdmissionFormValues>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'preview-fallback' | 'error'>('idle');
  const [serverNote, setServerNote] = useState('');

  useEffect(() => {
    if (preselectedCourse) {
      setValues((prev) => ({ ...prev, interestedCourse: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateAdmissionForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const body = new URLSearchParams({
        'form-name': 'rit-admission-enquiry',
        'bot-field': '',
        studentName: values.studentName.trim(),
        mobile: values.mobile.trim(),
        email: values.email.trim(),
        interestedCourse: values.interestedCourse.trim(),
        previousQualification: values.previousQualification.trim(),
        message: values.message.trim(),
      });

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      // Netlify production hosts respond 200 for captured form POSTs; local Vite dev servers may return 404 or index HTML
      const contentType = res.headers.get('content-type') || '';
      const looksLikeNetlifyCapture = res.ok && !contentType.includes('text/html');

      if (looksLikeNetlifyCapture) {
        setStatus('submitted');
        setServerNote('Your admission enquiry has been transmitted via Netlify Forms to the RIT Admission Cell.');
      } else {
        setStatus('preview-fallback');
        setServerNote(
          `Form validated locally. Because this preview server is not running on Netlify’s form endpoint, please also contact the Admission Helpline (${INSTITUTION.phones[0].display}) or email ${INSTITUTION.email} to confirm your seat enquiry.`
        );
      }
    } catch {
      setStatus('error');
      setServerNote('Network error submitting enquiry. Please call the Admission Helpline or email ritmawana2@gmail.com.');
    }
  };

  return (
    <form
      name="rit-admission-enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 shadow-sm space-y-5"
    >
      <input type="hidden" name="form-name" value="rit-admission-enquiry" />
      <p className="hidden">
        <label>
          Leave empty: <input name="bot-field" />
        </label>
      </p>

      <div>
        <h3 className="font-editorial text-2xl font-semibold text-[#0F1F38]">
          Admission Enquiry Form (2026-27)
        </h3>
        <p className="text-sm text-[#4B5563] mt-1">
          Submit your academic details for counselling and program eligibility guidance. This is an enquiry request, not final university enrollment.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="adm-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
            Student Name *
          </label>
          <input
            id="adm-name"
            name="studentName"
            type="text"
            value={values.studentName}
            onChange={(e) => setValues({ ...values, studentName: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
            placeholder="Full name as per 10+2 records"
            required
          />
          {errors.studentName && <p className="text-xs text-[#9E2424] mt-1">{errors.studentName}</p>}
        </div>

        <div>
          <label htmlFor="adm-mobile" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="adm-mobile"
            name="mobile"
            type="tel"
            value={values.mobile}
            onChange={(e) => setValues({ ...values, mobile: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
            placeholder="10-digit mobile number"
            required
          />
          {errors.mobile && <p className="text-xs text-[#9E2424] mt-1">{errors.mobile}</p>}
        </div>

        <div>
          <label htmlFor="adm-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
            Email Address *
          </label>
          <input
            id="adm-email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
            placeholder="student@example.com"
            required
          />
          {errors.email && <p className="text-xs text-[#9E2424] mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="adm-course" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
            Interested Course *
          </label>
          <select
            id="adm-course"
            name="interestedCourse"
            value={values.interestedCourse}
            onChange={(e) => setValues({ ...values, interestedCourse: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
            required
          >
            <option value="">Select a course...</option>
            {COURSES.map((c) => (
              <option key={c.id} value={c.shortName}>
                {c.name} ({c.institute})
              </option>
            ))}
          </select>
          {errors.interestedCourse && <p className="text-xs text-[#9E2424] mt-1">{errors.interestedCourse}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="adm-qual" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
          Previous Qualification *
        </label>
        <input
          id="adm-qual"
          name="previousQualification"
          type="text"
          value={values.previousQualification}
          onChange={(e) => setValues({ ...values, previousQualification: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
          placeholder="e.g., 10+2 CBSE (PCM) or B.Sc. (Biology)"
          required
        />
        {errors.previousQualification && <p className="text-xs text-[#9E2424] mt-1">{errors.previousQualification}</p>}
      </div>

      <div>
        <label htmlFor="adm-msg" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
          Message / Questions
        </label>
        <textarea
          id="adm-msg"
          name="message"
          rows={3}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
          placeholder="Any queries regarding scholarships, CCSU registration, or campus visit..."
        />
        {errors.message && <p className="text-xs text-[#9E2424] mt-1">{errors.message}</p>}
      </div>

      {status === 'submitted' && (
        <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#EEF7F1] border border-[#14532D]/30 text-sm text-[#14532D]" role="status">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <strong>Enquiry Received:</strong> {serverNote}
          </div>
        </div>
      )}

      {status === 'preview-fallback' && (
        <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#FAF4E4] border border-[#C8A45D] text-sm text-[#0F1F38]" role="status">
          <AlertCircle className="w-5 h-5 text-[#B68F40] shrink-0 mt-0.5" />
          <div>
            <strong>Preview Notice (Not Official Submission):</strong> {serverNote}
          </div>
        </div>
      )}

      {status === 'error' && Object.keys(errors).length > 0 && (
        <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#FDF2F2] border border-[#9E2424]/30 text-sm text-[#9E2424]" role="alert">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>Please review and correct the highlighted fields above before submitting.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        <span>{status === 'submitting' ? 'Submitting Enquiry...' : 'Submit Admission Enquiry'}</span>
      </button>
    </form>
  );
};
