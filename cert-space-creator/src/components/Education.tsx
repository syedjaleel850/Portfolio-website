import React from 'react';
import { GraduationCap, School, Calendar, Award } from 'lucide-react';

const Education: React.FC = () => {
  const educationItems = [
    {
      institution: 'University College of Engineering, Villupuram',
      degree: 'B.E – Computer Science Engineering',
      year: '2021 – 2025',
      grade: 'CGPA: 8.16',
      icon: GraduationCap,
      color: '#a78bfa',
      bgColor: 'rgba(139,92,246,0.12)',
      borderColor: 'rgba(139,92,246,0.3)',
      detail: 'Bachelor of Engineering',
    },
    {
      institution: 'Government Higher Secondary School, Keelperumpakkam',
      degree: '12th Grade – State Board',
      year: '2020 – 2021',
      grade: 'Percentage: 91.3%',
      icon: School,
      color: '#67e8f9',
      bgColor: 'rgba(34,211,238,0.1)',
      borderColor: 'rgba(34,211,238,0.25)',
      detail: 'Higher Secondary',
    },
    {
      institution: 'Railway Mixed High School',
      degree: '10th Grade – State Board',
      year: '2018 – 2019',
      grade: 'Percentage: 87.8%',
      icon: School,
      color: '#6ee7b7',
      bgColor: 'rgba(52,211,153,0.1)',
      borderColor: 'rgba(52,211,153,0.25)',
      detail: 'Secondary School',
    },
  ];

  return (
    <section id="education" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <GraduationCap size={12} /> Education
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Academic <span className="gradient-text-static">Journey</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            My academic background and qualifications that built the foundation of my engineering career
          </p>
        </div>

        {/* Education cards */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-[2px] hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, rgba(139,92,246,0.7), rgba(34,211,238,0.5), rgba(52,211,153,0.3))',
            }}
          />

          <div className="space-y-6">
            {educationItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="reveal md:pl-16 relative group"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  {/* Timeline dot */}
                  <div
                    className="hidden md:flex absolute left-0 top-7 w-12 h-12 rounded-full items-center justify-center flex-shrink-0 z-10"
                    style={{
                      background: `linear-gradient(135deg, ${item.color}80, ${item.color}50)`,
                      border: `2px solid ${item.color}50`,
                      boxShadow: `0 0 0 4px ${item.bgColor}, 0 0 20px ${item.bgColor}`,
                    }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>

                  <div
                    className="p-6 md:p-7 rounded-2xl transition-all duration-300 cursor-default"
                    style={{
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = item.borderColor;
                      (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)';
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${item.bgColor}`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                      (e.currentTarget as HTMLElement).style.transform = '';
                      (e.currentTarget as HTMLElement).style.boxShadow = '';
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        {/* Year badge */}
                        <div className="flex items-center gap-2 mb-3">
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                              background: item.bgColor,
                              border: `1px solid ${item.borderColor}`,
                              color: item.color,
                            }}
                          >
                            <Calendar size={11} />
                            {item.year}
                          </span>
                          <span
                            className="text-xs text-white/35"
                          >
                            {item.detail}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1 leading-tight">
                          {item.institution}
                        </h3>
                        <p className="text-sm text-white/55 mb-3">{item.degree}</p>
                      </div>

                      {/* Grade badge */}
                      <div
                        className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl self-start sm:self-auto"
                        style={{
                          background: item.bgColor,
                          border: `1px solid ${item.borderColor}`,
                        }}
                      >
                        <Award size={15} style={{ color: item.color }} />
                        <span className="text-sm font-bold" style={{ color: item.color }}>
                          {item.grade}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
