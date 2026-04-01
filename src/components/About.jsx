import { motion } from "framer-motion";
export default function About() {
  return (
<section id="about" className="py-32 px-6 md:px-10 bg-white text-lisieux-black overflow-hidden">      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          
         {/* Lado Esquerdo: Imagem Sem Cortes */}
<motion.div
  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
  whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
  viewport={{ once: true }}
  transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
  /* Removemos o 'aspect-ratio' e deixamos a largura total */
  className="relative w-full flex items-center justify-center bg-white"
>
  <motion.img
    initial={{ scale: 1.1, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    transition={{ duration: 1.6 }}
    src="/embalagem.jpg"
    alt="Lisieux Parfum Bottle"
    /* 'h-auto' faz a imagem ocupar a altura real dela sem cortar nada */
    className="w-full h-auto max-h-[70vh] object-contain" 
  />
</motion.div>

          {/* Lado Direito: Texto */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm tracking-[0.4em] text-lisieux-gold uppercase font-light"
            >
              Nossa Essência
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-5xl font-serif leading-tight"
            >
              A elegância atemporal e a busca pela{" "}
              <span className="italic font-light">excelência</span>.
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="space-y-6 text-zinc-500 font-light leading-relaxed text-lg"
            >
              <p>
                A Lisieux Parfum nasce do desejo de unir sofisticação,
                exclusividade e autenticidade. Inspirada na tradição das grandes
                casas de perfume, carrega em sua essência o cuidado com cada
                detalhe.
              </p>
              <p>
                Valorizamos ingredientes nobres e processos rigorosos para criar
                composições que despertam emoções e refletem personalidades
                únicas.
              </p>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="group relative pt-4 text-sm tracking-ultra-wide uppercase overflow-hidden"
            >
              <span className="relative z-10 group-hover:text-lisieux-gold transition-colors duration-300">
                Descubra a Coleção
              </span>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-lisieux-black group-hover:bg-lisieux-gold transition-all duration-300"></div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}