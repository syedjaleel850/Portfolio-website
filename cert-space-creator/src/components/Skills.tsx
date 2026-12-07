import React, { useEffect, useRef } from 'react';
import { Code, Database, Cpu, Palette, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  category: 'ai' | 'frontend' | 'backend' | 'database' | 'tools';
  level: number;
}

const Skills: React.FC = () => {
  const progressRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const skills: Skill[] = [
    { name: 'RAG (Retrieval-Augmented Generation)', category: 'ai', level: 4.6 },
    { name: 'LangChain', category: 'ai', level: 4.5 },
    { name: 'Deep Agents Architecture', category: 'ai', level: 4.4 },
    { name: '.NET (C#)', category: 'backend', level: 4.3 },
    { name: 'TypeScript', category: 'backend', level: 4.5 },
    { name: 'Express.js', category: 'backend', level: 4.4 },
    { name: 'Node.js', category: 'backend', level: 4.3 },
    { name: 'Python', category: 'backend', level: 3.8 },
    { name: 'Java', category: 'backend', level: 3.2 },
    { name: 'React', category: 'frontend', level: 4.5 },
    { name: 'JavaScript', category: 'frontend', level: 4.5 },
    { name: 'HTML5 & CSS3', category: 'frontend', level: 4.5 },
    { name: 'SCSS', category: 'frontend', level: 4.2 },
    { name: 'Tailwind CSS', category: 'frontend', level: 4.5 },
    { name: 'Bootstrap', category: 'frontend', level: 3.5 },
    { name: 'MongoDB', category: 'database', level: 4 },
    { name: 'SQL / Relational DBs', category: 'database', level: 3.8 },
    { name: 'Git & GitHub', category: 'tools', level: 0 },
    { name: 'Postman', category: 'tools', level: 0 },
    { name: 'Figma', category: 'tools', level: 0 },
    { name: 'VS Code', category: 'tools', level: 0 },
  ];

  const categories = [
    {
      id: 'ai',
      name: 'AI & RAG Engineering',
      icon: Sparkles,
      color: '#a78bfa',
      bgColor: 'rgba(139,92,246,0.12)',
      borderColor: 'rgba(139,92,246,0.3)',
      barColor: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
    },
    {
      id: 'backend',
      name: 'Backend & Languages',
      icon: Cpu,
      color: '#67e8f9',
      bgColor: 'rgba(34,211,238,0.1)',
      borderColor: 'rgba(34,211,238,0.25)',
      barColor: 'linear-gradient(90deg, #06b6d4, #22d3ee)',
    },
    {
      id: 'frontend',
      name: 'Frontend & UI',
      icon: Palette,
      color: '#f9a8d4',
      bgColor: 'rgba(236,72,153,0.1)',
      borderColor: 'rgba(236,72,153,0.25)',
      barColor: 'linear-gradient(90deg, #db2777, #f472b6)',
    },
    {
      id: 'database',
      name: 'Database',
      icon: Database,
      color: '#6ee7b7',
      bgColor: 'rgba(52,211,153,0.1)',
      borderColor: 'rgba(52,211,153,0.25)',
      barColor: 'linear-gradient(90deg, #10b981, #34d399)',
    },
    {
      id: 'tools',
      name: 'Tools & Ecosystem',
      icon: Code,
      color: '#fcd34d',
      bgColor: 'rgba(245,158,11,0.1)',
      borderColor: 'rgba(245,158,11,0.25)',
      barColor: 'linear-gradient(90deg, #d97706, #fbbf24)',
    },
  ];

  // Animate progress bars on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      progressRefs.current.forEach((el, key) => {
        if (el) {
          el.style.width = el.getAttribute('data-width') || '0%';
        }
      });
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <span>⚡</span> Tech Stack
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Skills & <span className="gradient-text-static">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Technologies, AI frameworks, and programming languages I work with every day
          </p>
        </div>

        <div className="space-y-14 max-w-5xl mx-auto">
          {categories.map((cat, catIdx) => {
            const Icon = cat.icon;
            const catSkills = skills.filter(s => s.category === cat.id);

            return (
              <div key={cat.id} className="reveal" style={{ animationDelay: `${catIdx * 0.1}s` }}>
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="p-2.5 rounded-xl"
                    style={{ background: cat.bgColor, border: `1px solid ${cat.borderColor}` }}
                  >
                    <Icon size={20} style={{ color: cat.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{cat.name}</h3>
                </div>

                {cat.id === 'tools' ? (
                  /* Tools: pill grid */
                  <div className="flex flex-wrap gap-3">
                    {catSkills.map(skill => (
                      <div
                        key={skill.name}
                        className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-default"
                        style={{
                          background: cat.bgColor,
                          border: `1px solid ${cat.borderColor}`,
                          color: cat.color,
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                          (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${cat.color}20`;
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.transform = '';
                          (e.currentTarget as HTMLElement).style.boxShadow = '';
                        }}
                      >
                        {skill.name}
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Other skills: progress bar grid */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catSkills.map(skill => {
                      const pct = Math.round((skill.level / 5) * 100);
                      return (
                        <div
                          key={skill.name}
                          className="p-5 rounded-2xl transition-all duration-300 cursor-default"
                          style={{
                            background: 'rgba(255,255,255,0.025)',
                            border: '1px solid rgba(255,255,255,0.07)',
                          }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = cat.borderColor;
                            (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                            (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${cat.color}15`;
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                            (e.currentTarget as HTMLElement).style.transform = '';
                            (e.currentTarget as HTMLElement).style.boxShadow = '';
                          }}
                        >
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-semibold text-white/85">{skill.name}</span>
                            <span
                              className="text-xs font-bold px-2 py-0.5 rounded-full"
                              style={{ background: cat.bgColor, color: cat.color, border: `1px solid ${cat.borderColor}` }}
                            >
                              {pct}%
                            </span>
                          </div>
                          <div className="progress-bar">
                            <div
                              ref={el => {
                                if (el) progressRefs.current.set(skill.name, el);
                              }}
                              data-width={`${pct}%`}
                              className="progress-fill"
                              style={{
                                width: '0%',
                                background: cat.barColor,
                                transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
