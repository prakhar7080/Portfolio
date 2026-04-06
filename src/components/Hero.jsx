import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Download, Send } from 'lucide-react';
import { SiGithub, SiLeetcode } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';

const RESUME_LINK = 'https://drive.google.com/file/d/1WQQG9fGuGE0unEsnAToxjCUnX6YNbPZB/view?usp=sharing';

const Hero = () => {
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const glowX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.25 });
  const glowY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.25 });
  const [showGlow, setShowGlow] = React.useState(false);

  const terminalRows = [
    {
      command: 'whoami',
      output: 'Prakhar Gupta - MERN Developer',
    },
    {
      command: 'stack --primary',
      output: 'React, Node.js, Express, MongoDB, Tailwind',
    },
    {
      command: 'status',
      output: 'Open to internships and full-stack opportunities',
    },
  ];

  const education = [
    {
      period: '2023 — 2027',
      title: 'B.Tech in Computer Science (CSE)',
      subtitle: 'G.L. Bajaj Institute of Technology & Management, Greater Noida',
      active: true,
    },
    {
      period: '2022',
      title: 'Senior Secondary Education',
      subtitle: 'VBS School, Jaunpur',
    },
    {
      period: '2020',
      title: 'Secondary Education',
      subtitle: 'ASHS School, Jaunpur',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center px-6 pt-28 md:pt-32 pb-16 relative overflow-hidden bg-[#030712]"
      onMouseEnter={() => setShowGlow(true)}
      onMouseLeave={() => {
        setShowGlow(false);
        cursorX.set(-200);
        cursorY.set(-200);
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        cursorX.set(e.clientX - rect.left);
        cursorY.set(e.clientY - rect.top);
      }}
    >
      {/* Custom cursor glow - only inside Hero */}
      <motion.div
        aria-hidden="true"
        className="absolute pointer-events-none z-[1] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/25 blur-3xl"
        style={{
          left: glowX,
          top: glowY,
          opacity: showGlow ? 0.9 : 0,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-700" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-6 z-10 w-full"
      >
        
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tighter leading-none">
          Prakhar Gupta
        </h1>

        <div className="max-w-3xl mx-auto w-full mt-10">
          <div className="rounded-2xl border border-indigo-500/20 bg-[#0b1220]/70 backdrop-blur-sm overflow-hidden text-left shadow-[0_0_30px_rgba(99,102,241,0.12)]">
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-mono tracking-wide text-slate-500">
                prakhargupta3510@gmail.com
              </span>
            </div>

            <div className="px-4 py-4 md:px-5 md:py-5 space-y-4 font-mono text-sm md:text-base">
              {terminalRows.map((row, idx) => (
                <motion.div
                  key={row.command}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 * idx, duration: 0.35 }}
                >
                  <div className="text-indigo-300">
                    <span className="text-indigo-400">$</span> {row.command}
                  </div>
                  <div className="text-slate-300 mt-1">
                    {row.output}
                    {idx === terminalRows.length - 1 && (
                      <span className="ml-1 inline-block text-indigo-400">
                        <Typewriter
                          words={['|']}
                          loop={true}
                          cursor={false}
                          typeSpeed={150}
                          deleteSpeed={150}
                          delaySpeed={500}
                        />
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>


        {/* Action Buttons */}
        <div className="flex flex-wrap gap-5 justify-center mt-12">
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-full font-bold transition-all hover:bg-indigo-700 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(99,102,241,0.3)]"
          >
            <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-4 border border-slate-700 text-white rounded-full font-bold hover:bg-slate-800/50 hover:border-slate-500 transition-all active:scale-95"
          >
            <Send size={20} />
            Contact Me
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-10 justify-center mt-16 text-slate-500">
          <a href="https://github.com/prakhar7080" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1.5 transition-all duration-300">
            <SiGithub size={32} />
          </a>
          <a href="https://www.linkedin.com/in/prakhargupta510/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0077b5] hover:-translate-y-1.5 transition-all duration-300">
            <FaLinkedinIn size={32} />
          </a>
          <a href="https://leetcode.com/u/prakhar7080/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffa116] hover:-translate-y-1.5 transition-all duration-300">
            <SiLeetcode size={32} />
          </a>
        </div>

        {/* Education Timeline */}
        <div className="mt-16 w-full flex flex-col items-center">
          <div className="w-full max-w-2xl">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-indigo-400 font-mono tracking-[0.35em] text-lg uppercase">
                Education
              </span>
              {/* <div className="h-px w-32 md:w-48 bg-gradient-to-r from-indigo-500/40 via-purple-500/20 to-transparent" /> */}
            </div>

            <div className="space-y-6">
              {education.map((item) => (
                <div
                  key={`${item.period}-${item.title}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-5 text-center"
                >
                  <span
                    className={[
                      'mx-auto mb-3 block h-3.5 w-3.5 rounded-full ring-4',
                      item.active
                        ? 'bg-indigo-400 ring-indigo-400/20'
                        : 'bg-white/20 ring-white/10',
                    ].join(' ')}
                  />
                  <div className="text-xs tracking-widest uppercase text-slate-500">
                    {item.period}
                  </div>
                  <div className="mt-1 text-white font-bold leading-snug">
                    {item.title}
                  </div>
                  <div className="mt-1 text-sm text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Indicator (moved below education) */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-10 text-slate-600 flex justify-center"
            >
              <div className="w-[1px] h-12 bg-gradient-to-b from-indigo-500 to-transparent" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;