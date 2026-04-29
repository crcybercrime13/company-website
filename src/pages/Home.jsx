/**
 * Home Page Component
 * Features a minimalist, card-free layout with live alerts, interactive pathing, and high-impact typography.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Shield, Lock, Eye, Zap, ArrowRight, CheckCircle, Bell,
  ChevronLeft, ChevronRight, AlertTriangle, HelpCircle,
  Heart, FileText, Smartphone, CreditCard, UserX, Quote, Code, BookOpen, Globe, Search, Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import BookCard from '../components/BookCard';
import PremiumCard from '../components/PremiumCard';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();

  const yHeroBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const slides = [
    {
      title: "Protecting India’s Digital Infrastructure",
      subtitle: "Safeguarding government bodies, enterprises, and citizens from advanced cyber threats with state-of-the-art security solutions.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000"
    },
    {
      title: "Legal & Victim Support Services",
      subtitle: "Providing comprehensive legal assistance for FIR filing, identity recovery, and digital fraud litigation support.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000"
    },
    {
      title: "Elite Cybersecurity Training & Internship",
      subtitle: "Empowering the next generation of cyber warriors through hands-on training and real-world industrial projects.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2000"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="bg-slate-50 pt-24 md:pt-32 relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:bg-blue-700 hover:scale-110 transition-all duration-300">
            <ArrowRight className="w-6 h-6 -rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>
      {/* Hero Carousel */}
      <section className="relative h-[85vh] overflow-hidden">
        <motion.div style={{ y: yHeroBg }} className="absolute inset-0 z-0">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e1b4b]/90 to-[#1e1b4b]/40 z-10"></div>
              <img 
                src={slides[currentSlide].image} 
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Floating Badges */}
        <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 right-[10%] z-30 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl hidden lg:flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/50"><Shield className="w-6 h-6"/></div>
          <div><div className="text-white font-bold">100% Secure</div><div className="text-white/60 text-sm">Enterprise Grade</div></div>
        </motion.div>

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="max-w-4xl"
            >
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-xs uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span> Premier Cybersecurity Institution
              </motion.div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-[1.1]">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-medium max-w-2xl">
                {slides[currentSlide].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/report-crime">
                  <Button className="w-full sm:w-auto px-8 py-4 text-lg bg-blue-600 hover:bg-blue-700 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] border-0 transition-all hover:-translate-y-1">Report Cyber Crime</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="w-full sm:w-auto px-8 py-4 text-lg bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-black transition-all hover:-translate-y-1">Contact Help Desk</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Navigation Arrows & Dots */}
        <div className="absolute bottom-10 left-0 right-0 z-30 container mx-auto px-4 flex items-center justify-between">
          <div className="flex gap-3">
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => setCurrentSlide(idx)} className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-10 bg-blue-500' : 'w-2 bg-white/50 hover:bg-white'}`} />
            ))}
          </div>
          <div className="flex gap-4 hidden sm:flex">
            <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"><ChevronLeft className="w-6 h-6"/></button>
            <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"><ChevronRight className="w-6 h-6"/></button>
          </div>
        </div>
      </section>

      {/* 1. Who We Are Section */}

      <section className="py-28 bg-gradient-to-b from-gray-50 via-white to-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">

          <div className="text-center mb-20">

            {/* Badge */}
            <span className="inline-block px-5 py-1.5 mb-5 text-sm font-semibold text-indigo-600 bg-indigo-100 rounded-full shadow-sm">
              About Us
            </span>

            {/* Heading */}
            <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
              Who We Are
            </h2>

            {/* Description */}
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Committed to revolutionizing digital security and empowering a safer internet ecosystem.
            </p>

            {/* Decorative Line */}
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 mx-auto mt-8 rounded-full"></div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <BookCard
              title="About the Organization 🏢"
              description="CR Cyber Crime Foundation (Cyber Revolution) is a non-profit organization dedicated to advancing cybercrime awareness 🛡️, supporting digital investigations 🔍, and transforming how individuals and organizations engage with the digital world 🌐."
              icon={<Shield className="w-6 h-6" />}
              coverImage="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=800"
              link="/about"
            />
            <BookCard
              title="Who We Serve 👥"
              description="We serve students 🎓, the public 👨👩👧👦, organizations 🏢, and victims ⚖️ by providing research-driven insights 📊, guidance 🧭, and practical resources 🧩 to combat evolving cyber threats effectively ⚠️."
              icon={<Globe className="w-6 h-6" />}
              coverImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
              link="/services"
            />
            <BookCard
              title="Our Core Focus 🎯"
              description="Our focus extends to cybersecurity awareness 🛡️, advanced IT and software development 💻, and industry-oriented training and internship programs 🎓."
              icon={<Zap className="w-6 h-6" />}
              coverImage="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=800"
              link="/services/cyber-security"
            />
            <BookCard
              title="Our Vision 🚀"
              description="By integrating technology ⚙️, research 📚, and cyber intelligence 🧠, we equip the next generation with essential skills while striving to build a secure 🔐, innovative 💡, and future-ready digital ecosystem 🌍 for all."
              icon={<Eye className="w-6 h-6" />}
              coverImage="https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=800"
              link="/about/mission"
            />
          </div>
        </div>
      </section>

      {/* 2. Introduction, Purpose, Mission */}

      
