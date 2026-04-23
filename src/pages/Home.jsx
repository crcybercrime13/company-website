/**
 * Home Page Component
 * Features a minimalist, card-free layout with live alerts, interactive pathing, and high-impact typography.
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Lock, Eye, Zap, ArrowRight, CheckCircle, Bell, 
  ChevronLeft, ChevronRight, AlertTriangle, HelpCircle, 
  Heart, FileText, Smartphone, CreditCard, UserX, Quote
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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
  }, []);

  return (
    <div className="bg-white pt-24 md:pt-32">
      {/* Hero Carousel */}
      <section className="relative h-[80vh] overflow-hidden">
        <AnimatePresence mode='wait'>
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-primary-nav/70 z-10"></div>
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="container mx-auto px-4">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="max-w-4xl"
                >
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight">
                    {slides[currentSlide].title}
                  </h1>
                  <p className="text-lg md:text-2xl text-white/90 mb-10 leading-relaxed font-medium max-w-2xl">
                    {slides[currentSlide].subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <Link to="/report-crime">
                      <Button className="w-full sm:w-auto px-10 py-5 text-lg bg-red-600 hover:bg-red-700 shadow-2xl shadow-red-600/30">Report Cyber Crime</Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="white" className="w-full sm:w-auto px-10 py-5 text-lg">Contact Help Desk</Button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Live Threat Alert Bar */}
      <div className="bg-red-50 border-y border-red-100 py-4 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex gap-20 items-center"
        >
          {[1,2].map(i => (
            <div key={i} className="flex gap-20 items-center">
              <span className="flex items-center gap-3 text-red-700 font-bold uppercase tracking-wider text-sm">
                <AlertTriangle className="w-5 h-5" /> SCAM ALERT: WhatsApp Pink Scam is spreading. Do not click on unknown links.
              </span>
              <span className="flex items-center gap-3 text-red-700 font-bold uppercase tracking-wider text-sm">
                <AlertTriangle className="w-5 h-5" /> LATEST TREND: Digital Arrest frauds are on the rise. Police never ask for money over video calls.
              </span>
              <span className="flex items-center gap-3 text-red-700 font-bold uppercase tracking-wider text-sm">
                <AlertTriangle className="w-5 h-5" /> IMPORTANT: Report financial frauds within the "Golden Hour" (2 hours) for better recovery chances.
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Interactive Pathing: What Happened? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl font-extrabold text-text-heading mb-8 leading-tight">
                How can we <span className="text-primary">help you</span> today?
              </h2>
              <p className="text-xl text-text-body mb-12">
                We provide specialized support based on your unique situation. Select your concern to get immediate guidance.
              </p>
              <div className="space-y-6">
                {[
                  { title: "I lost money in a fraud", icon: <CreditCard />, link: "/report-crime" },
                  { title: "My social media is hacked", icon: <UserX />, link: "/report-crime" },
                  { title: "I'm being harassed online", icon: <Smartphone />, link: "/contact" },
                  { title: "I need legal advice", icon: <FileText />, link: "/contact" }
                ].map((item, i) => (
                  <Link 
                    key={i} 
                    to={item.link}
                    className="flex items-center justify-between p-8 border-2 border-bg-section hover:border-primary hover:bg-primary-badge transition-all group rounded-2xl"
                  >
                    <div className="flex items-center gap-6">
                      <div className="text-primary group-hover:scale-110 transition-transform">
                        {React.cloneElement(item.icon, { className: "w-8 h-8" })}
                      </div>
                      <span className="text-xl font-bold text-text-heading">{item.title}</span>
                    </div>
                    <ArrowRight className="w-6 h-6 text-text-muted group-hover:text-primary group-hover:translate-x-2 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000" 
                  alt="Assistance" 
                  className="rounded-[4rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute -bottom-10 -left-10 bg-primary-nav text-white p-12 rounded-3xl shadow-2xl max-w-xs">
                  <Quote className="w-10 h-10 mb-4 opacity-50" />
                  <p className="text-lg font-medium italic mb-6">"Our mission is to ensure no victim stands alone against digital crime."</p>
                  <div className="font-bold text-primary-light">Founding Vision, CRCCF</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fluid Impact Statistics */}
      <section className="py-24 bg-primary-nav text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
            {[
              { count: "50k+", label: "Financial Frauds Resolved", desc: "Total assets tracked and recovered for victims." },
              { count: "100+", label: "Expert Cyber Officers", desc: "Certified professionals working 24/7 for you." },
              { count: "12+", label: "States Impacted", desc: "Expanding our footprint across India's digital landscape." },
              { count: "24/7", label: "Active Response", desc: "Emergency support is always just a call away." }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="text-6xl font-black text-primary-light mb-2">{stat.count}</div>
                <div className="text-xl font-bold border-l-4 border-primary pl-4">{stat.label}</div>
                <p className="text-white/60 text-sm">{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Essential Digital Hygiene: 5 Steps */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-text-heading mb-6">Your 5-Step Safety Checklist</h2>
            <p className="text-text-body max-w-2xl mx-auto italic">Before you navigate further, ensure these basic digital hygiene steps are in place.</p>
          </div>
          <div className="space-y-12">
            {[
              { step: "01", title: "Enable 2FA", desc: "Activate Two-Factor Authentication on all social media and financial accounts." },
              { step: "02", title: "Verify Links", desc: "Never click on shortened links or PDF attachments from unknown senders." },
              { step: "03", title: "Update Regularly", desc: "Keep your smartphone and banking apps updated to the latest security patch." },
              { step: "04", title: "Avoid Public Wi-Fi", desc: "Never conduct financial transactions on open or public Wi-Fi networks." },
              { step: "05", title: "Report Early", desc: "Financial frauds reported within 2 hours have a 90% recovery success rate." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-8 items-start pb-12 border-b border-bg-section last:border-0">
                <div className="text-5xl font-black text-primary/10 tracking-tighter">{item.step}</div>
                <div>
                  <h3 className="text-2xl font-bold text-text-heading mb-2">{item.title}</h3>
                  <p className="text-text-body text-lg leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimalist Testimonials */}
      <section className="py-24 bg-white border-t border-bg-section">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <Quote className="w-16 h-16 text-primary mx-auto mb-12 opacity-20" />
          <p className="text-3xl md:text-4xl font-medium text-text-heading italic leading-relaxed mb-12">
            "CRCCF is not just an organization; it's a lifeline for those lost in the dark corners of the internet. Their expert team recovered my identity when I thought all hope was lost."
          </p>
          <div className="flex items-center justify-center gap-4">
            <img src="https://i.pravatar.cc/150?u=9" alt="User" className="w-12 h-12 rounded-full border-2 border-primary-badge" />
            <div className="text-left">
              <div className="font-bold text-text-heading">Arjun Varma</div>
              <div className="text-sm text-text-muted">Identity Theft Victim</div>
            </div>
          </div>
        </div>
      </section>

      {/* High-Impact CTA */}
      <section className="py-32 bg-white relative">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-text-heading mb-8 tracking-tighter uppercase">
            Stay Safe. <span className="text-primary underline">Stay Secure.</span>
          </h2>
          <p className="text-xl text-text-body mb-16 max-w-2xl mx-auto leading-relaxed">
            Join thousands of citizens who have secured their digital future with CRCCF. Your safety is our priority.
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            <Link to="/report-crime">
              <Button className="px-12 py-6 text-xl bg-primary shadow-2xl shadow-primary/20">File a Report</Button>
            </Link>
            <Link to="/skill-development">
              <Button variant="outline" className="px-12 py-6 text-xl border-primary text-primary hover:bg-primary hover:text-white">Learn Safety Skills</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
