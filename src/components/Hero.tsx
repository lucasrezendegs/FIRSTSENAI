import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToTeams = () => {
    document.querySelector('#teams')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-28 pb-8 overflow-hidden bg-black">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black z-10 opacity-60" />
        {/* FOTO: Imagem de fundo do robô ou da oficina */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')] 
          bg-cover bg-center mix-blend-luminosity grayscale opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10" />
        
        {/* Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] z-10 rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] z-10 rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-20 px-6 lg:px-12 flex-1 flex flex-col justify-center">
        <div className="max-w-[1440px] mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-px bg-white/30" />
            <span className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">
              Moldando Líderes da Indústria 4.0
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[8.5rem] font-black tracking-tighter text-white uppercase leading-[0.85]"
          >
            MÁQUINAS QUE<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-600">FORJAM LÍDERES</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-6 md:mt-8 text-zinc-400 text-base md:text-lg lg:text-xl max-w-2xl font-light leading-relaxed"
          >
            As equipes Robot's District (#9484) e Federal Force (#10466) do SENAI unem engenharia avançada e paixão para competir no maior palco de robótica do mundo.
          </motion.p>
        </div>
      </div>

      {/* Brutalist Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-20 w-full max-w-[1440px] mx-auto px-6 lg:px-12 mt-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-zinc-800">
          {[
            { label: 'Equipes de Elite', value: '02' },
            { label: 'Alunos Impactados', value: '+90 mil' },
            { label: 'Meses de Projeto', value: '08' },
            { label: 'Países competindo', value: '+50' }
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col py-6 md:py-10 border-r border-zinc-800 last:border-r-0 pr-6">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">{stat.value}</span>
              <span className="text-[10px] text-zinc-500 mt-2 uppercase tracking-[0.2em] font-bold">{stat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