<section className="py-32 bg-gradient-to-b from-gray-100 via-blue-100 to-indigo-100 relative overflow-hidden">

  {/* Background Image */}
  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-cover bg-center"></div>

  {/* Glow blobs */}
  <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-[140px] pointer-events-none"></div>
  <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-indigo-400/30 rounded-full blur-[140px] pointer-events-none"></div>

  <div className="container mx-auto px-4 max-w-5xl relative z-10">

    <div className="space-y-24">

      {[{
        icon: <Shield className="w-12 h-12 text-blue-600" />,
        bg: "bg-blue-100",
        title: "Introduction 🧭",
        tag: "Overview",
        color: "text-blue-600",
        desc: "CR Cyber Crime Foundation (Cyber Revolution) is a forward-looking non-profit initiative committed to addressing the challenges of the digital era 🌐 through awareness 🛡️, innovation 💡, and technology ⚙️."
      },
      {
        icon: <Heart className="w-12 h-12 text-purple-600" />,
        bg: "bg-purple-100",
        title: "Purpose 🎯",
        tag: "Our Drive",
        color: "text-purple-600",
        reverse: true,
        desc: "Our purpose is to strengthen digital safety 🔐 and awareness 🛡️ by bridging the gap between knowledge 📚 and real-world cyber challenges ⚠️."
      },
      {
        icon: <CheckCircle className="w-12 h-12 text-teal-600" />,
        bg: "bg-teal-100",
        title: "Mission 🛡️",
        tag: "Our Goal",
        color: "text-teal-600",
        desc: "Our mission is to lead the Cyber Revolution 🚀 by integrating cybersecurity awareness 🔐, advanced technology ⚙️, and research-driven solutions 📊."
      }].map((item, i) => (

        <motion.div
          key={i}
          initial={{ opacity: 0, x: item.reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.03, y: -10 }}   // ✅ POP-UP EFFECT
          viewport={{ once: true }}
          transition={{ delay: i * 0.2, type: "spring", stiffness: 200 }}
          className={`flex flex-col ${item.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 group`}
        >

          {/* Icon with glow */}
          <div className={`w-24 h-24 ${item.bg} rounded-full flex items-center justify-center shadow-lg shrink-0 relative transition group-hover:scale-110`}>
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-white blur-xl opacity-40 group-hover:opacity-70 transition"></div>

            <div className="relative z-10">
              {item.icon}
            </div>
          </div>

          {/* Text Card */}
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50 
          transition-all duration-300 
          hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]">

            <h3 className={`text-sm font-semibold ${item.color} uppercase tracking-widest mb-2`}>
              {item.tag}
            </h3>

            <h2 className="text-3xl font-bold text-gray-900 mb-4 transition group-hover:text-blue-700">
              {item.title}
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              {item.desc}
            </p>

          </div>

        </motion.div>

      ))}

    </div>

  </div>
