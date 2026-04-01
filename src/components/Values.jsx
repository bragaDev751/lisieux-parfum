import { motion } from "framer-motion";

const values = [
  { title: "Sofisticação", desc: "Curadoria de ingredientes nobres e raros." },
  { title: "Exclusividade", desc: "Fragrâncias que contam histórias únicas e pessoais." },
  { title: "Autenticidade", desc: "A expressão real e pura da sua personalidade." }
];

export default function Values() {
  return (
    <section className="relative py-40 bg-lisieux-black text-white overflow-hidden">
      {/* Elemento Decorativo de Fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800/10 via-lisieux-black to-lisieux-black pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[10px] tracking-[0.8em] text-lisieux-gold uppercase"
          >
            Nossos Pilares
          </motion.span>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-20">
          {values.map((v, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center flex flex-col items-center group"
            >
              {/* Círculo Minimalista ao redor do número ou ícone */}
              <div className="mb-8 relative flex items-center justify-center">
                <div className="w-12 h-12 border border-zinc-800 rounded-full group-hover:border-lisieux-gold transition-colors duration-500"></div>
                <span className="absolute text-[10px] text-zinc-600 font-serif">0{i+1}</span>
              </div>

              <h4 className="text-lg font-serif tracking-[0.3em] uppercase mb-4 group-hover:text-lisieux-gold transition-colors duration-500">
                {v.title}
              </h4>
              
              <div className="w-8 h-[1px] bg-zinc-800 mb-6 group-hover:w-16 group-hover:bg-lisieux-gold transition-all duration-700"></div>
              
              <p className="text-zinc-500 font-light text-xs leading-relaxed uppercase tracking-widest max-w-[200px]">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}