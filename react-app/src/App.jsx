import Navbar from './components/Navbar.jsx';
import useReveal from './hooks/useReveal.js';

import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Services from './sections/Services.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Education from './sections/Education.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

import './sections/hero-about.css';
import './sections/services-skills.css';
import './sections/projects.css';
import './sections/education-contact.css';

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