</section>







      {/* 3. What We Do */}
      <section className="py-24 bg-white text-gray-900 relative overflow-hidden border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-16">

            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              What We Do ⚙️
            </h2>

            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We work across multiple domains including cybersecurity awareness 🛡️, digital investigation support 🔍, software and IT development 💻, and professional training 🎓. Through structured programs, workshops 📢, and initiatives, we provide practical exposure, technical guidance, and real-world learning opportunities 🌐.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Cybersecurity Awareness", icon: <Bell className="w-6 h-6" />, desc: "Mass education campaigns to alert the public about new threats.", img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=800", badge: "New" },
              { title: "Digital Investigation", icon: <Search className="w-6 h-6" />, desc: "Expert forensic analysis and advanced fraud tracking.", img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800", badge: "Featured" },
              { title: "IT Development", icon: <Code className="w-6 h-6" />, desc: "Building highly secure and resilient software systems.", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800", badge: "Popular" },
              { title: "Training Programs", icon: <BookOpen className="w-6 h-6" />, desc: "Industry-certified courses for modern tech professionals.", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800", badge: "Trending" }
            ].map((item, idx) => (
              <PremiumCard
                key={idx}
                title={item.title}
                description={item.desc}
                icon={item.icon}
                image={item.img}
                badge={item.badge}
                isDark={false}
                link="/services"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services (Bento Grid) */}
      



<section className="py-24 bg-gradient-to-b from-gray-900 via-gray-950 to-black relative overflow-hidden">

  {/* Background */}
  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000')] opacity-20 bg-cover bg-center"></div>

  {/* Glow blobs */}
  <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px]"></div>
  <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px]"></div>

  <div className="container mx-auto px-4 max-w-7xl relative z-10">

    {/* Heading */}
    <div className="mb-16 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-extrabold mb-6 
        bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text"
      >
        Services 🧩
      </motion.h2>

      <p className="text-lg text-gray-300 max-w-3xl mx-auto">
        Powerful cybersecurity, investigation, and development solutions crafted for real-world impact.
      </p>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[260px]">

      {[{
        title: "Cybersecurity Awareness Programs 🛡️",
        icon: <AlertTriangle className="w-8 h-8" />,
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
        desc: "Workshops and campaigns to alert public about threats.",
        span: "md:col-span-2 md:row-span-2"
      },
      {
        title: "Digital Investigation 🔍",
        icon: <Search className="w-6 h-6" />,
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
        desc: "Tracking and legal guidance for cyber incidents."
      },
      {
        title: "IT & Software 💻",
        icon: <Code className="w-6 h-6" />,
        img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
        desc: "Secure and scalable system development."
      }].map((item, i) => (

        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, y: -12 }}
          transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
          className={`${item.span || ""} group relative overflow-hidden rounded-3xl 
          bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg 
          hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all duration-500`}
        >

          {/* Image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-110 transition duration-700"
            style={{ backgroundImage: `url(${item.img}?auto=format&fit=crop&w=1000&q=80)` }}
          ></div>

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

          {/* Neon border */}
          <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 
          border border-blue-400/40 transition duration-500"></div>

          {/* Content */}
          <div className="relative h-full p-6 flex flex-col justify-end z-10">

            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 
            bg-white/10 text-blue-400 shadow-md group-hover:scale-110 transition">
              {item.icon}
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 
            group-hover:text-blue-400 transition">
              {item.title}
            </h3>

            <p className="text-gray-300 text-sm">
              {item.desc}
            </p>

          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 
          opacity-0 group-hover:opacity-100 transition duration-500"></div>

        </motion.div>
      ))}

      {/* Wide Card */}
      <motion.div
        whileHover={{ scale: 1.03, y: -8 }}
        className="md:col-span-3 group relative overflow-hidden rounded-3xl 
        bg-white/5 backdrop-blur-xl shadow-lg border border-white/10 p-8 flex items-center gap-6"
      >

        <BookOpen className="w-12 h-12 text-blue-400 group-hover:scale-110 transition" />

        <div>
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
            Training & Internship 🎓
          </h3>
          <p className="text-gray-300">
            Hands-on experience with real-world projects and industry exposure.
          </p>
        </div>

        <button className="ml-auto px-6 py-3 bg-blue-600 text-white rounded-full 
        hover:bg-blue-700 transition group-hover:scale-105">
          Explore →
        </button>

      </motion.div>

    </div>
  </div>
</section>








      {/* UNIQUE FEATURE: Live Threat Intelligence */}

      {/* UNIQUE FEATURE: Live Threat Intelligence */}

      


