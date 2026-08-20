import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-32 bg-black relative border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 lg:gap-32">
        
        <div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-px bg-white/30" />
            <h2 className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">Contato</h2>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.9]">
            CONECTE-SE <br/>CONOSCO
          </h2>
          <p className="text-zinc-400 font-light mb-16 text-lg max-w-md leading-relaxed">
            Dúvidas, agendamentos ou interesse comercial? Fale diretamente com a equipe.
          </p>

          <div className="flex flex-col border-t border-zinc-800">
            <div className="flex items-start gap-6 py-8 border-b border-zinc-800">
              <MapPin className="w-6 h-6 text-white shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="text-white font-black uppercase tracking-tight mb-2">Localização SENAI</h4>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">
                  Rua Exemplo de Endereço, 123<br />
                  Distrito Industrial, Cidade - UF<br />
                  CEP: 00000-000
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 py-8 border-b border-zinc-800">
              <Mail className="w-6 h-6 text-white shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="text-white font-black uppercase tracking-tight mb-2">E-mail Comercial</h4>
                <p className="text-zinc-400 text-sm font-light">
                  contato@senaifrc.com.br
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 py-8 border-b border-zinc-800">
              <Phone className="w-6 h-6 text-white shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h4 className="text-white font-black uppercase tracking-tight mb-2">Telefone</h4>
                <p className="text-zinc-400 text-sm font-light">
                  +55 (00) 0000-0000
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 p-10 lg:p-12">
          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Nome Completo</label>
              <input 
                type="text" 
                className="w-full bg-black border border-zinc-800 px-5 py-4 text-white focus:outline-none focus:border-white transition-colors rounded-none"
                placeholder="Seu nome"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Empresa (Opcional)</label>
              <input 
                type="text" 
                className="w-full bg-black border border-zinc-800 px-5 py-4 text-white focus:outline-none focus:border-white transition-colors rounded-none"
                placeholder="Sua empresa"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">E-mail</label>
              <input 
                type="email" 
                className="w-full bg-black border border-zinc-800 px-5 py-4 text-white focus:outline-none focus:border-white transition-colors rounded-none"
                placeholder="seu@email.com"
              />
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Mensagem</label>
              <textarea 
                rows={5}
                className="w-full bg-black border border-zinc-800 px-5 py-4 text-white focus:outline-none focus:border-white transition-colors resize-none rounded-none"
                placeholder="Como podemos colaborar?"
              />
            </div>

            <button className="w-full py-5 mt-4 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3">
              Enviar Mensagem
              <Send className="w-4 h-4" strokeWidth={3} />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
