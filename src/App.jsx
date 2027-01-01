import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import { useAuth } from './context/AuthContext.jsx';
import DemoBanner from './components/DemoBanner.jsx';

const Chapters = lazy(() => import('./pages/Chapters.jsx'));
const Issue = lazy(() => import('./pages/Issue.jsx'));
const Lesson = lazy(() => import('./pages/Lesson.jsx'));
const Labs = lazy(() => import('./pages/Labs.jsx'));
const Experiment = lazy(() => import('./pages/Experiment.jsx'));
const LogicLab = lazy(() => import('./features/labs/LogicLab.jsx'));
const SoundLab = lazy(() => import('./features/labs/SoundLab.jsx'));
const BuildLab = lazy(() => import('./features/labs/BuildLab.jsx'));
const Museum = lazy(() => import('./pages/Museum.jsx'));
const CaseFiles = lazy(() => import('./pages/CaseFiles.jsx'));
const Notebook = lazy(() => import('./pages/Notebook.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Profile = lazy(() => import('./pages/Profile.jsx'));
const Friends = lazy(() => import('./pages/Friends.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const Practice = lazy(() => import('./pages/Practice.jsx'));
const Glossary = lazy(() => import('./pages/Glossary.jsx'));
const Classroom = lazy(() => import('./pages/Classroom.jsx'));
const Careers = lazy(() => import('./pages/Careers.jsx'));
const Try = lazy(() => import('./pages/Try.jsx'));
const Families = lazy(() => import('./pages/Families.jsx'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function OnboardingGate() {
  const { needsOnboarding } = useAuth();
  const { pathname } = useLocation();
  if (needsOnboarding && pathname !== '/login') return <Navigate to="/login" replace />;
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTop />
      <OnboardingGate />
      <Navbar />
      <main id="main">
        <Suspense fallback={<div className="page-loading"><span className="spinner" /> Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapters" element={<Chapters />} />
            <Route path="/chapters/:unitId" element={<Issue />} />
            <Route path="/lesson/:lessonId" element={<Lesson />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/experiment" element={<Experiment />} />
            <Route path="/experiment" element={<Experiment />} />
            <Route path="/labs/logic" element={<LogicLab />} />
            <Route path="/labs/sound" element={<SoundLab />} />
            <Route path="/labs/build" element={<BuildLab />} />
            <Route path="/museum" element={<Museum />} />
            <Route path="/case-files" element={<CaseFiles />} />
            <Route path="/notebook" element={<Notebook />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/:uid" element={<Profile />} />
            <Route path="/friends" element={<Friends />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/glossary" element={<Glossary />} />
            <Route path="/classroom" element={<Classroom />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/try" element={<Try />} />
            <Route path="/families" element={<Families />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <DemoBanner />
    </>
  );
}
