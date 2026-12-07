import React from 'react';
import { Sparkles, ArrowRight, Mail, Zap } from 'lucide-react';

const CTA: React.FC = () => {
  const traits = ['Flexible', 'Fast Paced', 'Collaborative', 'Quality Code'];

  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div
          className="relative overflow-hidden rounded-3xl p-12 md:p-16"
          style={{
            background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(99,102,241,0.1) 50%, rgba(34,211,238,0.08) 100%)',
            border: '1px solid rgba(139,92,246,0.3)',
          }}
        >
          {/* Background decorative orbs */}
          <div
            className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(139,92,246,0.25) 0%, transparent 70%)',
              transform: 'translate(30%, -30%)',
              filter: 'blur(60px)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)',
              transform: 'translate(-30%, 30%)',
              filter: 'blur(60px)',
            }}
          />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-semibold"
              style={{
                background: 'rgba(139,92,246,0.2)',
                border: '1px solid rgba(139,92,246,0.4)',
                color: '#c4b5fd',
              }}
            >
              <Sparkles size={14} className="text-violet-400" />
              Let's Work Together
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
              Ready to bring your{' '}
              <span className="gradient-text">ideas to life?</span>
            </h2>

            <p className="text-lg text-white/60 mb-8 max-w-xl mx-auto leading-relaxed">
              Let's collaborate and create something amazing together that makes a real impact.
            </p>

            {/* Traits */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {traits.map(trait => (
                <div
                  key={trait}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.7)',
                  }}
                >
                  <Zap size={12} className="text-violet-400" />
                  {trait}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="btn-primary text-base">
                <Mail size={18} />
                Get In Touch
                <ArrowRight size={16} />
              </a>
              <a
                href="https://drive.google.com/file/d/1xDzyros7tdaT5nY91u3D8POBskkVSNQn/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-base"
              >
                View Resume ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
