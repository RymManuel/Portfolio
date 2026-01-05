import React from 'react';
import { ExternalLink, Award, Calendar, Clock } from 'lucide-react';

interface Certification {
  id: number;
  title: string;
  skills: string[];
  date: string;
  duration: string;
  image: string;
}

const CertificationsSection: React.FC = () => {
  const certifications: Certification[] = [
    {
      id: 1,
      title: 'Build with AI: Leverage Claude Code Subagents in Software Projects',
      skills: ['Anthropic Claude', 'Artificial Intelligence (AI)'],
      date: 'Dec 18, 2025',
      duration: '50 minutes',
      image: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586811941_c3831b19.png',
    },
    {
      id: 2,
      title: 'Communicating with Confidence',
      skills: ['Communication', 'Self-confidence'],
      date: 'Dec 18, 2025',
      duration: '1 hour 13 minutes',
      image: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586816591_c67b986c.png',
    },
    {
      id: 3,
      title: 'Incident Response Leadership for Cybersecurity Managers',
      skills: ['Cybersecurity Incident Response', 'Governance, Risk Management, and Compliance (GRC)', 'Security Incident Response'],
      date: 'Dec 18, 2025',
      duration: '58 minutes',
      image: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586819635_8c43cc26.png',
    },
    {
      id: 4,
      title: 'Using Python for Automation',
      skills: ['Process Automation', 'Python (Programming Language)'],
      date: 'Dec 18, 2025',
      duration: '1 hour 15 minutes',
      image: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586821900_c94f23e7.png',
    },
    {
      id: 5,
      title: 'Critical Thinking for Better Judgment and Decision-Making',
      skills: ['Critical Thinking', 'Decision-Making'],
      date: 'Dec 19, 2025',
      duration: '56 minutes',
      image: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586825396_fdaf6c33.png',
    },
  ];

  const handleCertClick = () => {
    window.open('https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/', '_blank');
  };

  return (
    <section id="certifications" className="relative py-24 bg-slate-900">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            Continuous Learning
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Verified credentials from LinkedIn Learning demonstrating commitment to growth
          </p>
        </div>

        {/* LinkedIn Badge */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-blue-600/10 border border-blue-500/20">
            <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <span className="text-blue-400 font-medium">LinkedIn Learning Certified</span>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              onClick={handleCertClick}
              className="group cursor-pointer rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/30 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Certificate Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                
                {/* View Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-blue-500/90 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="w-3 h-3" />
                  View on LinkedIn
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-cyan-500/10 shrink-0">
                    <Award className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.slice(0, 2).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-slate-700/50 text-slate-300 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 2 && (
                    <span className="px-3 py-1 rounded-full bg-slate-700/50 text-slate-400 text-xs">
                      +{cert.skills.length - 2} more
                    </span>
                  )}
                </div>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {cert.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {cert.duration}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-1"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            View All Certifications on LinkedIn
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
