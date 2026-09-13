
import React from 'react';
import { Code, Database, Cpu, Palette, Sparkles } from 'lucide-react';

interface Skill {
  name: string;
  category: 'ai' | 'frontend' | 'backend' | 'database' | 'tools';
  level: number; // 1-5
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    // AI & RAG
    { name: 'RAG (Retrieval-Augmented Generation)', category: 'ai', level: 4.6 },
    { name: 'LangChain', category: 'ai', level: 4.5 },
    { name: 'Deep Agents Architecture', category: 'ai', level: 4.4 },
    
    // Languages & Backend
    { name: '.NET (C#)', category: 'backend', level: 4.3 },
    { name: 'TypeScript', category: 'backend', level: 4.5 },
    { name: 'Express Js', category: 'backend', level: 4.4 },
    { name: 'Node Js', category: 'backend', level: 4.3 },
    { name: 'Python', category: 'backend', level: 3.8 },
    { name: 'Java', category: 'backend', level: 3.2 },

    // Frontend
    { name: 'React', category: 'frontend', level: 4.5 },
    { name: 'JavaScript', category: 'frontend', level: 4.5 },
    { name: 'HTML5 & CSS3', category: 'frontend', level: 4.5 },
    { name: 'SCSS', category: 'frontend', level: 4.2 },
    { name: 'Tailwind CSS', category: 'frontend', level: 4.5 },
    { name: 'Bootstrap', category: 'frontend', level: 3.5 },

    // Database
    { name: 'Mongodb', category: 'database', level: 4 },
    { name: 'SQL / Relational DBs', category: 'database', level: 3.8 },

    // Tools
    { name: 'Git & GitHub', category: 'tools', level: 0 },
    { name: 'Postman', category: 'tools', level: 0 },
    { name: 'Figma', category: 'tools', level: 0 },
    { name: 'VS Code', category: 'tools', level: 0 },
  ];

  const categories = [
    { id: 'ai', name: 'AI & RAG Engineering', icon: <Sparkles className="w-5 h-5 text-primary animate-pulse" /> },
    { id: 'backend', name: 'Backend & Languages', icon: <Cpu className="w-5 h-5 text-primary" /> },
    { id: 'frontend', name: 'Frontend & UI', icon: <Palette className="w-5 h-5 text-primary" /> },
    { id: 'database', name: 'Database', icon: <Database className="w-5 h-5 text-primary" /> },
    { id: 'tools', name: 'Tools & Ecosystem', icon: <Code className="w-5 h-5 text-primary" /> },
  ];

  return (
    <section id="skills" className="py-16 md:py-24 bg-secondary/30 container mx-auto">
      <div className="px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Technical Skills & Stack</h2>
          <div className="w-24 h-1.5 bg-primary/90 mx-auto mb-6 rounded-full"></div>
          <p className="text-muted-foreground text-lg">
            Technologies, AI frameworks, and programming languages I work with every day
          </p>
        </div>

        <div className="space-y-10 max-w-5xl mx-auto">
          {categories.map((category) => (
            <div key={category.id} className="animate-fade-in">
              <div className="flex items-center gap-3 mb-5 px-2">
                {category.icon}
                <h3 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                  {category.name}
                </h3>
              </div>
              <div className={`grid ${category.id === 'tools' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'} gap-4`}>
                {skills
                  .filter(skill => skill.category === category.id)
                  .map((skill) => {
                    if (category.id === 'tools') {
                      return (
                        <div
                          key={skill.name}
                          className="px-4 py-3 rounded-lg bg-card border border-border/60 hover:border-primary/50 hover:bg-card/90 hover:shadow-md transition-all flex items-center justify-center"
                        >
                          <span className="text-base font-medium text-foreground text-center">{skill.name}</span>
                        </div>
                      );
                    }
                    
                    const percentage = Math.round((skill.level / 5) * 100);
                    return (
                      <div
                        key={skill.name}
                        className="p-4 rounded-xl bg-card border border-border/60 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
                      >
                        <div className="flex justify-between items-center mb-2.5">
                          <span className="font-semibold text-foreground text-sm sm:text-base">{skill.name}</span>
                          <span className="text-xs text-primary font-bold px-2 py-0.5 rounded bg-primary/10">{percentage}%</span>
                        </div>
                        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary via-primary/90 to-blue-400 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
