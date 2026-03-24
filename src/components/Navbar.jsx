const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#030712]/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-white">
          PG<span className="text-indigo-500">.</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-bold uppercase tracking-widest text-slate-400">
          {['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Resume', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-indigo-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;