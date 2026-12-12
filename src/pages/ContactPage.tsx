import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { INSTITUTION } from '../data/ritData';
import { type ContactFormValues, type ValidationErrors, validateContactForm } from '../utils/validation';

export const ContactPage: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactFormValues>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'preview-fallback' | 'error'>('idle');
  const [serverNote, setServerNote] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateContactForm(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const body = new URLSearchParams({
        'form-name': 'rit-contact',
        'bot-field': '',
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      const contentType = res.headers.get('content-type') || '';
      const looksLikeNetlifyCapture = res.ok && !contentType.includes('text/html');

      if (looksLikeNetlifyCapture) {
        setStatus('submitted');
        setServerNote('Your message has been delivered via Netlify Forms to RIT Administration.');
      } else {
        setStatus('preview-fallback');
        setServerNote(
          `Message validated locally. Because this local preview server does not host Netlify’s live form endpoint, please email ${INSTITUTION.email} or call ${INSTITUTION.phones[0].display} directly.`
        );
      }
    } catch {
      setStatus('error');
      setServerNote('Network error submitting message. Please contact ritmawana2@gmail.com directly.');
    }
  };

  return (
    <div className="pt-32 pb-20 bg-[#FAF8F3]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="border-b border-[#D8D0C0] pb-8">
          <div className="text-xs uppercase tracking-[0.18em] text-[#9E2424] font-semibold">
            Institutional Contact &amp; Campus Directions
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#0F1F38] mt-2">
            Contact Rudra Institute of Technology
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#374151] max-w-3xl leading-relaxed">
            Reach our Administrative Office, Account Cell (Room G-01), or Admission Helplines in Mawana Khurd, Meerut.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0F1F38] text-[#FAF8F3] rounded-lg p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <div>
                  <div className="font-editorial text-xl font-semibold text-white">{INSTITUTION.name}</div>
                  <div className="text-sm text-[#FAF8F3]/80 mt-1">
                    {INSTITUTION.addressLine1}, {INSTITUTION.addressLine2}
                  </div>
                  <div className="text-xs text-[#C8A45D] font-tabular mt-1">{INSTITUTION.coordinates}</div>
                  <a
                    href={INSTITUTION.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-semibold text-[#EFE2BF] underline underline-offset-4 hover:text-white"
                  >
                    <span>Open in Google Maps (Directions)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-white/15">
                <Phone className="w-5 h-5 text-[#C8A45D] mt-1 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#C8A45D] font-semibold mb-1.5">
                    Official Phone Numbers (Click to Call)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-tabular text-sm">
                    {INSTITUTION.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-[#C8A45D]">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-white/15">
                <Mail className="w-5 h-5 text-[#C8A45D] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#C8A45D] font-semibold mb-1">
                    Official Email
                  </div>
                  <a href={`mailto:${INSTITUTION.email}`} className="text-sm hover:text-[#C8A45D]">
                    {INSTITUTION.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#D8D0C0] rounded-lg overflow-hidden">
              <iframe
                title="Rudra Institute of Technology Mawana Khurd Map"
                src={INSTITUTION.mapsEmbedUrl}
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              name="rit-contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#D8D0C0] rounded-lg p-6 sm:p-8 space-y-5"
            >
              <input type="hidden" name="form-name" value="rit-contact" />
              <p className="hidden">
                <label>
                  Leave empty: <input name="bot-field" />
                </label>
              </p>

              <div>
                <h2 className="font-editorial text-3xl font-semibold text-[#0F1F38]">
                  Send a Message to the Institute
                </h2>
                <p className="text-sm text-[#4B5563] mt-1">
                  For academic verification, fee enquiries, campus visits, or administrative assistance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
                    required
                  />
                  {errors.fullName && <p className="text-xs text-[#9E2424] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
                    required
                  />
                  {errors.email && <p className="text-xs text-[#9E2424] mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => setValues({ ...values, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
                  />
                  {errors.phone && <p className="text-xs text-[#9E2424] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => setValues({ ...values, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
                    required
                  />
                  {errors.subject && <p className="text-xs text-[#9E2424] mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-wider text-[#0F1F38] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#D4CCB8] rounded bg-[#FAF8F3] focus:bg-white focus:outline-none focus:border-[#0F1F38]"
                  required
                />
                {errors.message && <p className="text-xs text-[#9E2424] mt-1">{errors.message}</p>}
              </div>

              {status === 'submitted' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#EEF7F1] border border-[#14532D]/30 text-sm text-[#14532D]" role="status">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{serverNote}</span>
                </div>
              )}

              {status === 'preview-fallback' && (
                <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#FAF4E4] border border-[#C8A45D] text-sm text-[#0F1F38]" role="status">
                  <AlertCircle className="w-5 h-5 text-[#B68F40] shrink-0 mt-0.5" />
                  <span>{serverNote}</span>
                </div>
              )}

              {status === 'error' && Object.keys(errors).length > 0 && (
                <div className="flex items-start gap-2.5 p-3.5 rounded bg-[#FDF2F2] border border-[#9E2424]/30 text-sm text-[#9E2424]" role="alert">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>Please correct the highlighted fields above.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#0F1F38] text-[#EFE2BF] rounded hover:bg-[#182E52] transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
