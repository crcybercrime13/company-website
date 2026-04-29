/**
 * Footer Component
 * Contains branding, quick links, core services, and contact information.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Share2, Send, Linkedin, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0B1120] text-white pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0B1120] to-[#0B1120]"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Social Links */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="https://res.cloudinary.com/dstfxfxje/image/upload/v1766490115/office_logo-Photoroom_tzjoei.png" 
                alt="CRCCF Logo" 
                className="h-14 w-auto object-contain transition-transform group-hover:scale-105 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
              />
              <span className="font-black text-3xl tracking-tight text-white drop-shadow-md">CRCCF</span>
            </Link>
            <p className="text-blue-100/60 text-sm leading-relaxed font-medium">
              CR Cyber Crime Foundation (CRCCF) is a premier non-profit organization dedicated to digital safety, forensic investigation, and legal advocacy for cybercrime victims.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-blue-600 hover:border-blue-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 text-blue-100"><Share2 className="w-5 h-5" /></a>
              <a href="#" className="p-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-blue-600 hover:border-blue-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 text-blue-100"><Send className="w-5 h-5" /></a>
              <a href="#" className="p-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-blue-600 hover:border-blue-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 text-blue-100"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-blue-600 hover:border-blue-500 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-300 text-blue-100"><Camera className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Column 2: Core Services Links */}
          <div>
            <h4 className="font-extrabold text-lg mb-6 border-b border-white/10 pb-4 text-white inline-block">Core Services</h4>
            <ul className="space-y-3 text-blue-100/70 text-sm font-medium">
              <li><Link to="/services/cyber-security" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Cyber Security Audits</Link></li>
              <li><Link to="/services/investigation" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Digital Forensics</Link></li>
              <li><Link to="/services/legal" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Legal Support & FIR</Link></li>
              <li><Link to="/services/it" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Enterprise IT Solutions</Link></li>
              <li><Link to="/skill-development" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Training & Internships</Link></li>
            </ul>
          </div>

          {/* Quick Access */}
          <div>
            <h4 className="font-extrabold text-lg mb-6 border-b border-white/10 pb-4 text-white inline-block">Quick Access</h4>
            <ul className="space-y-3 text-blue-100/70 text-sm font-medium">
              <li><Link to="/" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Our Services</Link></li>
              <li><Link to="/skill-development" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Skill Development</Link></li>
              <li><Link to="/resources" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Resources</Link></li>
              <li><Link to="/recruitment/jobs" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Recruitment</Link></li>
              <li><Link to="/gallery" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 hover:translate-x-2 inline-block transition-all duration-300">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-extrabold text-lg mb-6 border-b border-white/10 pb-4 text-white inline-block">Contact Details</h4>
            <ul className="space-y-5 text-blue-100/70 text-sm font-medium">
              <li className="flex gap-4 items-start group">
                <div className="p-2.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <span className="leading-relaxed">Head Office: 433, DLF Cyber City, Near Infocity, Chandaka Industrial Estate, Patia, Bhubaneswar – 751024, Odisha, India.</span>
              </li>
              <li className="flex gap-4 items-center group">
                <div className="p-2.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <span>Helpline: +91 12345 67890</span>
              </li>
              <li className="flex gap-4 items-center group">
                <div className="p-2.5 bg-blue-500/10 rounded-lg group-hover:bg-blue-600 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <span>Email: contact@crcybercrime.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-blue-100/40 text-xs font-semibold">
          <p>© {new Date().getFullYear()} CR Cyber Crime Foundation. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/about/legal" className="hover:text-blue-400 transition-colors">Disclaimer</Link>
            <Link to="/about/legal" className="hover:text-blue-400 transition-colors">Copyright Registration</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
