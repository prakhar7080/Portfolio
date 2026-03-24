import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion } from 'framer-motion';
import { Link2, Globe, Code2, Download, Send } from 'lucide-react';

const RESUME_LINK = 'https://drive.google.com/file/d/1WQQG9fGuGE0unEsnAToxjCUnX6YNbPZB/view?usp=sharing';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 relative overflow-hidden bg-[#030712]">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full animate-pulse delay-700" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-6 z-10"
      >
        
        <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter">
          Prakhar Gupta
        </h1>

        <div className="text-xl md:text-3xl font-medium text-slate-400 min-h-[40px]">
          I am a{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 font-bold">
            <Typewriter
              words={['MERN Stack Developer', 'DSA Enthusiast', 'B.Tech CSE Student']}
              loop={true}
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={2000}
            />
          </span>
        </div>

        <p className="max-w-xl mx-auto text-slate-500 text-lg md:text-xl leading-relaxed">
          Crafting performant web experiences and solving complex algorithmic challenges with precision.
        </p>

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
            <Link2 size={32} />
          </a>
          <a href="https://www.linkedin.com/in/prakhargupta510/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0077b5] hover:-translate-y-1.5 transition-all duration-300">
            <Globe size={32} />
          </a>
          <a href="https://leetcode.com/u/prakhar7080/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ffa116] hover:-translate-y-1.5 transition-all duration-300">
            <Code2 size={32} />
          </a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 text-slate-600"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-indigo-500 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

export default Hero;