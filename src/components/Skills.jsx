import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Server, Database, Box } from 'lucide-react';

const SkillCategory = ({ title, icon: Icon, skills, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/20 transition-all group"
  >
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${color} bg-opacity-10`}>
      <Icon className={color.replace('bg-', 'text-')} size={24} />
    </div>
    <h3 className="text-white font-bold mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span 
          key={skill} 
          className="px-3 py-1 bg-white/5 text-slate-400 text-xs rounded-full border border-white/5 group-hover:border-indigo-500/30 transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const categories = [
    {
      title: "Languages",
      icon: Terminal,
      skills: ["C++", "JavaScript", "Python", "C"],
      color: "bg-blue-500"
    },
    {
      title: "Frontend",
      icon: Layout,
      skills: ["HTML5", "CSS3","JavaScript", "React.js", "Tailwind CSS", ],
      color: "bg-indigo-500"
    },
    {
      title: "Backend",
      icon: Server,
      skills: ["Node.js", "Express.js", "REST APIs"],
      color: "bg-purple-500"
    },
    {
      title: "Database & Tools",
      icon: Database,
      skills: ["MongoDB", "Git", "GitHub", "VS Code"],
      color: "bg-emerald-500"
    }
  ];

  return (
    <section id="skills" className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white flex items-center gap-4">
            <span className="text-indigo-500 font-mono text-xl">02.</span> Tech Stack
          </h2>
          <p className="text-slate-500 mt-2">The tools and technologies I use to bring ideas to life.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <SkillCategory key={index} {...cat} />
        ))}
      </div>
    </section>
  );
};

export default Skills;