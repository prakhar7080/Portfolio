import React from 'react';
import { ExternalLink, ShieldCheck, Book, Rocket } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const isRealLink = (url) => Boolean(url && url !== '#');

const ProjectCard = ({ title, description, tech, github, live, icon: Icon, gradient }) => {
  const hasLive = isRealLink(live);

  return (
    <div className="group relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-all overflow-hidden">
      {/* Background Glow Effect */}
      <div className={`absolute -inset-px bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-indigo-400">
            <Icon size={28} />
          </div>
          <div className="flex gap-4 text-slate-400">
            <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Open GitHub">
              <SiGithub size={20} />
            </a>
            {hasLive && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Open Live Demo">
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t) => (
            <span key={t} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 text-slate-500 border border-white/5">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {hasLive && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-3 bg-white text-black rounded-xl font-bold text-sm hover:bg-indigo-500 hover:text-white transition-all"
            >
              Live Demo
            </a>
          )}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${hasLive ? 'flex-1' : 'w-full'} text-center py-3 border border-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/5 transition-all`}
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const projectData = [
    {
      title: "Cyberware Platform",
      description: "A comprehensive cybersecurity awareness platform featuring user authentication, gamified quizzes, and interactive courses to educate users on modern threats.",
      tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
      icon: ShieldCheck,
      gradient: "from-emerald-500/20 to-teal-500/20",
      github: "https://github.com/prakhar7080/Cyber-Awareness-Platform",
      live: "#"
    },
    {
      title: "College LMS",
      description: "A MERN stack-based College LMS that allows students and faculty to manage courses, share study materials, track progress, and streamline academic communication.",
      tech: ["Node.js", "Express.js", "MongoDB", "React.js", "Tailwind CSS"],
      icon: Book,
      gradient: "from-blue-500/20 to-indigo-500/20",
      github: "https://github.com/prakhar7080/College-LMS",
      live: "#"
    },
    {
      title: "Artemis 2 Mission Viewer",
      description: "Real-time Artemis 2 mission viewer that parses CCSDS OEM ephemeris data, interpolates spacecraft position by UTC time, and renders the trajectory in 3D with Earth and Moon reference bodies.",
      tech: ["Three.js", "A-Frame", "CCSDS OEM", "Interpolation", "Python", "pandas", "matplotlib"],
      icon: Rocket,
      gradient: "from-fuchsia-500/20 to-indigo-500/20",
      github: "https://github.com/prakhar7080/Artemis-2-Tracker",
      live: "https://artemis-2-tracker-ashy.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white flex items-center gap-4">
          <span className="text-indigo-500 font-mono text-xl">03.</span> Featured Work
        </h2>
        <p className="text-slate-500 mt-2">Selection of my personal and academic projects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projectData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;