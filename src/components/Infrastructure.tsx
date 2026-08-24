import { Cpu, Wrench, Code, PenTool, Factory } from 'lucide-react';

const infrastructureItems = [
  {
    title: 'Usinagem & Fabricação',
    description: 'Tornos CNC, fresadoras e equipamentos industriais para transformar alumínio e policarbonato em peças de alta precisão.',
    icon: Wrench,
    image: '/usinagem.jpg',
    color: 'text-amber-500',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20'
  },
  {
    title: 'Projeto CAD 3D',
    description: 'Laboratórios equipados com softwares de ponta (SolidWorks, Onshape) para modelagem completa do robô antes da fabricação.',
    icon: PenTool,
    image: '/cad3d.png',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
    border: 'border-sky-400/20'
  },
  {
    title: 'Eletrônica & Pneumática',
    description: 'Bancadas de montagem e teste para o sistema nervoso do robô, integrando sensores avançados e atuadores de potência.',
    icon: Cpu,
    image: '/pneumatica.jpg',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20'
  },
  {
    title: 'Programação & Automação',
    description: 'Desenvolvimento em Java/C++ com controle PID, visão computacional (Limelight) e trajetórias autônomas complexas.',
    icon: Code,
    image: '/prog_auto.jpg',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    border: 'border-emerald-400/20'
  }
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-32 bg-black relative border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-px bg-white/30" />
              <h2 className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">Infraestrutura</h2>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
              A Força do <br/> <span className="text-zinc-600">SENAI</span>
            </h2>
          </div>
          <p className="text-lg text-zinc-400 font-light leading-relaxed max-w-md">
            Ambientes de aprendizagem transformados em verdadeiras linhas de montagem aeroespaciais.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 border-y border-l border-zinc-800">
          {infrastructureItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="relative p-10 border-r border-b md:border-b-0 border-zinc-800 flex flex-col justify-between min-h-[400px] group overflow-hidden bg-black hover:bg-transparent transition-colors"
              >
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover opacity-40 grayscale mix-blend-luminosity group-hover:opacity-80 group-hover:grayscale-0 group-hover:scale-110 group-hover:mix-blend-normal transition-all duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent group-hover:from-black/90 group-hover:via-black/30 transition-colors duration-700" />
                </div>

                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest group-hover:text-zinc-300 transition-colors">0{index + 1}</span>
                  <Icon className="w-8 h-8 text-white opacity-30 group-hover:opacity-100 transition-opacity" strokeWidth={1.5} />
                </div>
                
                <div className="relative z-10 mt-auto pt-16">
                  <h3 className="text-xl font-black text-white mb-4 tracking-tight uppercase group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed group-hover:text-zinc-200 transition-colors">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
