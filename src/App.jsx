import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Roadmap from './components/Roadmap';
import ContactJarvis from './components/ContactJarvis';
import FeedbackSection from './components/FeedbackSection';
import Footer from './components/Footer';
import NotificationPrompt from './components/NotificationPrompt';
import NotificationToast from './components/NotificationToast';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import useScrollReveal from './hooks/useScrollReveal';
import PageLoader from './components/PageLoader';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainSite() {
  useScrollReveal();

  return (
    <div className="app-container">
      <div className="bg-grid-overlay" />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Roadmap />
      <ContactJarvis />
      <FeedbackSection />
      <Footer />
      <NotificationPrompt />
      <NotificationToast />
    </div>
  );
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <PageLoader />
      <Routes>
        <Route path="/" element={<MainSite />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>

      <style>{`
        .app-container {
          position: relative;
          min-height: 100vh;
        }

        .bg-grid-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-size: 40px 40px;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
          pointer-events: none;
          z-index: -1;
        }

        .app-container::before {
          content: '';
          position: fixed;
          top: 10%;
          left: 10%;
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 255, 157, 0.08) 0%, transparent 70%);
          pointer-events: none;
          z-index: -2;
          animation: floatBlob1 20s ease-in-out infinite;
          will-change: transform;
        }

        .app-container::after {
          content: '';
          position: fixed;
          bottom: 10%;
          right: 10%;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, transparent 70%);
          pointer-events: none;
          z-index: -2;
          animation: floatBlob2 25s ease-in-out infinite;
          will-change: transform;
        }

        @keyframes floatBlob1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -20px) scale(1.05); }
          50% { transform: translate(-20px, 30px) scale(0.95); }
          75% { transform: translate(20px, 20px) scale(1.02); }
        }

        @keyframes floatBlob2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(-25px, 25px) scale(0.97); }
          50% { transform: translate(35px, -15px) scale(1.04); }
          75% { transform: translate(-15px, -30px) scale(0.98); }
        }
      `}</style>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
