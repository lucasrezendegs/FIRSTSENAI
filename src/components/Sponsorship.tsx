import { Check, Download, TrendingUp, Users, Leaf, ArrowRight } from 'lucide-react';
import { SponsorTier } from '../types';

const sponsorTiers: SponsorTier[] = [
  {
    name: 'Bronze',
    price: 'Apoio Inicial',
    benefits: ['Logo na camiseta da equipe', 'Menção nas redes sociais', 'Certificado de Apoiador'],
    color: 'bg-amber-700/10',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-700/30'
  },
  {
    name: 'Prata',
    price: 'Apoio Intermediário',
    benefits: ['Logo no robô (Pequeno)', 'Logo no banner do box', 'Post dedicado nas redes', 'Benefícios da Bronze'],
    color: 'bg-slate-300/10',
    textColor: 'text-slate-300',
    borderColor: 'border-slate-300/30'
  },
  {
    name: 'Ouro',
    price: 'Apoio Avançado',
    benefits: ['Logo no robô (Médio)', 'Adesivo em materiais promocionais', 'Visita da equipe à empresa', 'Benefícios da Prata'],
    color: 'bg-yellow-500/10',
    textColor: 'text-yellow-500',
    borderColor: 'border-yellow-500/30'
  },
  {
    name: 'Diamante',
    price: 'Patrocinador Master',
    benefits: ['Logo no robô (Grande/Destaque)', 'Nome da empresa em anúncios oficiais', 'Palestra exclusiva', 'Menção em entrevistas', 'Todos os benefícios'],
    color: 'bg-cyan-400/10',
    textColor: 'text-cyan-400',
    borderColor: 'border-cyan-400/30'
  }
];

export default function Sponsorship() {
  return (
    <section id="sponsorship" className="py-32 bg-black relative border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-px bg-white/30" />
              <h2 className="text-[10px] font-bold tracking-[0.4em] text-white uppercase">Patrocínio</h2>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.9]">
              ALIE SUA MARCA À <br/> <span className="text-zinc-600">INOVAÇÃO</span>
            </h2>
            <p className="text-lg text-zinc-400 font-light mb-12 max-w-lg leading-relaxed">
              Investir na robótica FRC do SENAI é posicionar sua marca diretamente com os futuros líderes tecnológicos e engenheiros da Indústria 4.0.
            </p>
            
            <div className="flex flex-col gap-6 max-w-md">
              <div className="border-b border-zinc-800 pb-4">
                <h4 className="text-white font-black uppercase tracking-tight text-xl mb-1">Impacto ESG Real</h4>
                <p className="text-sm text-zinc-400 font-light">Responsabilidade Social e Governança financiando educação STEM.</p>
              </div>
              <div className="border-b border-zinc-800 pb-4">
                <h4 className="text-white font-black uppercase tracking-tight text-xl mb-1">Talentos & Recrutamento</h4>
                <p className="text-sm text-zinc-400 font-light">Acesso antecipado aos melhores talentos técnicos da região.</p>
              </div>
            </div>
          </div>

          <div className="flex lg:justify-end">
            <div className="bg-zinc-950 border border-zinc-800 p-10 w-full max-w-md">
              <div className="mb-10">
                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Mídia Kit Oficial</h3>
                <p className="text-zinc-400 font-light text-sm leading-relaxed">Portfólio com métricas, alcances e oportunidades exclusivas de ROI.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-colors flex items-center justify-center gap-3">
                  <Download className="w-4 h-4" strokeWidth={3} />
                  Baixar PDF
                </button>
                <button className="w-full py-4 border border-zinc-700 text-white font-black uppercase tracking-widest text-xs hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3">
                  Falar no WhatsApp
                  <ArrowRight className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold tracking-[0.4em] text-zinc-500 uppercase mb-8 border-b border-zinc-800 pb-4">Cotas Oficiais</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-y border-l border-zinc-800">
            {sponsorTiers.map((tier, index) => (
              <div key={index} className="flex flex-col p-8 border-r border-b md:border-b-0 border-zinc-800 bg-black hover:bg-zinc-900/30 transition-colors min-h-[400px]">
                <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">{tier.name}</h4>
                <div className="text-zinc-500 text-xs font-bold tracking-widest uppercase mb-10">{tier.price}</div>
                
                <ul className="space-y-4 flex-1">
                  {tier.benefits.map((benefit, bIndex) => (
                    <li key={bIndex} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-white mt-1.5 shrink-0 block" />
                      <span className="text-zinc-300 text-sm font-light leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
