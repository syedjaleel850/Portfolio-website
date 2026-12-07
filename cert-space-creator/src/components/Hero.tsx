import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Sparkles, Download, ExternalLink, Terminal } from 'lucide-react';
import profile from '../Assets/Profile.png';

const Hero: React.FC = () => {
  const roles = [
    'RAG Systems & Deep Agents',
    'LangChain & Agentic AI',
    'React & Frontend Engineering',
    '.NET (C#) & TypeScript Backends',
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);
  const orbs = useRef<{ x: number; y: number; size: number; opacity: number }[]>(
    Array.from({ length: 5 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 200 + Math.random() * 300,
      opacity: 0.03 + Math.random() * 0.05,
    }))
  );

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    if (isTyping) {
      if (charIndex < currentRole.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        }, 55);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2200);
        return () => clearTimeout(timeout);
      }
    } else {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        }, 28);
        return () => clearTimeout(timeout);
      } else {
        setCurrentRoleIndex(prev => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
  }, [charIndex, isTyping, currentRoleIndex]);

  const socialLinks = [
    { href: 'https://github.com/syedjaleel850', icon: Github, label: 'GitHub', color: '#fff' },
    { href: 'https://www.linkedin.com/in/syedjaleel', icon: Linkedin, label: 'LinkedIn', color: '#0A66C2' },
    { href: 'mailto:syedjaleel850@gmail.com', icon: Mail, label: 'Email', color: '#8b5cf6' },
  ];

  const stats = [
    { value: '2+', label: 'Years Coding' },
    { value: '10+', label: 'Projects Built' },
    { value: '3', label: 'Internships' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '4rem' }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* Ambient orbs */}
      {orbs.current.map((orb, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            background: i % 2 === 0
              ? 'radial-gradient(circle, rgba(139,92,246,1) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(34,211,238,1) 0%, transparent 70%)',
            opacity: orb.opacity,
            transform: 'translate(-50%, -50%)',
            filter: 'blur(60px)',
            animation: `float ${7 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 1.4}s`,
          }}
        />
      ))}

      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-8 animate-fadeInUp">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-500" />
              </span>
              <Sparkles size={14} className="text-violet-400" />
              <span className="text-xs font-semibold text-violet-300 tracking-wide">
                Junior SWE @ Syncfusion · Bold Agent Team
              </span>
            </div>

            {/* Name + greeting */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-white/50 font-medium">
                <Terminal size={14} />
                <span style={{ fontFamily: "'Fira Code', monospace" }}>hello_world.ts</span>
              </div>
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white">
                I'm{' '}
                <span className="gradient-text">Syed Jaleel</span>
              </h1>
            </div>

            {/* Typewriter role */}
            <div className="h-12 flex items-center">
              <p className="text-xl sm:text-2xl font-medium text-white/70">
                Building{' '}
                <span className="text-white font-semibold"
                  style={{ fontFamily: "'Fira Code', monospace", fontSize: '1.1em' }}>
                  {displayText}
                </span>
                <span
                  className="inline-block w-[2px] h-5 ml-1 align-middle rounded"
                  style={{
                    background: 'linear-gradient(to bottom, #8b5cf6, #22d3ee)',
                    animation: 'pulse 1s step-end infinite',
                  }}
                />
              </p>
            </div>

            {/* Bio */}
            <p className="text-base sm:text-lg text-white/55 leading-relaxed max-w-lg">
              Junior Software Engineer at Syncfusion crafting{' '}
              <span className="text-violet-300 font-medium">RAG systems</span> and{' '}
              <span className="text-cyan-300 font-medium">Deep Agents</span>.
              Experienced with React.js, .NET (C#), TypeScript, and LangChain.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#experience" className="btn-primary">
                Explore My Work
                <ExternalLink size={16} />
              </a>
              <a
                href="https://drive.google.com/file/d/1xDzyros7tdaT5nY91u3D8POBskkVSNQn/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <Download size={16} />
                Resume
              </a>
              <a
                href="https://www.linkedin.com/in/syedjaleel"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ borderColor: 'rgba(10,102,194,0.4)', color: '#93c5fd' }}
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
            </div>

            {/* Social icons + stats */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2">
                {socialLinks.map(({ href, icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-xl transition-all duration-200 hover:scale-110"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.background = `${color}20`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${color}50`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    }}
                  >
                    <Icon size={18} className="text-white/60 hover:text-white transition-colors" />
                  </a>
                ))}
              </div>

              <div className="w-px h-10 bg-white/10" />

              {/* Mini stats */}
              <div className="flex items-center gap-6">
                {stats.map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-xl font-bold gradient-text-static">{stat.value}</div>
                    <div className="text-xs text-white/40 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Profile Image */}
          <div className="relative flex items-center justify-center animate-fadeInRight delay-300">
            {/* Outer glow ring */}
            <div
              className="absolute rounded-full animate-pulse-ring"
              style={{
                width: '420px',
                height: '420px',
                background: 'conic-gradient(from 0deg, rgba(139,92,246,0.3), rgba(34,211,238,0.2), rgba(139,92,246,0.1), transparent)',
                filter: 'blur(30px)',
              }}
            />

            {/* Rotating border */}
            <div
              className="absolute rounded-full animate-spin-slow"
              style={{
                width: '360px',
                height: '360px',
                background: 'conic-gradient(from 0deg, #8b5cf6, transparent, #22d3ee, transparent)',
                padding: '2px',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
              }}
            />

            {/* Profile image container */}
            <div
              className="relative rounded-full overflow-hidden animate-float"
              style={{
                width: '300px',
                height: '300px',
                border: '2px solid rgba(139,92,246,0.3)',
                boxShadow: '0 0 60px rgba(139,92,246,0.3), 0 0 120px rgba(139,92,246,0.1), inset 0 0 60px rgba(0,0,0,0.3)',
              }}
            >
              <img
                src={profile}
                alt="Syed Jaleel"
                className="w-full h-full object-cover scale-105"
              />
              {/* Gradient overlay at bottom */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(10,8,30,0.6) 0%, transparent 50%)',
                }}
              />
            </div>

            {/* Floating badge: AI Expert */}
            <div
              className="absolute top-8 -left-4 px-3 py-2 rounded-xl animate-float"
              style={{
                animationDelay: '1s',
                background: 'rgba(139,92,246,0.15)',
                border: '1px solid rgba(139,92,246,0.35)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                <span className="text-xs font-semibold text-violet-200">AI & RAG Systems</span>
              </div>
            </div>

            {/* Floating badge: React */}
            <div
              className="absolute bottom-10 -right-4 px-3 py-2 rounded-xl animate-float"
              style={{
                animationDelay: '2s',
                background: 'rgba(34,211,238,0.1)',
                border: '1px solid rgba(34,211,238,0.3)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-semibold text-cyan-200">React & .NET Dev</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
          <span className="text-xs text-white/30 font-medium tracking-widest uppercase">Scroll</span>
          <a href="#about" className="text-white/30 hover:text-violet-400 transition-colors animate-bounce">
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;