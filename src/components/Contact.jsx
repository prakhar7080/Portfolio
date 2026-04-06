import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const receiverEmail = 'prakhargupta3510@gmail.com';
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    // Opens Gmail compose with prefilled fields.
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${receiverEmail}&su=${subject}&body=${body}`;
    window.open(gmailComposeUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 max-w-7xl mx-auto px-6">
      <div className="bg-gradient-to-br from-indigo-900/20 to-slate-900/40 rounded-[2.5rem] border border-white/5 p-8 md:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Let's build <br/> something <span className="text-indigo-500">great.</span></h2>
            <p className="text-slate-400 text-lg mb-8">Drop a message or find me on socials!</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center"><Mail size={20}/></div>
                <span>prakhargupta3510@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <a href="https://github.com/prakhar7080" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:text-white transition-colors">
                  <SiGithub size={20} />
                </a>
                <a href="https://www.linkedin.com/in/prakhargupta510/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:text-[#0077b5] transition-colors">
                  <FaLinkedinIn size={20} />
                </a>
              </div>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all resize-none"
            />
            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2"
            >
              Send Message <Send size={18}/>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;