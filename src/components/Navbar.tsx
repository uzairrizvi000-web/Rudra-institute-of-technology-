import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { INSTITUTION } from '../data/ritData';

export type PageRoute =
  | 'home'
  | 'about'
  | 'academics'
  | 'courses'
  | 'admissions'
  | 'campus'
  | 'research'
  | 'placements'
  | 'student-life'
  | 'news'
  | 'gallery'
  | 'contact';

interface NavSubLink {
  label: string;
  route: PageRoute;
  sectionId?: string;
  description?: string;
}

interface NavItem {
  id: string;
  label: string;
  route: PageRoute;
  dropdown?: NavSubLink[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', route: 'home' },
  {
    id: 'about',
    label: 'About RIT',
    route: 'about',
    dropdown: [
      { label: 'History & Founder (Est. 2010)', route: 'about', sectionId: 'history', description: 'Founded by Dr. Somendra Tomar' },
      { label: 'Vision, Mission & Core Values', route: 'about', sectionId: 'vision', description: 'Upanishadic ideal: Atmanam Vidhi' },
      { label: 'Leadership & Governance', route: 'about', sectionId: 'leadership', description: 'Board of Management & Academic Council' },
      { label: 'Milestones & Sister Institutions', route: 'about', sectionId: 'milestones', description: 'RIT Mawana & Rudra Group distinction' },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    route: 'academics',
    dropdown: [
      { label: 'Academics Overview', route: 'academics', sectionId: 'overview', description: 'Inquiry-driven theoretical & practical rigor' },
      { label: 'Courses & Programs Directory', route: 'courses', description: 'Search UG, PG & Diploma programs' },
      { label: 'Departments & Divisions', route: 'academics', sectionId: 'departments', description: 'Science, Agriculture, CS, Management & Humanities' },
      { label: 'Academic Calendar & Regulations', route: 'academics', sectionId: 'regulations', description: 'Ordinances, IQAC & advisory council' },
    ],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    route: 'admissions',
    dropdown: [
      { label: 'Fee Structure 2026-27', route: 'admissions', sectionId: 'fee-structure', description: 'Complete 3,260-seat intake & annual fees' },
      { label: 'Admission Process & Eligibility', route: 'admissions', sectionId: 'process', description: 'Step-by-step intake & required documents' },
      { label: 'Admission Enquiry Form', route: 'admissions', sectionId: 'enquiry-form', description: 'Submit an official admission enquiry' },
      { label: 'Brochure & FAQs', route: 'admissions', sectionId: 'brochure', description: 'Download official PDFs & prospectus' },
    ],
  },
  {
    id: 'campus',
    label: 'Campus Life',
    route: 'campus',
    dropdown: [
      { label: 'Campus & Infrastructure', route: 'campus', description: 'Academic blocks, ICT labs, library & auditorium' },
      { label: 'Sports, Gym & Sustainability', route: 'campus', sectionId: 'sports', description: 'Badminton hall, cricket, solar energy & greenery' },
      { label: 'Student Life & Wellness', route: 'student-life', description: 'Clubs, handbook, code of conduct & anti-ragging' },
    ],
  },
  { id: 'research', label: 'Research', route: 'research' },
  { id: 'placements', label: 'Placements', route: 'placements' },
  { id: 'news', label: 'News & Events', route: 'news' },
  { id: 'gallery', label: 'Gallery', route: 'gallery' },
  { id: 'contact', label: 'Contact', route: 'contact' },
];

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  isHeroTransparent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  isHeroTransparent = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const hoverOpenedRef = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuId(null);
        hoverOpenedRef.current = null;
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        hoverOpenedRef.current = null;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const solidHeader = scrolled || !isHeroTransparent || openMenuId !== null;

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setOpenMenuId(null);
    hoverOpenedRef.current = null;
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-[#0F1F38] text-[#FAF8F3] border-b border-[#C8A45D]/25 shadow-md'
          : 'bg-[#091424]/75 text-[#FAF8F3] border-b border-white/10'
      }`}
    >
      {/* Compact Institutional Announcement Bar */}
      <div className="bg-[#091424] text-[#EFE2BF] border-b border-[#C8A45D]/20 text-xs">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 truncate">
            <span className="font-semibold text-[#C8A45D] shrink-0">Session 2026-27</span>
            <span aria-hidden="true" className="text-white/30 hidden sm:inline">·</span>
            <span className="truncate text-[#FAF8F3]/90">
              CCSU Admissions &amp; Parishram 2026 Scholarship Updates — Fee Structure 2026-27 Published
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${INSTITUTION.phones[0].tel}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C8A45D] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#C8A45D]" />
              <span className="font-tabular">{INSTITUTION.phones[0].display}</span>
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick('admissions', 'fee-structure')}
              className="underline underline-offset-2 text-[#EFE2BF] hover:text-white whitespace-nowrap"
            >
              View 2026-27 Fees
            </button>
          </div>
        </div>
      </div>

      {/* Primary Navigation Row */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left shrink-0 group focus-visible:outline-2 focus-visible:outline-[#C8A45D] rounded"
        >
          <img
            src="/images/official/rit-logo.jpg"
            alt="Rudra Institute of Technology Emblem"
            referrerPolicy="no-referrer"
            className="h-9 w-9 2xl:h-10 2xl:w-10 rounded-full object-cover object-left border border-[#C8A45D]/60 bg-white shrink-0"
          />
          <span className="font-editorial text-base sm:text-lg xl:text-[17px] 2xl:text-xl font-semibold tracking-tight text-[#FAF8F3] whitespace-nowrap">
            Rudra Institute of Technology
          </span>
        </button>

        {/* Desktop Mega-Menu Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1" aria-label="Main institutional navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'academics' && currentRoute === 'courses') ||
              (item.route === 'campus' && currentRoute === 'student-life');
            const isOpen = openMenuId === item.id;

            if (!item.dropdown) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`px-2 2xl:px-2.5 py-2 text-[12px] 2xl:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[#EFE2BF] border-[#C8A45D]'
                      : 'text-[#FAF8F3]/85 border-transparent hover:text-white hover:border-[#C8A45D]/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <div
                key={item.id}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    hoverOpenedRef.current = item.id;
                    setOpenMenuId(item.id);
                  }
                }}
                onMouseLeave={() => {
                  hoverOpenedRef.current = null;
                  setOpenMenuId((prev) => (prev === item.id ? null : prev));
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => {
                    if (isOpen && hoverOpenedRef.current === item.id) {
                      handleLinkClick(item.route);
                      return;
                    }
                    hoverOpenedRef.current = null;
                    setOpenMenuId((prev) => (prev === item.id ? null : item.id));
                  }}
                  className={`inline-flex items-center gap-1 px-2 2xl:px-2.5 py-2 text-[12px] 2xl:text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-[#EFE2BF] border-[#C8A45D]'
                      : 'text-[#FAF8F3]/85 border-transparent hover:text-white hover:border-[#C8A45D]/50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#C8A45D]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-80 z-50">
                    <div className="bg-[#FAF8F3] text-[#131B26] rounded-md shadow-2xl border border-[#C8A45D]/40 p-2">
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => handleLinkClick(sub.route, sub.sectionId)}
                          className="w-full text-left px-3.5 py-2.5 rounded hover:bg-[#EFE2BF]/45 transition-colors block"
                        >
                          <div className="text-sm font-semibold text-[#0F1F38]">{sub.label}</div>
                          {sub.description && (
                            <div className="text-xs text-[#4B5563] mt-0.5">{sub.description}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('admissions', 'enquiry-form')}
            className="hidden sm:inline-flex items-center px-3.5 py-2 text-xs font-semibold tracking-wide bg-[#C8A45D] text-[#091424] rounded hover:bg-[#DFBE78] transition-colors whitespace-nowrap shrink-0"
          >
            Apply Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center p-2.5 min-w-[44px] min-h-[44px] text-[#FAF8F3] hover:bg-white/10 rounded transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="xl:hidden bg-[#0F1F38] text-[#FAF8F3] border-t border-[#C8A45D]/25 max-h-[82vh] overflow-y-auto"
          role="dialog"
          aria-label="Mobile navigation menu"
        >
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const expanded = mobileExpandedId === item.id;
              return (
                <div key={item.id} className="border-b border-white/10 last:border-b-0 pb-1">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.route)}
                      className={`flex-1 text-left py-2.5 px-2 text-sm font-medium ${
                        currentRoute === item.route ? 'text-[#C8A45D]' : 'text-[#FAF8F3]'
                      }`}
                    >
                      {item.label}
                    </button>
                    {item.dropdown && (
                      <button
                        type="button"
                        onClick={() => setMobileExpandedId(expanded ? null : item.id)}
                        className="p-2.5 text-[#EFE2BF]"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={expanded}
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>
                  {item.dropdown && expanded && (
                    <div className="pl-4 pb-2 space-y-1">
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.label}
                          type="button"
                          onClick={() => handleLinkClick(sub.route, sub.sectionId)}
                          className="w-full text-left py-2 px-2 text-xs text-[#EFE2BF]/90 hover:text-white block"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => handleLinkClick('admissions', 'enquiry-form')}
                className="w-full py-3 text-sm font-semibold bg-[#C8A45D] text-[#091424] rounded"
              >
                Apply for Admission (2026-27)
              </button>
              <a
                href={`tel:${INSTITUTION.phones[0].tel}`}
                className="w-full py-2.5 text-center text-xs text-[#EFE2BF] border border-[#C8A45D]/40 rounded"
              >
                Call Helpline: {INSTITUTION.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
