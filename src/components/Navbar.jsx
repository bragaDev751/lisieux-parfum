import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Aroma", href: "#aroma" },
    { name: "Galeria", href: "#gallery" },
    { name: "Contato", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-500 px-6 md:px-12 ${
        scrolled 
          ? "bg-lisieux-black py-4 border-b border-white/5" 
          : "bg-lisieux-black py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Lado Esquerdo: Logo */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl md:text-2xl font-serif tracking-[0.3em] uppercase text-white"
        >
          Lisieux
        </motion.div>

        {/* Centro/Direita: Links de Navegação */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative text-[10px] tracking-[0.3em] uppercase font-light text-white/70 hover:text-lisieux-gold transition-colors duration-300 group"
            >
              {link.name}
              {/* Linha animada embaixo do link ao passar o mouse */}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-lisieux-gold transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>

        {/* Lado Direito: Call to Action ou Badge */}
        <div className="hidden md:block">
          <span className="text-[9px] tracking-[0.4em] text-zinc-500 uppercase border border-zinc-800 px-4 py-2">
            Privé
          </span>
        </div>

        <div className="md:hidden text-white text-[10px] tracking-widest uppercase">
          Menu
        </div>
      </div>
    </nav>
  );
}