import React from 'react';
import { Code2, Rocket, Users, Coffee, Calendar, MapPin, GraduationCap, Briefcase } from 'lucide-react';

const AboutSection: React.FC = () => {
  const stats = [
    { icon: Code2, value: '10+', label: 'Technologies', color: 'text-blue-400' },
    { icon: Rocket, value: '5+', label: 'Projects', color: 'text-purple-400' },
    { icon: Users, value: '100%', label: 'Dedication', color: 'text-cyan-400' },
    { icon: Coffee, value: '∞', label: 'Coffee Cups', color: 'text-amber-400' },
  ];

  const timeline = [
    {
      year: '2025',
      title: 'Full-Stack Developer',
      description: 'Building web applications with Laravel, React, and modern technologies',
      icon: Briefcase,
      current: true,
    },
    {
      year: '2024',
      title: 'Learning & Growing',
      description: 'Completed multiple certifications in AI, Python, and Cybersecurity',
      icon: GraduationCap,
      current: false,
    },
    {
      year: '2023',
      title: 'Started Coding Journey',
      description: 'Began learning web development fundamentals and programming',
      icon: Code2,
      current: false,
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-slate-900">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get To Know{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Me Better
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A passionate developer dedicated to creating impactful digital solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - About Content */}
          <div className="space-y-8">
            <div className="p-8 rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-4">Who I Am</h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                I'm <span className="text-blue-400 font-semibold">Rym Manuel Diestro</span>, a passionate 
                Full-Stack Developer from the Philippines. I specialize in building modern web applications 
                using cutting-edge technologies like Laravel, React, Python, and Django.
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                My journey in tech started with curiosity and has evolved into a deep passion for creating 
                elegant solutions to complex problems. I believe in writing clean, maintainable code and 
                continuously learning new technologies.
              </p>
              <p className="text-slate-400 leading-relaxed">
                When I'm not coding, you'll find me exploring new frameworks, contributing to open-source 
                projects, or expanding my knowledge through online courses and certifications.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Location</p>
                  <p className="text-white font-medium">Philippines</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Calendar className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">Experience</p>
                  <p className="text-white font-medium">2+ Years</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 text-center"
                >
                  <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2 group-hover:scale-110 transition-transform`} />
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-slate-500 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-slate-700" />
              
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-16 pb-8 last:pb-0">
                  {/* Timeline dot */}
                  <div className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${
                    item.current 
                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30' 
                      : 'bg-slate-800 border border-slate-700'
                  }`}>
                    <item.icon className={`w-5 h-5 ${item.current ? 'text-white' : 'text-slate-400'}`} />
                  </div>
                  
                  {/* Content */}
                  <div className={`p-6 rounded-xl ${
                    item.current 
                      ? 'bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20' 
                      : 'bg-slate-800/30 border border-slate-700/50'
                  }`}>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${
                      item.current 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-slate-700/50 text-slate-400'
                    }`}>
                      {item.year}
                    </span>
                    <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20">
              <h4 className="text-lg font-semibold text-white mb-2">Let's Work Together!</h4>
              <p className="text-slate-400 text-sm mb-4">
                I'm always open to discussing new projects and opportunities.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                Contact Me
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
