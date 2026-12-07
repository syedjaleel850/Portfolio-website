import React from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUp, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Web Development',
    'AI & RAG Systems',
    'Frontend Development',
    'Backend APIs',
    'UI/UX Optimization',
  ];

  const socials = [
    { href: 'https://github.com/syedjaleel850', icon: Github, label: 'GitHub', color: '#fff', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.1)' },
    { href: 'https://www.linkedin.com/in/syedjaleel', icon: Linkedin, label: 'LinkedIn', color: '#0A66C2', bg: 'rgba(10,102,194,0.15)', border: 'rgba(10,102,194,0.3)' },
    { href: 'mailto:syedjaleel850@gmail.com', icon: Mail, label: 'Email', color: '#a78bfa', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)' },
  ];

  return (
    <footer className="relative overflow-hidden border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(10,8,30,0.95))',
        }}
      />
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />

      <div className="container mx-auto px-4 md:px-8 py-14 relative z-10">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #8b5cf6, #22d3ee)' }}
              >
                <Zap size={16} className="text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Syed<span className="gradient-text-static">Jaleel</span>
              </span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed mb-5">
              Full Stack Engineer & AI Developer crafting intelligent, scalable, and beautiful web experiences.
            </p>
            <div className="flex items-center gap-2">
              {socials.map(({ href, icon: Icon, label, color, bg, border }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg transition-all duration-200 hover:scale-110"
                  style={{ background: bg, border: `1px solid ${border}`, color }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">Navigate</h4>
            <ul className="space-y-2.5">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/45 hover:text-white transition-colors duration-200 hover:pl-1"
                    style={{ display: 'inline-block', transition: 'all 0.2s' }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">Services</h4>
            <ul className="space-y-2.5">
              {services.map(service => (
                <li key={service} className="text-sm text-white/45">{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#a78bfa' }} />
                <a href="mailto:syedjaleel850@gmail.com" className="text-sm text-white/45 hover:text-white transition-colors break-all">
                  syedjaleel850@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#67e8f9' }} />
                <span className="text-sm text-white/45">Available for remote / freelance work</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#6ee7b7' }} />
                <span className="text-sm text-white/45">Villupuram, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.3), rgba(34,211,238,0.2), transparent)' }}
        />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Syed Jaleel S. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Designed & built with{' '}
            <span className="gradient-text-static font-semibold">React & Tailwind CSS</span>
          </p>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-3 rounded-xl transition-all duration-300 hover:scale-110 z-50"
        style={{
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          boxShadow: '0 4px 20px rgba(139,92,246,0.4)',
          color: 'white',
        }}
        aria-label="Scroll to top"
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 30px rgba(139,92,246,0.6)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(139,92,246,0.4)';
        }}
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
