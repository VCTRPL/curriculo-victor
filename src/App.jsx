import { useState } from 'react';
import Header from './components/Header.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Idioma atual do site: 'pt' ou 'en'
  const [idioma, setIdioma] = useState('pt');

  return (
    <>
      <Header idioma={idioma} setIdioma={setIdioma} />
      <main>
        <About idioma={idioma} />
        <Projects idioma={idioma} />
        <Experience idioma={idioma} />
        <Contact idioma={idioma} />
      </main>
      <Footer />
    </>
  );
}
