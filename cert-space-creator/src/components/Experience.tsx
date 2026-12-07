import React from 'react';
import { Calendar, MapPin, Briefcase, Sparkles, ExternalLink, CheckCircle } from 'lucide-react';

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  tagline?: string;
  highlights: string[];
  skills: string[];
  certificateUrl?: string;
  color: string;
  glowColor: string;
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 'syncfusion',
      role: 'Junior Software Engineer',
      company: 'Syncfusion',
      location: 'Chennai, Tamil Nadu, India',
      period: 'Jan 2026 – Present',
      isCurrent: true,
      tagline: 'Bold Agent Team — Retrieval-Augmented Generation (RAG) & Agentic AI Systems',
      highlights: [
        'Working on the Bold Agent Team, building and learning RAG systems for intelligent document processing.',
        'Hands-on with LangChain for LLM orchestration and designing Deep Agents architecture.',
        'Utilizing .NET (C#) and TypeScript for robust backend and agentic microservice development.',
        'Completed 2-month structured onboarding covering .NET, C#, HTML, CSS, SCSS, JavaScript, and TypeScript.',
      ],
      skills: ['RAG', 'LangChain', 'Deep Agents', '.NET', 'C#', 'TypeScript', 'SCSS', 'HTML5/CSS3'],
      color: '#a78bfa',
      glowColor: 'rgba(139,92,246,0.2)',
    },
    {
      id: 'sd-innovations',
      role: 'React Developer Intern',
      company: 'SD Innovations',
      location: 'Remote / India',
      period: '3 Months Internship',
      isCurrent: false,
      tagline: 'React Developer building modern frontend interfaces · Stipend: ₹18,000/month',
      highlights: [
        'Developed reusable, high-performance React components and interactive user interfaces.',
        'Integrated RESTful APIs and managed complex frontend application states.',
        'Earned a performance stipend of ₹18,000/month for delivering clean, responsive UI code on schedule.',
      ],
      skills: ['React.js', 'JavaScript', 'HTML5/CSS3', 'REST APIs', 'State Management'],
      color: '#67e8f9',
      glowColor: 'rgba(34,211,238,0.15)',
    },
    {
      id: 'octanet',
      role: 'Web Development Intern',
      company: 'OCTANET SERVICES PVT LTD',
      location: 'Remote',
      period: 'Jul 2024 – Sep 2024',
      isCurrent: false,
      tagline: 'Focused on responsive UI design and real-world web application development.',
      highlights: [
        'Completed hands-on training in HTML5, CSS3, and JavaScript for modern web development.',
        'Developed responsive user interfaces, improving design and functionality for live projects.',
        'Collaborated with industry experts applying best practices in React.js and Figma-based prototyping.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design', 'Figma'],
      certificateUrl: 'https://drive.google.com/file/d/1lnHzRTRs8iPOBvPW93tseaieK_uZWT5m/view?usp=sharing',
      color: '#6ee7b7',
      glowColor: 'rgba(52,211,153,0.15)',
    },
  ];

  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          transform: 'translate(-50%, 30%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <Briefcase size={12} /> Work Experience
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Professional <span className="gradient-text-static">Journey</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            My professional career path, current engineering work, and internships
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-[2px] hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, rgba(139,92,246,0.7), rgba(34,211,238,0.4), transparent)',
            }}
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="reveal md:pl-16 relative"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* Timeline dot */}
                <div
                  className="timeline-dot absolute left-0 top-6 hidden md:flex"
                  style={{
                    background: `linear-gradient(135deg, ${exp.color}, ${exp.color}99)`,
                    boxShadow: `0 0 0 4px ${exp.glowColor}, 0 0 20px ${exp.glowColor}`,
                  }}
                >
                  <Briefcase size={14} className="text-white" />
                </div>

                {/* Card */}
                <div
                  className="p-7 rounded-2xl transition-all duration-300 relative overflow-hidden group"
                  style={{
                    background: exp.isCurrent
                      ? `linear-gradient(145deg, rgba(139,92,246,0.08) 0%, rgba(255,255,255,0.02) 100%)`
                      : 'rgba(255,255,255,0.025)',
                    border: `1px solid ${exp.isCurrent ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.07)'}`,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}50`;
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${exp.glowColor}`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = exp.isCurrent ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.07)';
                    (e.currentTarget as HTMLElement).style.transform = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '';
                  }}
                >
                  {/* Current role badge */}
                  {exp.isCurrent && (
                    <div
                      className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-xl rounded-tr-xl flex items-center gap-1.5 text-xs font-bold tracking-wide"
                      style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                        color: 'white',
                      }}
                    >
                      <Sparkles size={12} className="animate-spin" style={{ animationDuration: '3s' }} />
                      CURRENT ROLE
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
                    <div>
                      {/* Meta: period + location */}
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                          style={{
                            background: `${exp.color}18`,
                            border: `1px solid ${exp.color}35`,
                            color: exp.color,
                          }}
                        >
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/40">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                      <p className="font-semibold mb-1" style={{ color: exp.color }}>{exp.company}</p>
                      {exp.tagline && (
                        <p className="text-xs text-white/40 italic">{exp.tagline}</p>
                      )}
                    </div>

                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 flex-shrink-0"
                        style={{
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'white',
                        }}
                        onMouseEnter={e => {
                          (e.currentTarget as HTMLElement).style.background = `${exp.color}20`;
                          (e.currentTarget as HTMLElement).style.borderColor = `${exp.color}40`;
                        }}
                        onMouseLeave={e => {
                          (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)';
                        }}
                      >
                        <ExternalLink size={12} />
                        View Certificate
                      </a>
                    )}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-white/60 leading-relaxed">
                        <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          background: `${exp.color}14`,
                          border: `1px solid ${exp.color}30`,
                          color: exp.color,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
