import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="flex items-center gap-4">
            <img src="/senai.svg" alt="SENAI" className="h-10 w-auto" />
          </div>
          
          <div className="flex items-center gap-2">
            <a href="#" className="w-12 h-12 flex items-center justify-center text-zinc-500 hover:text-white border border-zinc-800 hover:bg-zinc-900 transition-all">
              <Instagram className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="#" className="w-12 h-12 flex items-center justify-center text-zinc-500 hover:text-white border border-zinc-800 hover:bg-zinc-900 transition-all">
              <Linkedin className="w-5 h-5" strokeWidth={1.5} />
            </a>
            <a href="#" className="w-12 h-12 flex items-center justify-center text-zinc-500 hover:text-white border border-zinc-800 hover:bg-zinc-900 transition-all">
              <Facebook className="w-5 h-5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-zinc-800 text-xs text-zinc-500 font-bold tracking-widest uppercase">
          <p>© {new Date().getFullYear()} SENAI FRC TEAMS</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Termos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
