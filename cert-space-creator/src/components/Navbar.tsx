import React, { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((scrollY / height) * 100);

      // Active section tracking
      const sections = ['home', 'about', 'skills', 'education', 'experience', 'projects', 'certificates', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certs', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-strong shadow-2xl shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      {/* Gradient scroll progress bar */}
      <div
        className="absolute top-0 left-0 h-[2px] transition-all duration-150 ease-out"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #8b5cf6, #22d3ee, #8b5cf6)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-all duration-300 group-hover:scale-110">
              <Zap size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Syed<span className="gradient-text-static">Jaleel</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`nav-link ${activeSection === link.id ? 'text-white' : ''}`}
                style={activeSection === link.id ? { color: 'white' } : {}}
              >
                {link.name}
                {activeSection === link.id && (
                  <span
                    className="absolute bottom-[-4px] left-0 h-[2px] rounded-full"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(90deg, #8b5cf6, #22d3ee)',
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/file/d/1xDzyros7tdaT5nY91u3D8POBskkVSNQn/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-250 border"
              style={{
                background: 'rgba(139,92,246,0.15)',
                borderColor: 'rgba(139,92,246,0.4)',
                color: '#c4b5fd',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(139,92,246,0.25)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(139,92,246,0.15)';
                (e.currentTarget as HTMLElement).style.transform = '';
              }}
            >
              Resume ↗
            </a>

            <button
              className="lg:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden glass-strong border-t border-white/[0.06] animate-slide-down">
          <nav className="container mx-auto px-4 py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeSection === link.id
                    ? 'bg-violet-500/15 text-white border border-violet-500/25'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://drive.google.com/file/d/1xDzyros7tdaT5nY91u3D8POBskkVSNQn/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 px-4 py-3 rounded-xl text-sm font-semibold text-center btn-primary"
            >
              Download Resume ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
