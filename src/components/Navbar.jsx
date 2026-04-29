/**
 * Navbar Component
 * Features: Sticky header, Scrolling Marquee, Utility Icons, Mega-menu Dropdowns, and Responsive Mobile Menu.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Shield, Phone, AlertTriangle, Bell, Calendar, HelpCircle, Search, Globe, Clock, Upload, Image as ImageIcon } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu toggle state
  const [scrolled, setScrolled] = useState(false); // Tracks scroll position for sticky effects
  const [activeDropdown, setActiveDropdown] = useState(null); // Tracks which mega-menu is active
  const [showTime, setShowTime] = useState(false);
  const [hoverTime, setHoverTime] = useState(false);

  const handleTimeClick = () => {
    setShowTime(true);
    setTimeout(() => setShowTime(false), 3000);
  };

  // Handle scroll event to trigger background change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation Links configuration
  const navLinks = [
    { title: 'Home', path: '/' },
    { 
      title: 'About Us', 
      items: [
        { label: 'Identity', path: '/about/identity' },
        { label: 'Mission & Vision', path: '/about/mission' },
        { label: 'Legal & Compliance', path: '/about/legal' },
        { label: 'History', path: '/about/history' }
      ]
    },
    { 
      title: 'Our Services', 
      items: [
        { label: 'Software & IT', path: '/services/it' },
        { label: 'Cyber Security', path: '/services/cyber-security' },
        { label: 'Cyber Investigation', path: '/services/investigation' },
        { label: 'Legal Services', path: '/services/legal' }
      ]
    },
    { title: 'Skill Development', path: '/skill-development' },
    { title: 'Resources', path: '/resources' },
    { 
      title: 'Recruitment', 
      items: [
        { label: 'Job Vacancy', path: '/recruitment/jobs' },
        { label: 'Online Application', path: '/recruitment/apply' },
        { label: 'Application Status', path: '/recruitment/status' }
      ]
    },
    { title: 'Contact', path: '/contact' }
  ];

  return (
    <div className="fixed w-full z-50">
      {/* Top Bar with Marquee */}
      <div className="bg-[#2E1F47] text-white py-2 text-[10px] md:text-xs border-b border-white/5">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4 md:gap-8">
          <div className="flex-grow relative overflow-hidden h-5">
            <motion.div 
              className="flex whitespace-nowrap font-medium"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            >
              
              <span className="pr-12">🚨 Welcome to CR Cyber Crime Foundation
— one of the best organizations in India. With 24/7 dedication, CR Cyber Crime strives to secure justice for cyber fraud victims, protect digital rights, and provide legal and technical assistance.</span>
            </motion.div>
          </div>

          <div className="flex items-center gap-4 shrink-0 z-20">
            <Link to="#" className="hover:text-[#3B82F6] transition-all flex items-center gap-1.5 font-semibold group">
              <Search className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            </Link>

            {/* Time & Date Button */}
            <div 
              onClick={handleTimeClick}
              onMouseEnter={() => setHoverTime(true)}
              onMouseLeave={() => setHoverTime(false)}
              className="hover:text-[#3B82F6] transition-all flex items-center gap-1.5 font-semibold group border-l border-white/10 pl-4 relative cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <AnimatePresence>
                {(showTime || hoverTime) && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white text-gray-900 text-xs py-1.5 px-3 rounded-lg shadow-xl whitespace-nowrap z-50 font-bold border border-gray-100">
                    {new Date().toLocaleString()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Image Icon with Dropdown */}
            <div className="relative group hover:text-[#3B82F6] transition-all flex items-center gap-1.5 font-semibold border-l border-white/10 pl-4 cursor-pointer">
              <ImageIcon className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              {/* Dropdown */}
              <div className="absolute top-full right-0 mt-3 w-32 bg-white text-gray-800 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden border border-gray-100 transform origin-top-right group-hover:scale-100 scale-95">
                <Link to="/gallery" className="block px-4 py-2.5 text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-50">Gallery</Link>
                <Link to="/media" className="block px-4 py-2.5 text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-50">Media</Link>
                <Link to="/uploads" className="block px-4 py-2.5 text-xs font-bold hover:bg-blue-50 hover:text-blue-600 transition-colors">Uploads</Link>
              </div>
            </div>

            {/* Reach Us Button */}
            <Link to="/contact" className="hover:text-white bg-blue-600 hover:bg-blue-500 px-4 py-1.5 rounded-full transition-all flex items-center gap-1.5 font-bold group ml-2 shadow-[0_0_10px_rgba(37,99,235,0.4)] hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]">
              <Phone className="w-3 h-3 group-hover:scale-110 transition-transform" /> Reach Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`transition-all duration-300 ${scrolled ? 'bg-primary-nav shadow-2xl py-1.5' : 'bg-primary-nav py-3'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        
<Link to="/" className="flex items-center gap-3 group">
  <img 
    src="https://res.cloudinary.com/dstfxfxje/image/upload/v1766490115/office_logo-Photoroom_tzjoei.png" 
    alt="CRCCF Logo" 
    className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
  />

  <div className="flex flex-col">
    <span className="font-bold text-xl leading-none text-white">CRCCF</span>
    <span className="text-[10px] font-semibold text-primary-light uppercase tracking-widest">
      Cyber Crime Foundation
    </span>
  </div>
</Link>



        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4">
          {navLinks.map((link) => (
            <div 
              key={link.title}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.title)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.items ? (
                <button className="flex items-center gap-1 nav-link py-2 text-sm text-white/90 hover:text-white">
                  {link.title} <ChevronDown className="w-4 h-4" />
                </button>
              ) : (
                <Link to={link.path} className="nav-link py-2 text-sm text-white/90 hover:text-white">{link.title}</Link>
              )}

              {link.items && (
                <AnimatePresence>
                  {activeDropdown === link.title && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-xl border border-gray-100 overflow-hidden py-2"
                    >
                      {link.items.map((item) => (
                        <Link 
                          key={item.label} 
                          to={item.path}
                          className="block px-4 py-2 text-sm text-text-body hover:bg-surface-section hover:text-primary transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
          
          <div className="flex items-center gap-2 ml-2">
            <button className="p-2 text-white/80 hover:text-white transition-colors relative">
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-primary-nav"></span>
              <Bell className="w-6 h-6" />
            </button>
            <Link to="/report-crime">
              <Button className="bg-primary-gradient hover:shadow-lg transition-all text-sm py-2">
                Report Cyber Crime
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-primary-nav border-t border-white/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.title}>
                  {link.items ? (
                    <div className="space-y-2">
                      <div className="font-bold text-primary-light text-xs uppercase tracking-widest">{link.title}</div>
                      <div className="grid grid-cols-1 gap-2 pl-4">
                        {link.items.map((item) => (
                          <Link 
                            key={item.label} 
                            to={item.path}
                            className="text-white/80 hover:text-white text-sm"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link 
                      to={link.path} 
                      className="block font-bold text-white text-sm uppercase tracking-wider hover:text-primary-light"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.title}
                    </Link>
                  )}
                </div>
              ))}
              <Link to="/report-crime" onClick={() => setIsOpen(false)} className="block">
                <Button className="w-full bg-primary-gradient">
                  Report Cyber Crime
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </nav>
    </div>
  );
};

export default Navbar;
