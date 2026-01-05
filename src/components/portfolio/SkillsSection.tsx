import React, { useState } from 'react';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
}

interface Tool {
  name: string;
  icon: string;
  color: string;
}

const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'frontend' | 'backend' | 'database'>('frontend');

  const skills: Record<string, Skill[]> = {
    frontend: [
      { name: 'HTML5', level: 95, color: 'from-orange-500 to-red-500', icon: '🌐' },
      { name: 'CSS3', level: 90, color: 'from-blue-500 to-blue-600', icon: '🎨' },
      { name: 'Tailwind CSS', level: 92, color: 'from-cyan-400 to-blue-500', icon: '💨' },
      { name: 'JavaScript', level: 85, color: 'from-yellow-400 to-yellow-500', icon: '⚡' },
    ],
    backend: [
      { name: 'Laravel', level: 88, color: 'from-red-500 to-red-600', icon: '🔥' },
      { name: 'Python', level: 82, color: 'from-blue-400 to-yellow-400', icon: '🐍' },
      { name: 'Django', level: 78, color: 'from-green-600 to-green-700', icon: '🎯' },
      { name: 'PHP', level: 85, color: 'from-purple-500 to-indigo-600', icon: '🐘' },
    ],
    database: [
      { name: 'MySQL', level: 85, color: 'from-blue-500 to-cyan-500', icon: '🗃️' },
    ],
  };

  const tools: Tool[] = [
    { name: 'Figma', icon: 'F', color: 'bg-gradient-to-br from-pink-500 to-purple-600' },
    { name: 'Git', icon: 'G', color: 'bg-gradient-to-br from-orange-500 to-red-600' },
    { name: 'VS Code', icon: 'VS', color: 'bg-gradient-to-br from-blue-500 to-blue-600' },
    { name: 'GitHub', icon: 'GH', color: 'bg-gradient-to-br from-slate-600 to-slate-800' },
  ];

  const categories = [
    { id: 'frontend', label: 'Frontend', icon: '🎨' },
    { id: 'backend', label: 'Backend', icon: '⚙️' },
    { id: 'database', label: 'Database', icon: '🗄️' },
  ];

  return (
    <section id="skills" className="relative py-24 bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            Technical Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Skills &{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {skills[activeCategory].map((skill, index) => (
            <div
              key={skill.name}
              className="group p-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/30 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="relative h-3 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Skills Overview */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-8">All Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {Object.values(skills).flat().map((skill) => (
              <div
                key={skill.name}
                className="group px-6 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800 transition-all duration-300"
              >
                <span className="mr-2">{skill.icon}</span>
                <span className="text-white font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div>
          <h3 className="text-2xl font-bold text-white text-center mb-8">Development Tools</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <div
                key={tool.name}
                className="group p-6 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-2 text-center"
              >
                <div className={`w-16 h-16 ${tool.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white text-xl font-bold">{tool.icon}</span>
                </div>
                <h4 className="text-lg font-semibold text-white">{tool.name}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center">
          <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-slate-800/50 border border-slate-700/50">
            <span className="text-slate-400">Always learning</span>
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-slate-400">Always growing</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
