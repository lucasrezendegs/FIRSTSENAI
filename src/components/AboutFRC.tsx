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

          <div className="flex justify-center items-center opacity-80 hover:opacity-100 transition-opacity duration-500">
            <img 
              src="/first_robotics_logo.png" 
              alt="FIRST Robotics Competition Logo"
              className="w-full max-w-xs md:max-w-md lg:max-w-lg object-contain"
            />
          </div>

          <div className="relative w-full aspect-[16/9] lg:aspect-[16/4] lg:col-span-2 overflow-hidden mt-8">
            {/* FOTO: Arena da FRC / Competição em andamento */}
            <img 
              src="/images.jpg" 
              alt="FRC Competition Arena"
              className="absolute inset-0 w-full h-full object-cover"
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
