import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { BackToTop } from './components/BackToTop';
import { CourseModal } from './components/CourseModal';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Navbar, type PageRoute } from './components/Navbar';
import { COURSES, OFFICIAL_GALLERY, type GalleryItem } from './data/ritData';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { CampusPage } from './pages/CampusPage';
import { ContactPage } from './pages/ContactPage';
import { CoursesPage } from './pages/CoursesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { PlacementsPage } from './pages/PlacementsPage';
import { ResearchPage } from './pages/ResearchPage';
import { StudentLifePage } from './pages/StudentLifePage';

const ROUTE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  academics: '/academics',
  courses: '/courses',
  admissions: '/admissions',
  campus: '/campus',
  research: '/research',
  placements: '/placements',
  'student-life': '/student-life',
  news: '/news',
  gallery: '/gallery',
  contact: '/contact',
};

function pathToRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.keys(ROUTE_TO_PATH) as PageRoute[]).find(
    (r) => ROUTE_TO_PATH[r] === clean
  );
  return match ?? 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => pathToRoute(window.location.pathname));
  const [modalCourseId, setModalCourseId] = useState<string | null>(null);
  const [preselectedCourse, setPreselectedCourse] = useState<string>('');
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: OFFICIAL_GALLERY, index: null });

  useEffect(() => {
    const onPopState = () => setRoute(pathToRoute(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, sectionId?: string) => {
    const targetPath = ROUTE_TO_PATH[nextRoute];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleApplyCourse = useCallback(
    (courseName: string) => {
      setPreselectedCourse(courseName);
      navigate('admissions', 'enquiry-form');
    },
    [navigate]
  );

  const selectedCourse = COURSES.find((c) => c.id === modalCourseId) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#131B26]">
        <Navbar
          currentRoute={route}
          onNavigate={navigate}
          isHeroTransparent={route === 'home'}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
            >
              {route === 'home' && (
                <HomePage
                  onNavigate={navigate}
                  onSelectCourseForModal={setModalCourseId}
                  onApplyCourse={handleApplyCourse}
                  onOpenGalleryAt={(index) =>
                    setLightboxState({ items: OFFICIAL_GALLERY, index })
                  }
                />
              )}
              {route === 'about' && <AboutPage />}
              {route === 'academics' && <AcademicsPage onNavigate={navigate} />}
              {route === 'courses' && (
                <CoursesPage
                  onSelectCourseForModal={setModalCourseId}
                  onApplyCourse={handleApplyCourse}
                />
              )}
              {route === 'admissions' && (
                <AdmissionsPage
                  preselectedCourse={preselectedCourse}
                  onApplyCourse={handleApplyCourse}
                />
              )}
              {route === 'campus' && <CampusPage />}
              {route === 'research' && <ResearchPage />}
              {route === 'placements' && <PlacementsPage />}
              {route === 'student-life' && <StudentLifePage />}
              {route === 'news' && <NewsPage />}
              {route === 'gallery' && (
                <GalleryPage
                  onOpenGalleryAt={(items, index) => setLightboxState({ items, index })}
                />
              )}
              {route === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <BackToTop />

        <CourseModal
          course={selectedCourse}
          onClose={() => setModalCourseId(null)}
          onApply={handleApplyCourse}
        />

        <GalleryLightbox
          items={lightboxState.items}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState((s) => ({ ...s, index: null }))}
          onChangeIndex={(nextIndex) =>
            setLightboxState((s) => ({ ...s, index: nextIndex }))
          }
        />
      </div>
    </MotionConfig>
  );
}
