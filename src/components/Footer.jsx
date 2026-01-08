import React from 'react';
import { Instagram, Linkedin, Facebook, Twitter, Youtube, MapPin, Mail, Phone } from 'lucide-react';
import AimQuestposter from "../assets/poster_aimquest.jpg";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-24 pb-12 overflow-hidden border-t border-white/10">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-[var(--primary)]/10 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-5 flex flex-col gap-8">
            <h2 className="text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
              AIMQUEST<span className="text-[var(--primary)]">.</span>
            </h2>
            <p className="text-gray-400 max-w-md leading-relaxed text-lg">
              The ultimate celebration of talent, innovation, and culture. 
              Join us in shaping the future at Assam Institute of Management.
            </p>
            
            <div className="flex gap-4">
               {[
                 { icon: Instagram, href: "#" },
                 { icon: Linkedin, href: "#" },
                 { icon: Facebook, href: "#" },
                 { icon: Youtube, href: "#" }
               ].map((social, index) => (
                 <a 
                   key={index}
                   href={social.href}
                   className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 hover:scale-110"
                 >
                   <social.icon size={20} />
                 </a>
               ))}
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-7 flex flex-col gap-6">
            <h3 className="text-lg font-bold uppercase tracking-widest text-[var(--secondary)]">Explore</h3>
            <ul className="space-y-4">
              {['About', 'Events', 'Sponsors', 'Team', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="text-gray-400 hover:text-white hover:translate-x-2 transition-all block w-fit">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-6">
             <h3 className="text-lg font-bold uppercase tracking-widest text-[var(--secondary)]">Contact</h3>
             <ul className="space-y-6 text-gray-400">
                <li className="flex gap-4 items-start">
                   <MapPin className="shrink-0 mt-1 text-[var(--primary)]" />
                   <span>Assam Institute of Management,<br/>Guwahati, Assam</span>
                </li>
                <li className="flex gap-4 items-center">
                   <Mail className="shrink-0 text-[var(--primary)]" />
                   <a href="mailto:info@aimquest.in" className="hover:text-white transition-colors">info@aimquest.in</a>
                </li>
                <li className="flex gap-4 items-center">
                   <Phone className="shrink-0 text-[var(--primary)]" />
                   <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
                </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
           <p>&copy; 2026 AimQuest. All rights reserved.</p>
           <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;