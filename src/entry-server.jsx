import { renderToString } from 'react-dom/server';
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

export function render() {
  const html = renderToString(
    <div className="app-container">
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
    </div>
  );
  return html;
}
