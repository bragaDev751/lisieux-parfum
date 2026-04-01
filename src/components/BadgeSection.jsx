import { motion, useScroll, useTransform } from "framer-motion";

export default function BadgeSection() {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section className="h-[60vh] flex flex-col items-center justify-center bg-[#F9F9F9] overflow-hidden border-y border-zinc-100">
      <motion.div style={{ rotate }} className="w-32 h-32 md:w-48 md:h-48 opacity-10">
        {/* Aqui você coloca o SVG do símbolo que está no seu PDF */}
        <img src="/logo-simbolo.svg" alt="Símbolo Lisieux" className="w-full h-full object-contain" />
      </motion.div>
      
      <div className="absolute text-center pointer-events-none">
        <p className="text-[10px] tracking-[0.8em] uppercase text-zinc-400">
          Est. 2024 — Excellence
        </p>
      </div>
    </section>
  );
}