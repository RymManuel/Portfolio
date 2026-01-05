import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight, X, Globe, Code } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  images: string[];
  technologies: string[];
  features: string[];
  githubUrl: string;
  category: string;
}

const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects: Project[] = [
    {
      id: 1,
      title: 'CapizXplore',
      description: 'A comprehensive tourism website showcasing Capiz, the Seafood Capital of the Philippines.',
      longDescription: 'CapizXplore is a beautifully designed tourism platform that highlights the rich culture, stunning attractions, and delicious cuisine of Capiz province. The website features an interactive carousel showcasing local landmarks, a detailed attractions section with high-quality imagery, and comprehensive information about local seafood dishes and specialties.',
      images: [
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586841604_4842ba92.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586847820_4028b50d.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586851318_6e18528a.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586870600_f29cd0d7.jpg',
      ],
      technologies: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript', 'Swiper.js'],
      features: [
        'Interactive image carousel with Swiper.js',
        'Responsive design for all devices',
        'Top attractions showcase',
        'Local cuisine guide',
        'Contact form integration',
        'Smooth scroll navigation',
      ],
      githubUrl: 'https://github.com/RymManuel',
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Laravel Employee Management System',
      description: 'A full-stack employee and department management dashboard built with Laravel.',
      longDescription: 'This comprehensive employee management system provides a complete solution for managing organizational structure. Built with Laravel and featuring a modern dark-themed UI, the application allows administrators to manage departments, track employees, and monitor key metrics through an intuitive dashboard interface.',
      images: [
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586874353_9c7749a5.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586876104_81cb7f7b.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586886534_0743b387.jpg',
        'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586890442_005f5c58.jpg',
      ],
      technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      features: [
        'Department CRUD operations',
        'Employee management system',
        'Dashboard with key metrics',
        'Modal-based editing interface',
        'Dark mode UI design',
        'User authentication',
      ],
      githubUrl: 'https://github.com/RymManuel',
      category: 'Full-Stack',
    },
  ];

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="relative py-24 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Showcasing real-world applications built with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 overflow-hidden hover:border-purple-500/30 transition-all duration-500"
            >
              {/* Project Image Carousel */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-purple-500/90 backdrop-blur-sm text-white text-xs font-medium">
                  {project.category}
                </div>

                {/* Image Count */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-sm text-white text-xs font-medium">
                  {project.images.length} Screenshots
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-slate-700/50 text-slate-300 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <button
                    onClick={() => openProject(project)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                  >
                    <Globe className="w-4 h-4" />
                    View Details
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-700 rounded-xl text-white font-medium hover:bg-slate-800 hover:border-slate-600 transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/RymManuel"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-slate-700 rounded-xl text-white font-semibold hover:bg-slate-800 hover:border-slate-600 transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
            onClick={closeProject}
          />

          {/* Modal Content */}
          <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={closeProject}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-800/80 backdrop-blur-sm text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Carousel */}
            <div className="relative aspect-video">
              <img
                src={selectedProject.images[currentImageIndex]}
                alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Arrows */}
              {selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 backdrop-blur-sm text-white hover:bg-slate-800 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 backdrop-blur-sm text-white hover:bg-slate-800 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {selectedProject.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentImageIndex
                        ? 'bg-white w-6'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium mb-2">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 shrink-0"
                >
                  <Github className="w-5 h-5" />
                  View on GitHub
                </a>
              </div>

              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                {selectedProject.longDescription}
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5 text-purple-400" />
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" />
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
