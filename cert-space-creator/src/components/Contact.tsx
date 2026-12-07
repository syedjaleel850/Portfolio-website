import React, { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Trigger mailto fallback
    const mailtoLink = `mailto:syedjaleel850@gmail.com?subject=${encodeURIComponent(formState.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`)}`;
    window.open(mailtoLink);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'syedjaleel850@gmail.com', href: 'mailto:syedjaleel850@gmail.com', color: '#a78bfa' },
    { icon: Phone, label: 'Phone', value: '+91 7092199238', href: 'tel:7092199238', color: '#67e8f9' },
    { icon: MapPin, label: 'Location', value: 'Villupuram, Tamil Nadu, India', href: null, color: '#6ee7b7' },
  ];

  const socialLinks = [
    { href: 'https://www.linkedin.com/in/syed-jaleel-2b7878281/', icon: Linkedin, label: 'LinkedIn', color: '#0A66C2', bg: 'rgba(10,102,194,0.15)', border: 'rgba(10,102,194,0.3)' },
    { href: 'https://github.com/syedjaleel850', icon: Github, label: 'GitHub', color: '#fff', bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)' },
    { href: 'mailto:syedjaleel850@gmail.com', icon: Mail, label: 'Email', color: '#a78bfa', bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)' },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute top-0 left-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)',
          transform: 'translate(-50%, -30%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-label mx-auto w-fit">
            <Mail size={12} /> Contact
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Get In <span className="gradient-text-static">Touch</span>
          </h2>
          <p className="section-subtitle mx-auto text-center">
            Feel free to reach out for collaborations, job opportunities, or just a friendly chat
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Contact info */}
          <div className="reveal space-y-5">
            <div
              className="p-7 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div
                      className="p-3 rounded-xl flex-shrink-0"
                      style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-xs text-white/35 font-medium mb-0.5">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-sm text-white/80 hover:text-white transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="text-sm text-white/80">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="mt-8 pt-6 border-t border-white/[0.06]">
                <p className="text-xs text-white/35 font-medium mb-4 uppercase tracking-widest">Connect</p>
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ href, icon: Icon, label, color, bg, border }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-3 rounded-xl transition-all duration-200 hover:scale-110"
                      style={{ background: bg, border: `1px solid ${border}`, color }}
                    >
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Open to work card */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(34,211,238,0.06) 100%)',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-sm font-semibold text-green-400">Available for opportunities</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                Open to interesting projects, freelance work, and full-time roles in AI, React, or full-stack development.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal" style={{ animationDelay: '0.15s' }}>
            <form
              onSubmit={handleSubmit}
              className="p-7 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formState.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="How can I help you?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-white/50 mb-2 uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    className="form-input resize-none"
                    placeholder="Your message here..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary justify-center text-base"
                  style={{ padding: '0.875rem 1.75rem' }}
                >
                  {submitted ? (
                    <>
                      <CheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
