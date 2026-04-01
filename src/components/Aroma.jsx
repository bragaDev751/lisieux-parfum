import { motion } from "framer-motion";

export default function Aroma() {
  return (
<section id="aroma" className="py-20 md:py-24 bg-white text-lisieux-black px-6">      <div className="max-w-3xl mx-auto text-center space-y-8">
        
        {/* Identificador da seção menor e mais discreto */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <span className="text-[9px] tracking-[0.5em] uppercase text-zinc-400 font-light mb-4">
            L'Atmosphère
          </span>
          <div className="w-8 h-[1px] bg-lisieux-gold/50"></div>
        </motion.div>
        
        {/* Frase com tamanho reduzido e mais harmônica */}
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-2xl md:text-4xl font-serif leading-[1.5] tracking-tight text-zinc-800"
        >
          "Composições que despertam emoções, <br className="hidden md:block" /> 
          resgatam memórias e refletem <span className="italic font-light">personalidades únicas</span>."
        </motion.h2>
        
        {/* Linha final mais curta */}
        <motion.div 
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1 }}
          className="w-[1px] h-12 bg-lisieux-gold/30 mx-auto origin-top"
        ></motion.div>
      </div>
    </section>
  );
}