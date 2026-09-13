
import React from 'react';
import { Calendar, MapPin, Briefcase, Sparkles, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  tagline?: string;
  description: string;
  highlights: string[];
  skills: string[];
  certificateUrl?: string;
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 'syncfusion',
      role: 'Junior Software Engineer',
      company: 'Syncfusion',
      location: 'Chennai, Tamil Nadu, India',
      period: 'Jan 2026 - Present',
      isCurrent: true,
      tagline: 'Bold Agent Team — Focused on Retrieval-Augmented Generation (RAG) & Agentic AI Systems',
      description: 'Joined Syncfusion as a Junior Software Engineer building scalable AI agents and backend systems.',
      highlights: [
        'Currently working on the Bold Agent Team, building and learning Retrieval-Augmented Generation (RAG) systems.',
        'Hands-on with LangChain for LLM orchestration and designing Deep Agents architecture.',
        'Utilizing .NET (C#) and TypeScript for robust backend and agentic microservice development.',
        'Completed a 2-month structured onboarding training program covering .NET, C#, HTML, CSS, SCSS, JavaScript, and TypeScript.',
      ],
      skills: ['RAG', 'LangChain', 'Deep Agents', '.NET', 'C#', 'TypeScript', 'SCSS', 'HTML5/CSS3', 'JavaScript'],
    },
    {
      id: 'sd-innovations',
      role: 'React Developer Intern',
      company: 'SD Innovations',
      location: 'Remote / India',
      period: '3 Months Internship',
      isCurrent: false,
      tagline: 'Worked as a React Developer building modern frontend interfaces (Stipend: ₹18,000/month)',
      description: 'Completed a 3-month stipend-backed internship focused on frontend React development.',
      highlights: [
        'Developed reusable, high-performance React components and interactive user interfaces.',
        'Integrated RESTful APIs and managed complex frontend application states.',
        'Earned a performance stipend of ₹18,000/month for delivering clean, responsive UI code on schedule.',
      ],
      skills: ['React.js', 'JavaScript', 'HTML5/CSS3', 'REST APIs', 'State Management', 'UI/UX'],
    },
    {
      id: 'octanet',
      role: 'Web Development Intern',
      company: 'OCTANET SERVICES PVT LTD',
      location: 'Remote',
      period: 'Jul 2024 - Sep 2024',
      isCurrent: false,
      tagline: 'Focused on responsive UI design and real-world web application development.',
      description: 'Gained hands-on experience in full-stack web development best practices.',
      highlights: [
        'Completed hands-on training in HTML5, CSS3, and JavaScript for modern web development.',
        'Developed responsive user interfaces, improving design and functionality for live projects.',
        'Collaborated with industry experts to apply best practices in React.js and Figma-based prototyping.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design', 'Figma', 'UI/UX'],
      certificateUrl: 'https://drive.google.com/file/d/1lnHzRTRs8iPOBvPW93tseaieK_uZWT5m/view?usp=sharing',
    },
  ];

  return (
    <section id="experience" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="section-title text-foreground">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
          <p className="section-subtitle">
            My professional career path, current engineering work, and internships
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`p-8 rounded-2xl bg-card border ${
                exp.isCurrent ? 'border-primary/60 shadow-xl shadow-primary/10' : 'border-border'
              } hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 animate-fade-in relative overflow-hidden`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {exp.isCurrent && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-primary to-primary/80 text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl flex items-center gap-1.5 shadow-md">
                  <Sparkles size={14} className="animate-spin" />
                  CURRENT ROLE
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-sm font-medium mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 text-primary">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Briefcase size={22} className="text-primary shrink-0" />
                    {exp.role}
                  </h3>
                  <p className="text-lg font-semibold text-primary/90 mt-1">{exp.company}</p>
                  {exp.tagline && (
                    <p className="text-sm text-muted-foreground mt-1 italic font-medium">{exp.tagline}</p>
                  )}
                </div>

                {exp.certificateUrl && (
                  <Button variant="outline" size="sm" className="shrink-0 flex items-center gap-1.5 border-primary/30 hover:bg-primary/10" asChild>
                    <a href={exp.certificateUrl} target="_blank" rel="noopener noreferrer">
                      View Certificate
                      <ExternalLink size={14} />
                    </a>
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-base font-semibold mb-3 text-foreground">Key Contributions & Learnings:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2.5 text-foreground/90">Skills & Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
                          ['RAG', 'LangChain', 'Deep Agents', '.NET', 'TypeScript', 'C#'].includes(skill)
                            ? 'bg-primary/20 text-primary border border-primary/40'
                            : 'bg-secondary text-secondary-foreground border border-border/50'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
