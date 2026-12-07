import React from 'react';
import { Award, Calendar, ExternalLink, Shield } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  link?: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const Certificates: React.FC = () => {
  const certificates: Certificate[] = [
    {
      title: 'Python Programming',
      issuer: 'Guvi',
      date: 'July 2023',
      link: 'https://drive.google.com/file/d/1fLBJJn-czS1qupO1bDMOfi8JZ-WKeS0w/view?usp=sharing',
      color: '#fcd34d',
      bgColor: 'rgba(245,158,11,0.1)',
      borderColor: 'rgba(245,158,11,0.3)',
    },
    {
      title: 'Introduction to Deep Learning in Python',
      issuer: 'DataCamp',
      date: 'February 2025',
      link: 'https://drive.google.com/file/d/1R2FaPLqKRrd1iw--Gc5yX4fbfipyWIHL/view?usp=sharing',
      color: '#a78bfa',
      bgColor: 'rgba(139,92,246,0.12)',
      borderColor: 'rgba(139,92,246,0.3)',
    },
    {
      title: 'The Web Development Bootcamp',
      issuer: 'Eudonix',
      date: 'January 2025',
      link: 'https://drive.google.com/file/d/1W2hGcP-WFrVUSeAbzpVmpDHd-k7OTuSe/view?usp=sharing',
      color: '#67e8f9',
      bgColor: 'rgba(34,211,238,0.1)',
      borderColor: 'rgba(34,211,238,0.25)',
    },
  ];

  return (
    <section id="certificates" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <Award size={12} /> Certifications
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Learning & <span className="gradient-text-static">Credentials</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Continuous learning and professional development credentials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="reveal p-7 rounded-2xl transition-all duration-300 cursor-default group flex flex-col"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                animationDelay: `${idx * 0.1}s`,
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = cert.borderColor;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${cert.bgColor}`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.transform = '';
                (e.currentTarget as HTMLElement).style.boxShadow = '';
              }}
            >
              {/* Icon + verified badge */}
              <div className="flex items-start justify-between mb-5">
                <div
                  className="p-3.5 rounded-xl"
                  style={{ background: cert.bgColor, border: `1px solid ${cert.borderColor}` }}
                >
                  <Award size={24} style={{ color: cert.color }} />
                </div>
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: 'rgba(52,211,153,0.1)',
                    border: '1px solid rgba(52,211,153,0.25)',
                    color: '#6ee7b7',
                  }}
                >
                  <Shield size={10} />
                  Verified
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-base font-bold text-white mb-2 leading-tight">{cert.title}</h3>
                <p
                  className="text-sm font-semibold mb-4"
                  style={{ color: cert.color }}
                >
                  {cert.issuer}
                </p>

                <div className="flex items-center gap-2 text-xs text-white/40 mb-5">
                  <Calendar size={12} />
                  <span>{cert.date}</span>
                </div>
              </div>

              {/* CTA */}
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                  style={{
                    background: cert.bgColor,
                    border: `1px solid ${cert.borderColor}`,
                    color: cert.color,
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = '';
                  }}
                >
                  <ExternalLink size={14} />
                  View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
