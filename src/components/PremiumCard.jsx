import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PremiumCard = ({ title, description, icon, image, link = "#", isDark = false, badge }) => {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className={`relative rounded-3xl overflow-hidden group transition-all duration-500
        ${isDark ? 'bg-slate-900 border-slate-700 hover:shadow-blue-900/40' : 'bg-white/80 backdrop-blur-xl border-white/60 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]'}
        border shadow-lg flex flex-col h-full`}
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] group-hover:bg-blue-500/20 transition-colors duration-500 z-0"></div>

      {/* Image Header */}
      <div className="relative h-48 w-full overflow-hidden shrink-0 z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-10"></div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-4 right-4 z-20 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/30 shadow-sm">
            {badge}
          </div>
        )}
        {/* Floating Icon */}
        <div className="absolute -bottom-6 left-6 z-20 w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/40 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
          {icon}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 pt-10 flex flex-col flex-1 relative z-10">
        <h3 className={`text-2xl font-black mb-3 transition-colors ${isDark ? 'text-white group-hover:text-blue-400' : 'text-slate-900 group-hover:text-blue-600'}`}>
          {title}
        </h3>
        <p className={`text-sm leading-relaxed mb-6 flex-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          {description}
        </p>

        <Link to={link}>
          <div className={`inline-flex items-center gap-2 text-sm font-bold transition-all group-hover:gap-3
            ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            Learn More <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </div>

      {/* Subtle Shine Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-30"></div>
    </motion.div>
  );
};

export default PremiumCard;
