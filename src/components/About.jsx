import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, GraduationCap, Code, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Main Bio Card */}
        <div className="md:col-span-2 p-8 rounded-3xl bg-slate-900/40 border border-white/5 backdrop-blur-sm">
          <GraduationCap className="text-indigo-500 mb-4" size={32} />
          <h3 className="text-2xl font-bold text-white mb-4">Background</h3>
          <p className="text-slate-400 leading-relaxed">
            I am a B.Tech CSE student specializing in the MERN stack. I bridge the gap 
            between clean UI design and robust backend logic. My approach focuses on 
            efficiency, scalability, and solving real-world problems.
          </p>
        </div>

        {/* LeetCode Stat - THE HIGHLIGHT */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 flex flex-col items-center justify-center text-center">
          <Trophy className="text-yellow-500 mb-3" size={40} />
          <span className="text-5xl font-black text-white">400+</span>
          <p className="text-indigo-300 font-bold uppercase tracking-wider text-xs mt-2">Problems Solved</p>
          <div className="mt-4 px-4 py-1 bg-white/10 rounded-full text-white text-sm border border-white/20">
            Rating: 1605
          </div>
        </div>

        {/* DSA Enthusiast Card */}
        <div className="p-8 rounded-3xl bg-slate-900/40 border border-white/5 flex flex-col justify-between">
          <Code className="text-emerald-500" size={32} />
          <div>
            <h3 className="text-xl font-bold text-white mt-4">DSA Enthusiast</h3>
            <p className="text-sm text-slate-500 mt-2">Active on LeetCode.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;