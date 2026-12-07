import React from 'react';
import ProjectCard from './ProjectCard';
import { Github, Rocket } from 'lucide-react';
import instagram from '../Assets/instagram.png';
import notes from '../Assets/notes.png';
import cybermind from '../Assets/cybermind.png';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Modern Job Board Application',
      description: 'A responsive full-stack job portal for both job seekers and recruiters, with smart filtering, salary conversion, and real-time search.',
      year: '2025',
      link: 'https://cybermind-works-1.onrender.com',
      githubLink: 'https://github.com/syedjaleel850/Cybermind-Works',
      image: cybermind,
      points: [
        'Built modern responsive UI using React.js, Tailwind CSS, and Vite for optimal performance.',
        'Implemented advanced real-time filtering with multiple search parameters and job type options.',
        'Developed interactive salary range slider with automatic monthly-to-LPA conversion.',
        'Integrated robust backend using Node.js, Express.js, and MongoDB with REST APIs.',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Jest'],
    },
    {
      title: 'Full-Stack Note-Taking Application',
      description: 'A secure MERN stack note-taking web app with JWT authentication and email OTP verification.',
      year: '2025',
      link: 'https://notes-app-1-tg65.onrender.com/',
      githubLink: 'https://github.com/syedjaleel850/Notes-app',
      image: notes,
      points: [
        'Developed a secure full-stack note-taking application with JWT-based user authentication.',
        'Implemented CRUD functionality for managing notes efficiently.',
        'Integrated email OTP verification for user signup using Nodemailer.',
        'Built responsive mobile-first UI with Tailwind CSS.',
      ],
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Nodemailer'],
    },
    {
      title: 'Instagram Clone – Full-Stack Web App',
      description: 'A full-stack social media clone with core Instagram features like posts, stories, likes, and comments.',
      year: '2025',
      link: 'https://syedjaleel-insta.netlify.app/',
      githubLink: 'https://github.com/syedjaleel850/instagram_clone',
      image: instagram,
      points: [
        'Built a full-stack Instagram clone featuring posts, stories, likes, and comments functionality.',
        'Developed RESTful APIs with Express.js and JSON Server for real-time CRUD operations.',
        'Designed a clean, responsive UI using React (Vite) and Bootstrap.',
      ],
      technologies: ['React (Vite)', 'Express.js', 'Bootstrap', 'REST API', 'Netlify'],
    },
    {
      title: 'Smart Grocery List & Expiry Tracker',
      description: 'A full-stack web application for efficient grocery tracking with expiry alerts.',
      year: '2025',
      link: 'https://grocery-minder-hero.netlify.app/',
      githubLink: 'https://github.com/syedjaleel850/grocery-minder-hero.git',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000',
      points: [
        'Built a full-stack web application using React for efficient grocery tracking with expiry alerts.',
        'Implemented user authentication, search & filters, email notifications (Nodemailer), and dashboard insights.',
        'Designed a responsive UI with optimized API performance for seamless user experience.',
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Nodemailer'],
    },
    {
      title: 'Netflix UI Clone',
      description: 'A fully responsive web application that adapts seamlessly across various devices.',
      year: '2024',
      link: 'https://syedjaleelclone.netlify.app/',
      githubLink: 'https://github.com/syedjaleel850/Netflix.git',
      image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1000',
      points: [
        'Developed a fully responsive Netflix clone that adapts seamlessly across all devices.',
        'Implemented interactive elements using HTML, CSS, and JavaScript.',
        'Ensured cross-browser compatibility by testing across major web browsers.',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
      title: 'Diabetic Retinopathy Lesion Segmentation',
      description: 'A deep learning model using Swin UNet to segment five key lesions in diabetic retinopathy images.',
      year: '2025',
      link: '#',
      githubLink: '#',
      image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1000',
      points: [
        'Developed a deep learning model using Swin Transformer U-Net to segment five key retinal lesions.',
        'Achieved Overall Accuracy of 99.70% and Overall IoU of 96.70%.',
        'Utilized Python, TensorFlow, and OpenCV for image processing and model training.',
      ],
      technologies: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning'],
    },
  ];

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none opacity-40" />
      <div
        className="absolute top-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          transform: 'translate(-30%, -30%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <div className="section-label mx-auto w-fit">
            <Rocket size={12} /> Projects
          </div>
          <h2 className="section-title text-white mt-2 mb-4">
            Featured <span className="gradient-text-static">Work</span>
          </h2>
          <p className="section-subtitle mx-auto text-center max-w-2xl">
            A selection of my recent projects demonstrating my problem-solving approach and technical depth.
          </p>
          <div className="flex justify-center mt-6">
            <a
              href="https://github.com/syedjaleel850"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2 text-sm"
            >
              <Github size={16} />
              View All on GitHub
            </a>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="reveal"
              style={{ animationDelay: `${(idx % 3) * 0.1}s` }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                year={project.year}
                link={project.link}
                githubLink={project.githubLink}
                image={project.image}
                points={project.points}
                technologies={project.technologies}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 reveal">
          <p className="text-white/40 text-sm mb-4">Want to see more of my work?</p>
          <a
            href="https://github.com/syedjaleel850"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Github size={18} />
            Explore My GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
