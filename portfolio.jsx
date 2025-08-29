import React, { useState, useEffect } from 'react';
import { GitHub, LinkedIn, Facebook, WhatsApp, Discord, Twitter, Instagram, Mail, Globe, MessageCircle, User, Code, Briefcase, BookOpen, Send } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const socialLinks = [
    { icon: GitHub, href: '#', label: 'GitHub' },
    { icon: LinkedIn, href: '#', label: 'LinkedIn' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: WhatsApp, href: '#', label: 'WhatsApp' },
    { icon: Discord, href: '#', label: 'Discord' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  const skills = [
    'JavaScript', 'React', 'TypeScript', 'Node.js', 'HTML5', 'CSS3',
    'Tailwind CSS', 'Next.js', 'GraphQL', 'MongoDB', 'PostgreSQL'
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with user authentication and payment processing.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: 'https://placehold.co/400x250/1a1a2e/ffffff?text=E-Commerce+Platform'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates.',
      technologies: ['React', 'Firebase', 'Redux'],
      image: 'https://placehold.co/400x250/1a1a2e/ffffff?text=Task+Manager'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather application with geolocation and forecast data.',
      technologies: ['JavaScript', 'APIs', 'CSS3'],
      image: 'https://placehold.co/400x250/1a1a2e/ffffff?text=Weather+Dashboard'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-black to-red-900 text-white overflow-hidden relative">
      {/* Animated Background Network */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          {[...Array(20)].map((_, i) => (
            <circle
              key={i}
              cx={Math.random() * 100 + '%'}
              cy={Math.random() * 100 + '%'}
              r="1"
              fill="white"
              className="animate-pulse"
            />
          ))}
          {[...Array(30)].map((_, i) => (
            <line
              key={i}
              x1={Math.random() * 100 + '%'}
              y1={Math.random() * 100 + '%'}
              x2={Math.random() * 100 + '%'}
              y2={Math.random() * 100 + '%'}
              stroke="white"
              strokeWidth="0.5"
              opacity="0.3"
            />
          ))}
        </svg>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">
            Benali <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-red-400">aldehafid</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {['About Me', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', ''))}
                className={`font-medium transition-colors duration-300 hover:text-green-400 ${
                  activeSection === item.toLowerCase().replace(' ', '') ? 'text-green-400' : 'text-gray-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-sm border-t border-white/20">
            <div className="px-6 py-4 space-y-4">
              {['About Me', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', ''))}
                  className="block w-full text-left font-medium text-gray-300 hover:text-green-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative z-50 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Benali <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-red-400">aldehafid</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Software Engineer • Front-end Developer
            </p>
          </div>

          <div className="flex justify-center space-x-4 mb-12">
            {socialLinks.map((link, index) => (
              <button
                key={index}
                className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                onClick={() => window.open(link.href, '_blank')}
              >
                <link.icon className="w-6 h-6 text-white" />
              </button>
            ))}
          </div>

          <div className="flex justify-center space-x-8">
            {['About Me', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', ''))}
                className="font-medium text-gray-300 hover:text-green-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-red-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://placehold.co/500x400/1a1a2e/ffffff?text=Benali+Aldehafid" 
                alt="Benali Aldehafid" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I'm a passionate software engineer and front-end developer with over 5 years of experience creating 
                beautiful, functional, and user-friendly web applications. My journey in technology began with a curiosity 
                about how things work, which evolved into a deep passion for building digital experiences.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                I specialize in modern JavaScript frameworks and libraries, focusing on creating responsive, accessible, 
                and performant web applications. When I'm not coding, you can find me exploring new technologies, contributing 
                to open-source projects, or learning about the latest developments in web development.
              </p>
              <div className="flex space-x-4">
                <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-medium transition-colors">
                  Download CV
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border border-green-600 hover:bg-green-600 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Contact Me
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-50 py-20 px-6 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-red-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">
                    {skill.includes('JavaScript') && <Code />}
                    {skill.includes('React') && <Code />}
                    {skill.includes('Node') && <Code />}
                    {skill.includes('HTML') && <Globe />}
                    {skill.includes('CSS') && <Code />}
                    {skill.includes('MongoDB') && <Briefcase />}
                    {skill.includes('PostgreSQL') && <BookOpen />}
                  </div>
                  <p className="text-gray-300">{skill}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-red-400 mx-auto"></div>
          </div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="grid md:grid-cols-3">
                  <div className="md:col-span-1">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="md:col-span-2 p-8">
                    <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="bg-green-600/20 text-green-400 px-3 py-1 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-medium transition-colors">
                        View Demo
                      </button>
                      <button className="border border-green-600 hover:bg-green-600 hover:text-white px-6 py-2 rounded-lg font-medium transition-colors">
                        Source Code
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-50 py-20 px-6 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-green-400 to-red-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. 
                Feel free to reach out to me using any of the methods below.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Mail className="w-6 h-6 text-green-400" />
                  <span className="text-gray-300">benali.aldehafid@example.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="w-6 h-6 text-green-400" />
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className="w-6 h-6 text-green-400" />
                  <span className="text-gray-300">New York, NY</span>
                </div>
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Your message"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-medium transition-colors w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-50 py-8 px-6 border-t border-white/20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Benali Aldehafid. All rights reserved.
          </p>
          <div className="mt-4 flex justify-center space-x-6">
            {socialLinks.slice(0, 5).map((link, index) => (
              <button
                key={index}
                className="text-gray-400 hover:text-green-400 transition-colors"
                onClick={() => window.open(link.href, '_blank')}
              >
                <link.icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Scroll Indicator */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
};

export default App;