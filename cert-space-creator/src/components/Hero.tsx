import React, { useState, useEffect } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profile from '../Assets/Profile.png';

const Hero: React.FC = () => {
  const roles = [
    'RAG Systems & Deep Agents',
    'LangChain & Agentic AI',
    'React & Frontend Engineering',
    '.NET (C#) & TypeScript Backends',
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [fadeState, setFadeState] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState(false);
      setTimeout(() => {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setFadeState(true);
      }, 300);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden relative container mx-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-semibold tracking-wide shadow-sm hover:shadow-primary/20 transition-all">
              <Sparkles size={16} className="text-primary animate-pulse" />
              <span>Junior Software Engineer @ Syncfusion (Bold Agent Team)</span>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                <span className="text-2xl">👋</span>
                <span>Hello, I am</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white">
                Syed<span className="text-primary">Jaleel</span>
              </h1>
            </div>

            <div className="h-16 sm:h-20 flex items-center">
              <p className="text-2xl sm:text-3xl font-semibold text-foreground/90 leading-snug">
                Specializing in{' '}
                <span
                  className={`text-primary inline-block transition-all duration-300 transform ${fadeState ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-95'
                    }`}
                >
                  {roles[currentRoleIndex]}
                </span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Junior Software Engineer at Syncfusion building Retrieval-Augmented Generation (RAG) systems and Deep Agents. Experienced with React.js, .NET (C#), TypeScript, and modern web architectures.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild size="lg" className="rounded-md bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
                <a href="#experience">Explore Experience →</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-md border-border bg-blue-600 hover:bg-blue-700 text-white">
                <a href="https://www.linkedin.com/in/syedjaleel" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Linkedin size={18} />
                  LinkedIn Profile
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-md border-border bg-card hover:bg-secondary text-foreground">
                <a href="https://drive.google.com/file/d/1xDzyros7tdaT5nY91u3D8POBskkVSNQn/view?usp=drive_link" target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a href="https://github.com/syedjaleel" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-all" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/syedjaleel" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-all" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="mailto:syedjaleel850@gmail.com" className="p-2.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-all" aria-label="Email">
                <Mail size={20} />
              </a>
              <a href="https://wa.me/917092199238" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-all" aria-label="WhatsApp">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] flex items-center justify-center animate-fade-in-left">
            {/* Glowing background effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-blue-500/10 to-primary/20 rounded-3xl blur-3xl animate-pulse"></div>

            <div className="relative z-10">
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl shadow-primary/25 hover:scale-105 transition-transform duration-500">
                <img
                  src={profile}
                  alt="Syed Jaleel"
                  className="w-full h-full object-cover scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -inset-8 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur-3xl -z-10 opacity-70"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block animate-bounce">
          <a href="#about" className="p-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;