import { Trophy, Users, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutFRC() {
  return (
    <section id="frc" className="py-32 bg-black relative border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-px bg-white/30" />
                <h2 className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">O Maior Palco</h2>
              </div>
              <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                FIRST® <br />
                <span className="text-zinc-600">Robotics</span>
              </h3>
            </div>
            
            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-light max-w-xl">
              A FRC é a principal competição de robótica do mundo. Estudantes são desafiados a projetar, construir e programar robôs industriais em tempo recorde.
            </p>

            <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-zinc-800">
              <div>
                <h4 className="text-white font-black text-xl mb-3 tracking-tighter uppercase">Gracious Professionalism®</h4>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">Competição implacável e ganho mútuo não são ideias separadas. Respeito em alto nível.</p>
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-3 tracking-tighter uppercase">Coopertition®</h4>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">Inovar para vencer, cooperar para evoluir. Auxílio mútuo mesmo entre oponentes.</p>
              </div>
            </div>
          </div>

          <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <div className="absolute inset-0 bg-black" />
            {/* FOTO: Arena da FRC / Competição em andamento */}
            <img 
              src="https://images.unsplash.com/photo-1563806283777-6262489c6dcb?q=80&w=2070&auto=format&fit=crop" 
              alt="FRC Competition Arena"
              className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-80"
            />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
              <div className="flex items-center gap-6">
                <Trophy className="w-12 h-12 text-white" strokeWidth={1} />
                <div>
                  <div className="text-3xl font-black text-white tracking-tighter uppercase">Esporte para a Mente™</div>
                  <div className="text-sm text-zinc-400 mt-1 uppercase tracking-widest font-bold text-[10px]">Onde todos viram profissionais.</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
