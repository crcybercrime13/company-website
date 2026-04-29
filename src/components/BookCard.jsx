import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookCard = ({ title, description, icon, coverImage, link = "#", isDark = false }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative w-full h-[400px] perspective-[1500px] group cursor-pointer"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      {/* Back Cover / Inside Content */}
      <div className={`absolute inset-0 w-full h-full rounded-2xl shadow-2xl p-6 flex flex-col justify-between
        ${isDark ? 'bg-slate-900 border border-slate-700 shadow-blue-900/20' : 'bg-white/90 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]'}`}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[40px]"></div>
        
        <div className="relative z-10 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center
              ${isDark ? 'bg-slate-800 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              {icon}
            </div>
            <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full bg-blue-100 text-blue-600">
              Featured
            </span>
          </div>
          
          <h3 className={`text-xl font-black mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h3>
          
          <p className={`text-sm leading-relaxed mb-6 flex-1
            ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {description}
          </p>

          <Link to={link}>
            <button className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all
              ${isDark ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-slate-900 hover:bg-blue-600 text-white shadow-md hover:shadow-lg'}`}>
              Explore <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>

      {/* Front Cover (Animates like a book) */}
      <motion.div 
        initial={false}
        animate={{ rotateY: isOpen ? -105 : 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        style={{ transformOrigin: 'left center' }}
        className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-2xl z-20 backface-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
        <img 
          src={coverImage} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
              {icon}
            </div>
          </div>
          <h3 className="text-2xl font-black text-white drop-shadow-md leading-tight">
            {title}
          </h3>
          <div className="w-10 h-1 bg-blue-500 mt-4 rounded-full"></div>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-30 pointer-events-none"></div>
      </motion.div>
    </div>
  );
};

export default BookCard;
