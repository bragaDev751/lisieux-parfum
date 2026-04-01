import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BrandStory from './components/BrandStory';
import Aroma from './components/Aroma';
import Values from './components/Values';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  useEffect(() => {
    // 1. Configuração do Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. FUNÇÃO MÁGICA: Faz os botões da Navbar funcionarem com o Lenis
    const handleAnchorClick = (e) => {
      const targetLink = e.target.closest('a[href^="#"]');
      if (targetLink) {
        e.preventDefault();
        const targetId = targetLink.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Faz o scroll suave até o ID, com um pequeno desconto (offset) por causa da Navbar fixa
          lenis.scrollTo(targetElement, {
            offset: -80, 
            duration: 1.5
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <main className="relative bg-lisieux-black selection:bg-lisieux-gold selection:text-white font-sans">
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <BrandStory />
      <Aroma />
      <Values />
      <Gallery />
      <Footer />
    </main>
  );
}

export default App;