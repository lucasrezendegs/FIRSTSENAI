import { ExternalLink, Target, Wrench, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function Teams() {
  return (
    <section id="teams" className="py-32 bg-black relative overflow-hidden border-t border-zinc-800">
      
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-px bg-white/30" />
              <h2 className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">Nossas Equipes</h2>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-[0.9]">
              DUAS MÁQUINAS.<br/>UM PROPÓSITO.
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-32">
          
          {/* ROBOT'S DISTRICT #9484 */}
          <div className="group relative w-full grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="order-2 lg:order-1 flex flex-col">
              <div className="mb-8">
                <p className="text-[10px] text-purple-400 font-bold tracking-[0.3em] uppercase mb-4">EST. 2023 | SÃO PAULO</p>
                <h3 className="text-5xl md:text-[5rem] font-black text-white mb-2 leading-[0.85] tracking-tighter uppercase">ROBOT'S<br/><span className="text-purple-600">DISTRICT</span></h3>
              </div>
              
              <p className="text-zinc-400 font-light leading-relaxed mb-12 text-lg max-w-md">
                Focada em excelência mecânica e arquitetura modular. A Robot's District se destaca por sistemas de admissão ultrarrápidos e um chassi otimizado para agilidade extrema.
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-12">
                <div>
                  <span className="block text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase mb-3">Foco Técnico</span>
                  <ul className="text-white text-sm space-y-2 font-medium tracking-wide">
                    <li>Design CAD 3D</li>
                    <li>Visão Computacional</li>
                    <li>Chassi WCD</li>
                  </ul>
                </div>
                <div>
                  <span className="block text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase mb-3">Destaques</span>
                  <ul className="text-white text-sm space-y-2 font-medium tracking-wide">
                    <li>Rookie All-Star</li>
                    <li>Design Industrial</li>
                    <li>Impacto Social</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 relative w-full aspect-square md:aspect-[4/3] bg-zinc-900 overflow-hidden">
              <div className="absolute inset-0 bg-purple-900 mix-blend-multiply opacity-50 z-10" />
              {/* FOTO: Robô ou Equipe Robot's District */}
              <img 
                src="https://images.unsplash.com/photo-1535378273068-9bb67d5beacd?q=80&w=2070&auto=format&fit=crop" 
                alt="Robot's District Robot"
                className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Massive Number */}
              <div className="absolute top-8 right-8 z-20 text-[6rem] md:text-[8rem] font-black text-white leading-none tracking-tighter">
                #9484
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-zinc-800" />

          {/* FEDERAL FORCE #10466 */}
          <div className="group relative w-full grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-zinc-900 overflow-hidden">
              <div className="absolute inset-0 bg-blue-900 mix-blend-multiply opacity-50 z-10" />
              {/* FOTO: Robô ou Equipe Federal Force */}
              <img 
                src="https://images.unsplash.com/photo-1517077304055-6e89abf092ba?q=80&w=2069&auto=format&fit=crop" 
                alt="Federal Force Robot"
                className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000"
              />
              {/* Massive Number */}
              <div className="absolute bottom-8 left-8 z-20 text-[6rem] md:text-[8rem] font-black text-white leading-none tracking-tighter">
                #10466
              </div>
            </div>

            <div className="flex flex-col">
              <div className="mb-8">
                <p className="text-[10px] text-blue-400 font-bold tracking-[0.3em] uppercase mb-4">EST. 2024 | DISTRITO FEDERAL</p>
                <h3 className="text-5xl md:text-[5rem] font-black text-white mb-2 leading-[0.85] tracking-tighter uppercase">FEDERAL<br/><span className="text-blue-600">FORCE</span></h3>
              </div>
              
              <p className="text-zinc-400 font-light leading-relaxed mb-12 text-lg max-w-md">
                Impulsionada por estratégia de campo impecável e automação. Robôs capazes de suportar defesa pesada com escalada eficiente e rotinas autônomas de alta precisão.
              </p>

              <div className="grid grid-cols-2 gap-x-8 gap-y-12">
                <div>
                  <span className="block text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase mb-3">Foco Técnico</span>
                  <ul className="text-white text-sm space-y-2 font-medium tracking-wide">
                    <li>Swerve Drive</li>
                    <li>Sistemas Pneumáticos</li>
                    <li>Alta Automação</li>
                  </ul>
                </div>
                <div>
                  <span className="block text-[10px] text-zinc-500 font-bold tracking-[0.2em] uppercase mb-3">Destaques</span>
                  <ul className="text-white text-sm space-y-2 font-medium tracking-wide">
                    <li>Estratégia de Defesa</li>
                    <li>Controle Robusto</li>
                    <li>Código Avançado</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
