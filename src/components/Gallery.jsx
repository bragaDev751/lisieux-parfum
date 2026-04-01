import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const images = [
  { title: "L'Art de l'Emballage", src: "/embalagem.jpg" },
  { title: "Coffret Signature", src: "/caixa.jpg" },
  { title: "Identité Visuelle", src: "/cartao.jpg" },

  { title: "L'Essence de Soi", src: "/515981753_17884176129327919_3097866821902827161_n.jpg" },
];

export default function Gallery() {
  const [width, setWidth] = useState(0);
  const carousel = useRef();

  useEffect(() => {
    const updateWidth = () => {
      if (carousel.current) {
        setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
      }
    };
    
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return (
<section id="gallery" className="py-24 md:py-32 bg-white overflow-hidden">      <div className="px-6 md:px-10 mb-12">
        <h2 className="text-[10px] tracking-ultra-wide uppercase text-lisieux-gold mb-2">Portfolio</h2>
        <h3 className="text-3xl md:text-4xl text-lisieux-black uppercase font-serif tracking-tight">
          O Design da <span className="italic font-light">Experiência</span>
        </h3>
      </div>

      <motion.div ref={carousel} className="cursor-grab active:cursor-grabbing">
        <motion.div 
          drag="x"
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-6 md:gap-10 px-6 md:px-10"
        >
         {images.map((img, i) => (
  <motion.div key={i} className="min-w-[280px] md:min-w-[450px] group">

    <div className="overflow-hidden aspect-[3/4] bg-white border border-zinc-100 flex items-center justify-center">
      <img 
        src={img.src} 
        alt={img.title} 
        loading="lazy"
        className="w-full h-full object-contain p-2 grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-[1.02]"
      />
    </div>
    <div className="mt-6">
      <p className="text-[10px] text-lisieux-gold mb-1 font-medium tracking-widest">0{i + 1}</p>
      <p className="text-[11px] tracking-[0.2em] uppercase text-lisieux-black font-semibold">
        {img.title}
      </p>
    </div>
  </motion.div>
))}
          
          <div className="min-w-[100px] h-full"></div>
        </motion.div>
      </motion.div>
    </section>
  );
}