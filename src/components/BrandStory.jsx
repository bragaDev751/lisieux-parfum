import { motion } from "framer-motion";

export default function BrandStory() {
  return (
    <section className="py-32 bg-white text-lisieux-black px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7 space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight">
            Uma jornada entre a <br />
            <span className="italic text-zinc-400 font-light">tradição e o amanhã.</span>
          </h2>
          <p className="max-w-md text-zinc-500 font-light leading-relaxed">
            Cada fragrância Lisieux é o resultado de anos de pesquisa e paixão. Não criamos apenas perfumes; 
            eternizamos momentos em frascos de cristal, respeitando o tempo de maturação de cada essência.
          </p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="md:col-span-5 aspect-[3/4] bg-zinc-100 overflow-hidden"
        >
          <img src="/embalagem.jpg" alt="Detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
        </motion.div>
      </div>
    </section>
  );
}