<section className="py-16 bg-gradient-to-b from-blue-50 via-white to-indigo-50 relative overflow-hidden">

  {/* Background */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_40%),radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.15),transparent_40%)]"></div>

  <div className="container mx-auto px-4 max-w-7xl relative z-10">

    {/* HEADER */}
    <div className="flex flex-col md:flex-row items-end justify-between mb-10 gap-4">

      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-70"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="text-red-500 font-bold tracking-widest uppercase text-xs">
            Live System Status
          </span>
        </div>

        <h2 className="text-2xl md:text-4xl font-extrabold 
        bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 text-transparent bg-clip-text">
          Global Threat Intelligence 🌍
        </h2>
      </div>

      {/* Stats */}
      <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg rounded-xl px-4 py-3 flex gap-6 hover:scale-105 transition">

        <div>
          <div className="text-gray-500 text-xs mb-1">Threats Blocked (24h)</div>
          <div className="text-lg font-mono font-bold text-green-600">
            24,591,034
          </div>
        </div>

        <div>
          <div className="text-gray-500 text-xs mb-1">Active Nodes</div>
          <div className="text-lg font-mono font-bold text-blue-600">
            1,402
          </div>
        </div>

      </div>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

      {/* RADAR */}
      <div className="lg:col-span-2 bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl p-5 relative overflow-hidden min-h-[320px] flex items-center justify-center shadow-inner group hover:shadow-2xl transition">

        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80')] 
        bg-cover bg-center opacity-60 group-hover:scale-110 transition duration-700"></div>

        <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-white/30 to-transparent"></div>

        <div className="relative w-52 h-52 rounded-full border border-blue-300 flex items-center justify-center">

          <div className="absolute inset-0 rounded-full border border-blue-400/40 animate-ping"></div>

          <div className="w-1 h-full bg-gradient-to-b from-transparent via-blue-500 to-transparent animate-spin"></div>

          <Shield className="w-10 h-10 text-blue-600 absolute z-10" />

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-col gap-5">

        {/* TOP THREAT COUNTRIES */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl p-5 shadow-lg hover:shadow-2xl transition group"
        >
          <h3 className="text-gray-900 font-bold text-base mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-600" /> Top Threat Origins
          </h3>

          <div className="space-y-2">
            {[
              { country: "Russia", flag: "🇷🇺", type: "DDoS" },
              { country: "China", flag: "🇨🇳", type: "Malware" },
              { country: "North Korea", flag: "🇰🇵", type: "Ransomware" },
              { country: "Iran", flag: "🇮🇷", type: "Phishing" },
              { country: "Unknown", flag: "🌐", type: "Port Scan" },
            ].map((item, idx) => (
              <div key={idx} className="relative group/item flex items-center justify-between p-2 rounded-xl bg-gray-50 text-sm hover:bg-blue-50 transition">

                <div className="flex items-center gap-2">
                  <span>{item.flag}</span>
                  <span className="font-semibold text-gray-800">{item.country}</span>
                </div>

                <span className="text-xs font-bold text-red-500">{item.type}</span>

                {/* 🔥 Hover Popup */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-10 opacity-0 group-hover/item:opacity-100 transition pointer-events-none">
                  <div className="bg-gray-900 text-white text-[10px] px-3 py-1 rounded-md shadow-lg whitespace-nowrap">
                    High Risk Activity Detected 🚨
                  </div>
                </div>

              </div>
            ))}
          </div>
        </motion.div>

        {/* LIVE STATS + GRAPH */}
        <motion.div 
          whileHover={{ y: -6, scale: 1.02 }}
          className="relative bg-white/70 backdrop-blur-xl border border-white/50 rounded-3xl p-5 shadow-lg hover:shadow-2xl transition group"
        >
          <h3 className="text-gray-900 font-bold text-base mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" /> Live Threat Analytics
          </h3>

          <div className="flex justify-between items-end mb-3">
            <div>
              <div className="text-gray-500 text-xs mb-1">Total Threats (24h)</div>
              <div className="text-2xl font-black text-blue-600">
                8,492,103
              </div>
            </div>

            <div className="text-right">
              <div className="text-gray-500 text-xs mb-1">Active Attacks</div>
              <div className="text-lg font-bold text-red-500">2,410</div>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4 text-sm">
            <span className="text-gray-500">Countries Affected:</span>
            <span className="font-bold">142</span>
          </div>

          {/* Graph */}
          <div className="h-20 flex items-end gap-1">
            {[30, 45, 25, 60, 40, 75, 50, 85].map((height, i) => (
              <div
                key={i}
                className="relative group/bar w-full bg-gradient-to-t from-blue-600 to-indigo-400 rounded hover:scale-110 transition"
                style={{ height: `${height}%` }}
              >

                {/* Tooltip */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition">
                  <div className="bg-black text-white text-[10px] px-2 py-1 rounded">
                    {height}k
                  </div>
                </div>

              </div>
            ))}
          </div>

        </motion.div>

      </div>

    </div>
  </div>
</section>





      

      {/* 5. Activities */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Activities 📢</motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Our activities include conducting cyber awareness campaigns 📢, organizing training sessions 🎓 and workshops, supporting research initiatives 📚, and engaging in technology-driven projects 💻. We continuously work to promote digital safety 🔐, innovation 💡, and knowledge-sharing across communities 🌍.
            </motion.p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "National Cyber Seminars", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800", date: "Oct 12, 2026" },
              { title: "Hackathon 2026", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800", date: "Sep 28, 2026" },
              { title: "Police Training Workshop", img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", date: "Aug 15, 2026" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.15 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-white/70 backdrop-blur-xl rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:shadow-blue-600/15 border border-white/60 group cursor-pointer transition-all duration-500"
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8 relative">
                  <div className="absolute top-0 right-8 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 text-blue-600 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                  </div>
                  <div className="text-xs text-blue-600 font-extrabold mb-3 tracking-widest uppercase bg-blue-50 inline-block px-3 py-1 rounded-full">{item.date}</div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Software & Project Section */}
      <section className="py-24 bg-white relative overflow-hidden border-t border-gray-100">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 bg-blue-50 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 bg-indigo-50 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }}>
              <h3 className="text-blue-600 font-bold tracking-widest uppercase mb-3">Enterprise Grade</h3>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">Software Development & Innovation 💻🤖</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We design and develop advanced software solutions 💻 that are practical, user-friendly, and aligned with real-world needs 🌐. Our systems are integrated with modern technologies ⚙️, including Artificial Intelligence 🤖, to enhance efficiency and simplify day-to-day activities. We focus on creating reliable 🔐, scalable 📈, and accessible solutions that support digital transformation.
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-12 mb-6">Projects & Technology Solutions 🧪🌐</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our organization actively works on building innovative 💡 and unique projects tailored for government bodies 🏛️, institutions 🏫, and various sectors. We aim to deliver impactful technology solutions 💻 that address real challenges ⚠️ and contribute to digital advancement 🌍. Through continuous research 📚, development ⚙️, and innovation, we strive to create systems that are secure 🔐, efficient, and future-ready 🚀.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl relative overflow-hidden group hover:border-blue-200 transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-[40px] group-hover:bg-blue-100 transition-colors duration-500"></div>
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-10">
                  <Code className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-4xl font-black text-gray-900 mb-2 relative z-10">50+</div>
                <div className="text-gray-500 text-sm font-bold uppercase tracking-wider relative z-10">Projects Deployed</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-[2rem] border border-blue-400 shadow-2xl sm:translate-y-8 relative overflow-hidden group transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] group-hover:bg-white/20 transition-colors duration-500"></div>
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 text-white relative z-10">
                  <Shield className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-4xl font-black text-white mb-2 relative z-10">100%</div>
                <div className="text-white/90 text-sm font-bold uppercase tracking-wider relative z-10">Security Audit Pass Rate</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl relative overflow-hidden group hover:border-blue-200 transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-[40px] group-hover:bg-blue-100 transition-colors duration-500"></div>
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-10">
                  <Zap className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-4xl font-black text-gray-900 mb-2 relative z-10">AI-Ready</div>
                <div className="text-gray-500 text-sm font-bold uppercase tracking-wider relative z-10">Integrated Systems</div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl sm:translate-y-8 relative overflow-hidden group hover:border-blue-200 transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-[40px] group-hover:bg-blue-100 transition-colors duration-500"></div>
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 relative z-10">
                  <Globe className="w-7 h-7 group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-4xl font-black text-gray-900 mb-2 relative z-10">Global</div>
                <div className="text-gray-500 text-sm font-bold uppercase tracking-wider relative z-10">Infrastructure Reach</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
