export default function Footer() {
  return (
    <footer id="contact" className="bg-lisieux-black text-white pt-24 pb-12 px-10 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16 mb-24">
        <div className="space-y-6">
          <h4 className="font-serif text-2xl tracking-widest uppercase">Lisieux</h4>
          <p className="text-xs text-zinc-500 leading-loose tracking-widest uppercase">
            A elegância atemporal e a busca pela excelência em cada detalhe.
          </p>
        </div>
        
        <div className="flex flex-col space-y-4 text-[10px] tracking-[0.3em] uppercase text-zinc-400">
          <span className="text-white mb-2 font-medium tracking-[0.5em]">Navegação</span>
          <a href="#home" className="hover:text-lisieux-gold transition-colors">Início</a>
          <a href="#about" className="hover:text-lisieux-gold transition-colors">A Marca</a>
          <a href="#gallery" className="hover:text-lisieux-gold transition-colors">Galeria</a>
        </div>

        <div className="flex flex-col space-y-4 text-[10px] tracking-[0.3em] uppercase text-zinc-400">
          <span className="text-white mb-2 font-medium tracking-[0.5em]">Social</span>
          <a href="#" className="hover:text-lisieux-gold transition-colors italic">Instagram</a>
          <a href="#" className="hover:text-lisieux-gold transition-colors italic">LinkedIn</a>
        </div>
      </div>

      <div className="text-center pt-12 border-t border-zinc-900">
        <p className="text-[9px] tracking-[0.5em] text-zinc-600 uppercase">
          © 2026 Lisieux Parfum • Criado para Ser Eterno
        </p>
      </div>
    </footer>
  );
}