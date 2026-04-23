/**
 * Footer Component
 * Contains branding, quick links, core services, and contact information.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Share2, Send, Linkedin, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-nav text-white pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand & Social Links */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src="https://res.cloudinary.com/dstfxfxje/image/upload/v1766490115/office_logo-Photoroom_tzjoei.png" 
                alt="CRCCF Logo" 
                className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <span className="font-bold text-2xl tracking-tight text-white">CRCCF</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              CR Cyber Crime Foundation (CRCCF) is a premier non-profit organization dedicated to digital safety, forensic investigation, and legal advocacy for cybercrime victims.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors"><Share2 className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors"><Send className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors"><Camera className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Column 2: Core Services Links */}
          <div>
            <h4 className= "font-bold text-lg mb-6 border-b border-white/10 pb-2 text-white">
  Core Services</h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li><Link to="/services/cyber-security" className="hover:text-primary-light transition-colors">Cyber Security Audits</Link></li>
              <li><Link to="/services/investigation" className="hover:text-primary-light transition-colors">Digital Forensics</Link></li>
              <li><Link to="/services/legal" className="hover:text-primary-light transition-colors">Legal Support & FIR</Link></li>
              <li><Link to="/services/it" className="hover:text-primary-light transition-colors">Enterprise IT Solutions</Link></li>
              <li><Link to="/skill-development" className="hover:text-primary-light transition-colors">Training & Internships</Link></li>
            </ul>
          </div>

          {/* Quick Access */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 text-white">Quick Access</h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li><Link to="/" className="hover:text-primary-light transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary-light transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary-light transition-colors">Our Services</Link></li>
              <li><Link to="/skill-development" className="hover:text-primary-light transition-colors">Skill Development</Link></li>
              <li><Link to="/resources" className="hover:text-primary-light transition-colors">Resources</Link></li>
              <li><Link to="/recruitment/jobs" className="hover:text-primary-light transition-colors">Recruitment</Link></li>
               <li><Link to="/gallery" className="hover:text-primary-light transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-primary-light transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2 text-white">Contact Details</h4>
            <ul className="space-y-4 text-white/90 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-primary-light shrink-0" />
                <span>Head Office: 433, DLF Cyber City, Near Infocity, Chandaka Industrial Estate, Patia, Bhubaneswar – 751024, Odisha, India.</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-primary-light shrink-0" />
                <span>Helpline: +91 12345 67890</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-primary-light shrink-0" />
                <span>Email: contact@crcybercrime.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-xs">
          <p>© {new Date().getFullYear()} CR Cyber Crime Foundation. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/about/legal" className="hover:text-white transition-colors">Disclaimer</Link>
            <Link to="/about/legal" className="hover:text-white transition-colors">Copyright Registration</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
