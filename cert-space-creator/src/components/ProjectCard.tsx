import React from 'react';
import { Calendar, ExternalLink, Github, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  year: string;
  link?: string;
  githubLink?: string;
  image?: string;
  points: string[];
  technologies: string[];
  featured?: boolean;
}

const techColors: Record<string, string> = {
  'React.js': '#67e8f9',
  'React (Vite)': '#67e8f9',
  'React': '#67e8f9',
  'Node.js': '#6ee7b7',
  'Express.js': '#6ee7b7',
  'Express': '#6ee7b7',
  'MongoDB': '#6ee7b7',
  'TypeScript': '#93c5fd',
  'JavaScript': '#fcd34d',
  'Python': '#fcd34d',
  'TensorFlow': '#fb923c',
  'Tailwind CSS': '#67e8f9',
  'JWT': '#fcd34d',
  'HTML5': '#fb923c',
  'CSS3': '#93c5fd',
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  year,
  link,
  githubLink,
  image,
  points,
  technologies,
}) => {
  return (
    <div
      className="group h-full flex flex-col rounded-2xl overflow-hidden transition-all duration-300 cursor-default"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.4)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(139,92,246,0.15)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
        (e.currentTarget as HTMLElement).style.transform = '';
        (e.currentTarget as HTMLElement).style.boxShadow = '';
      }}
    >
      {/* Image */}
      {image && (
        <div className="h-44 overflow-hidden relative flex-shrink-0">
          <div
            className="absolute inset-0 z-10"
            style={{ background: 'linear-gradient(to top, rgba(10,8,30,0.95) 0%, rgba(10,8,30,0.4) 60%, transparent 100%)' }}
          />
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
          />
          {/* Year badge on image */}
          <div
            className="absolute bottom-3 left-4 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              background: 'rgba(139,92,246,0.25)',
              border: '1px solid rgba(139,92,246,0.4)',
              backdropFilter: 'blur(8px)',
              color: '#c4b5fd',
            }}
          >
            <Calendar size={11} />
            {year}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3
          className="text-base font-bold text-white mb-2 leading-tight transition-colors duration-200 group-hover:text-violet-300"
        >
          {title}
        </h3>
        <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-2">{description}</p>

        {/* Key points */}
        {points && points.length > 0 && (
          <ul className="space-y-1.5 mb-4">
            {points.slice(0, 2).map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-white/45">
                <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #22d3ee)', marginTop: '5px' }}
                />
                <span className="line-clamp-2 leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack */}
        {technologies && technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
            {technologies.slice(0, 4).map(tech => {
              const color = techColors[tech] || '#a78bfa';
              return (
                <span
                  key={tech}
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                    color,
                  }}
                >
                  {tech}
                </span>
              );
            })}
            {technologies.length > 4 && (
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                +{technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div
          className="flex items-center gap-2 pt-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.7)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
                (e.currentTarget as HTMLElement).style.color = 'white';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.7)';
              }}
            >
              <Github size={13} />
              Code
            </a>
          )}
          {link && link !== '#' && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(99,102,241,0.2))',
                border: '1px solid rgba(139,92,246,0.4)',
                color: '#c4b5fd',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(99,102,241,0.35))';
                (e.currentTarget as HTMLElement).style.color = 'white';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, rgba(139,92,246,0.3), rgba(99,102,241,0.2))';
                (e.currentTarget as HTMLElement).style.color = '#c4b5fd';
              }}
            >
              <ArrowUpRight size={13} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
