import React from 'react';
import { Award, ExternalLink, ShieldCheck, Globe } from 'lucide-react';

const CertificationCard = ({ title, issuer, date, link }) => (
  <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all group flex justify-between items-center">
    <div className="flex items-center gap-4">
      <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
        <Award size={24} />
      </div>
      <div>
        <h3 className="text-white font-bold text-sm md:text-base">{title}</h3>
        <p className="text-slate-500 text-xs md:text-sm">{issuer} • {date}</p>
      </div>
    </div>
    <a href={link} target="_blank" className="p-2 text-slate-400 hover:text-white transition-colors">
      <ExternalLink size={18} />
    </a>
  </div>
);

const Certifications = () => {
  const certs = [
    { title: "Full Stack Web Development", issuer: "Apna College", date: "2025", link: "https://raw.githubusercontent.com/prakhar7080/Certificates/refs/heads/main/certificate-delta-batch-web-development-656c99c46d04c6b398053bca%20(1)_page-0001.jpg" },
    { title: "Data Structures and Algorithms in C++", issuer: "Code Help", date: "2026", link: "https://raw.githubusercontent.com/prakhar7080/Certificates/refs/heads/main/1774159158537-certificate.png" },
  ];

  return (
    <section id="certifications" className="py-24 max-w-7xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
        <span className="text-indigo-500 font-mono text-xl">04.</span> Certifications
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certs.map((cert, index) => (
          <CertificationCard key={index} {...cert} />
        ))}
      </div>
    </section>
  );
};

export default Certifications;