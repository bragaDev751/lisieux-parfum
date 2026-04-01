import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center bg-lisieux-black overflow-hidden">
      <motion.div style={{ y, opacity }} className="z-10 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-[10px] tracking-[0.8em] text-lisieux-gold uppercase mb-4 block"
        >
          Haute Parfumerie
        </motion.span>
        
        <h1 className="text-7xl md:text-9xl font-serif tracking-tighter text-white uppercase">
          LISIEUX
        </h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="tracking-[1em] text-zinc-500 mt-4 text-[10px] uppercase font-light"
        >
          Parfum d'Exception
        </motion.p>
      </motion.div>

      {/* Background com leve movimento */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-[url('/frasco.jpg')] bg-cover bg-center grayscale"
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-lisieux-black/60 via-lisieux-black to-lisieux-black"></div>

      {/* Indicador de Scroll */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 w-[1px] h-12 bg-gradient-to-b from-lisieux-gold to-transparent"
      />
    </section>
  );
}