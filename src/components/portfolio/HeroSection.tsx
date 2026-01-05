import React, { useEffect, useState } from 'react';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = [
    'Full-Stack Developer',
    'Laravel Specialist',
    'Python Enthusiast',
    'UI/UX Designer',
    'Problem Solver'
  ];

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-blue-400 text-sm font-medium">Available for opportunities</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Rym Manuel
            </span>
          </h1>
          
          <div className="h-16 md:h-20 flex items-center justify-center lg:justify-start">
            <span className="text-2xl md:text-4xl text-slate-400 font-light">
              {displayText}
              <span className="animate-pulse text-blue-400">|</span>
            </span>
          </div>

          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Crafting digital experiences with modern technologies. 
            Passionate about building scalable applications and beautiful interfaces.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1"
            >
              View My Work
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 border border-slate-700 rounded-xl text-white font-semibold hover:bg-slate-800/50 hover:border-slate-600 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex gap-4 justify-center lg:justify-start">
            <a
              href="https://github.com/RymManuel"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Right Content - Photo */}
        <div className="flex-1 flex justify-center">
          <div className="relative">
            {/* Decorative rings */}
            <div className="absolute inset-0 -m-8">
              <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-spin-slow" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-4 border border-purple-500/20 rounded-full animate-spin-slow" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-2xl" />
            
            {/* Image container */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-slate-800 shadow-2xl shadow-blue-500/20">
              <img
                src="https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg"
                alt="Rym Manuel Diestro"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-4 py-2 bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700 shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
              <span className="text-blue-400 font-semibold">Laravel</span>
            </div>
            <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700 shadow-lg animate-bounce" style={{ animationDuration: '3.5s' }}>
              <span className="text-purple-400 font-semibold">Python</span>
            </div>
            <div className="absolute top-1/2 -right-8 px-4 py-2 bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700 shadow-lg animate-bounce" style={{ animationDuration: '4s' }}>
              <span className="text-cyan-400 font-semibold">React</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors cursor-pointer"
      >
        <span className="text-sm font-medium">Scroll Down</span>
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;
