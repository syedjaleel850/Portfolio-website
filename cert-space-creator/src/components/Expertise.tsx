import React from 'react';
import { Code2, Database, Server, Layers } from 'lucide-react';

const Expertise: React.FC = () => {
  const expertiseAreas = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Crafting responsive UIs with React, Tailwind, and modern CSS frameworks.',
      skills: ['React.js', 'JavaScript', 'Tailwind CSS'],
      color: '#a78bfa',
      bgColor: 'rgba(139,92,246,0.12)',
      borderColor: 'rgba(139,92,246,0.3)',
      glowColor: 'rgba(139,92,246,0.15)',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Building secure, high-performance APIs using Node.js and Express.',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
      color: '#67e8f9',
      bgColor: 'rgba(34,211,238,0.1)',
      borderColor: 'rgba(34,211,238,0.25)',
      glowColor: 'rgba(34,211,238,0.12)',
    },
    {
      icon: Layers,
      title: 'Full Stack Solutions',
      description: 'Delivering seamless integrations from database to deployment.',
      skills: ['MERN Stack', 'Git & GitHub', 'Deployment'],
      color: '#f9a8d4',
      bgColor: 'rgba(236,72,153,0.1)',
      borderColor: 'rgba(236,72,153,0.25)',
      glowColor: 'rgba(236,72,153,0.12)',
    },
    {
      icon: Database,
      title: 'Database Management',
      description: 'Designing efficient data models with MongoDB and SQL databases.',
      skills: ['MongoDB', 'SQL', 'Data Modeling'],
      color: '#6ee7b7',
      bgColor: 'rgba(52,211,153,0.1)',
      borderColor: 'rgba(52,211,153,0.25)',
      glowColor: 'rgba(52,211,153,0.12)',
    },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-30" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="section-label mx-auto w-fit">
            <span>◆</span> Core Areas
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            My <span className="gradient-text-static">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Technologies and tools I use to build scalable applications
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {expertiseAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <div
                key={idx}
                className="reveal p-6 rounded-2xl transition-all duration-300 cursor-default group"
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  animationDelay: `${idx * 0.1}s`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = area.borderColor;
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 48px ${area.glowColor}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLElement).style.transform = '';
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: area.bgColor, border: `1px solid ${area.borderColor}` }}
                >
                  <Icon size={24} style={{ color: area.color }} />
                </div>

                <h3 className="text-base font-bold text-white mb-2">{area.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-5">{area.description}</p>

                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: area.bgColor, color: area.color, border: `1px solid ${area.borderColor}` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
