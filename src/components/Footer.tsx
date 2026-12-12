import React from 'react';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { INSTITUTION, OFFICIAL_DOCUMENTS } from '../data/ritData';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#091424] text-[#FAF8F3] border-t border-[#C8A45D]/30">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/official/rit-logo.jpg"
                alt="Rudra Institute of Technology Emblem"
                referrerPolicy="no-referrer"
                className="h-11 w-11 rounded-full object-cover object-left border border-[#C8A45D]/60 bg-white shrink-0"
              />
              <div>
                <div className="font-editorial text-xl font-semibold text-[#FAF8F3]">
                  {INSTITUTION.name}
                </div>
                <div className="text-xs text-[#C8A45D]">
                  A Unit of {INSTITUTION.groupName} · Est. {INSTITUTION.established}
                </div>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F3]/75 leading-relaxed">
              Guided by the Upanishadic ideal <em>“{INSTITUTION.mottoSanskrit}”</em> ({INSTITUTION.mottoTranslation}),
              RIT Mawana Khurd imparts value-based, industry-connected higher education across Science, Computing, Management, Agriculture, Education, and Humanities.
            </p>
            <div className="text-xs text-[#EFE2BF]/80 font-tabular">
              {INSTITUTION.coordinates} · {INSTITUTION.elevation}
            </div>
          </div>

          {/* Institutional Navigation */}
          <div>
            <h3 className="font-editorial text-lg font-semibold text-[#EFE2BF] mb-4">
              Academic &amp; Campus Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/80">
              {[
                { label: 'About RIT & Leadership', route: 'about' as PageRoute },
                { label: 'Courses & Programs', route: 'courses' as PageRoute },
                { label: '2026-27 Fee Structure', route: 'admissions' as PageRoute, section: 'fee-structure' },
                { label: 'Campus Infrastructure', route: 'campus' as PageRoute },
                { label: 'Research & IQAC Cell', route: 'research' as PageRoute },
                { label: 'Training & Placements', route: 'placements' as PageRoute },
                { label: 'Student Wellness & Conduct', route: 'student-life' as PageRoute },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route, item.section)}
                    className="hover:text-[#C8A45D] transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified University & Statutory Portals */}
          <div>
            <h3 className="font-editorial text-lg font-semibold text-[#EFE2BF] mb-4">
              Official Portals &amp; Documents
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/80">
              <li>
                <a
                  href="https://www.ccsuniversity.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A45D] transition-colors"
                >
                  <span>CCSU Meerut Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://aktu.ac.in/circulars.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A45D] transition-colors"
                >
                  <span>AKTU Circulars</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://antiragging.in/affidavit_registration_disclaimer.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C8A45D] transition-colors"
                >
                  <span>UGC Anti-Ragging Affidavit</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              {OFFICIAL_DOCUMENTS.slice(0, 3).map((doc) => (
                <li key={doc.title}>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#C8A45D] transition-colors"
                  >
                    <span>{doc.title}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Campus Location */}
          <div>
            <h3 className="font-editorial text-lg font-semibold text-[#EFE2BF] mb-4">
              Contact &amp; Helpline
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A45D] mt-1 shrink-0" />
                <div>
                  <div>{INSTITUTION.addressLine1}</div>
                  <div>{INSTITUTION.addressLine2}</div>
                  <a
                    href={INSTITUTION.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#C8A45D] hover:underline mt-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A45D] mt-1 shrink-0" />
                <div className="grid grid-cols-1 gap-1 font-tabular">
                  {INSTITUTION.phones.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-[#C8A45D] transition-colors">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A45D] shrink-0" />
                <a href={`mailto:${INSTITUTION.email}`} className="hover:text-[#C8A45D] transition-colors">
                  {INSTITUTION.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/60">
          <div>
            © {new Date().getFullYear()} Rudra Institute of Technology, Mawana Khurd, Meerut. Official Portal Reference:{' '}
            <a href={INSTITUTION.officialWebsite} target="_blank" rel="noopener noreferrer" className="text-[#C8A45D] hover:underline">
              www.ritmrt.in
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => onNavigate('admissions')} className="hover:text-white">
              Admissions
            </button>
            <button type="button" onClick={() => onNavigate('student-life')} className="hover:text-white">
              Anti-Ragging &amp; Conduct
            </button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white">
              Contact Office
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
