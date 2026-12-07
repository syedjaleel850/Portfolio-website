import React from 'react';
import { Bot, Code2, Palette, Lightbulb, Mail, Phone, Linkedin, MapPin } from 'lucide-react';

const cards = [
  {
    icon: Bot,
    title: 'AI & RAG Systems',
    desc: 'Building Retrieval-Augmented Generation (RAG) and Deep Agent workflows with LangChain.',
    gradient: 'from-violet-500/20 to-purple-500/10',
    iconColor: '#a78bfa',
    borderHover: 'rgba(139,92,246,0.4)',
  },
  {
    icon: Code2,
    title: 'Clean Architecture',
    desc: 'Writing maintainable, type-safe, well-structured code using .NET, C#, TypeScript, and React.',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    iconColor: '#67e8f9',
    borderHover: 'rgba(34,211,238,0.4)',
  },
  {
    icon: Palette,
    title: 'Responsive UI',
    desc: 'Designing fluid, accessible interfaces using SCSS, Tailwind CSS, and HTML5/CSS3.',
    gradient: 'from-pink-500/20 to-rose-500/10',
    iconColor: '#f9a8d4',
    borderHover: 'rgba(236,72,153,0.4)',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    desc: 'Finding creative, efficient solutions to complex backend and AI agent challenges.',
    gradient: 'from-amber-500/20 to-orange-500/10',
    iconColor: '#fcd34d',
    borderHover: 'rgba(245,158,11,0.4)',
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-50" />
      <div
        className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <span>✦</span> Who I Am
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            About <span className="gradient-text-static">Me</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Currently a Junior Software Engineer at Syncfusion, working on the Bold Agent Team
            building RAG systems, LangChain agents, and modern full-stack applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Bio text */}
          <div className="space-y-6 reveal">
            <div
              className="p-7 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <p className="text-white/75 leading-relaxed text-base sm:text-lg">
                I am passionate about building intelligent software — designing agentic AI systems,
                crafting clean responsive user interfaces, and delivering robust full-stack digital experiences.
              </p>
            </div>

            {/* Contact info */}
            <div
              className="p-7 rounded-2xl space-y-5"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <h3 className="text-white font-semibold text-lg">Get In Touch</h3>

              {[
                { icon: MapPin, text: 'Chennai / Villupuram, Tamil Nadu, India', href: null, color: '#a78bfa' },
                { icon: Mail, text: 'syedjaleel850@gmail.com', href: 'mailto:syedjaleel850@gmail.com', color: '#67e8f9' },
                { icon: Phone, text: '+91 7092199238', href: 'tel:7092199238', color: '#6ee7b7' },
                { icon: Linkedin, text: 'linkedin.com/in/syedjaleel', href: 'https://www.linkedin.com/in/syedjaleel', color: '#93c5fd' },
              ].map(({ icon: Icon, text, href, color }) => (
                <div key={text} className="flex items-center gap-3">
                  <div
                    className="p-2.5 rounded-lg flex-shrink-0"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-white/60 text-sm">{text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Specialty cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="reveal p-6 rounded-2xl cursor-default group transition-all duration-300"
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    animationDelay: `${i * 0.1}s`,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = card.borderHover;
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${card.borderHover}25`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '';
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      background: `${card.iconColor}18`,
                      border: `1px solid ${card.iconColor}30`,
                    }}
                  >
                    <Icon size={22} style={{ color: card.iconColor }} />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">{card.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
