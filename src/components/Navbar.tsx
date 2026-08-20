import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'A FRC', href: '#frc' },
  { label: 'Infraestrutura', href: '#infrastructure' },
  { label: 'Nossas Equipes', href: '#teams' },
  { label: 'Patrocínio', href: '#sponsorship' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-zinc-800 py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-lg">
            S
          </div>
          <span className="font-black text-white text-xl tracking-tighter uppercase">SENAI ROBOTICS</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="text-[11px] font-bold text-zinc-400 hover:text-white transition-colors tracking-widest uppercase"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => handleNavClick('#sponsorship')}
            className="px-6 py-3 bg-white text-black font-black text-[11px] tracking-widest uppercase hover:bg-zinc-200 transition-colors"
          >
            Patrocinar
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black border-b border-zinc-800 shadow-xl md:hidden">
          <ul className="flex flex-col py-4 px-6 gap-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="w-full text-left py-4 text-zinc-400 hover:text-white transition-colors font-bold tracking-widest uppercase text-xs border-b border-zinc-900"
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-4">
              <button 
                onClick={() => handleNavClick('#sponsorship')}
                className="w-full py-4 bg-white text-black font-black text-xs tracking-widest uppercase text-center"
              >
                Patrocinar
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
