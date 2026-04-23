import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Users, Shield, Award, Megaphone, GraduationCap, Briefcase, ChevronLeft, ChevronRight, FileText, Info } from 'lucide-react';

const programData = {
  'training': {
    title: "Professional Cyber Training",
    icon: <GraduationCap className="w-12 h-12" />,
    images: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Our professional training modules are engineered to take you from foundational concepts to advanced cybersecurity implementation. We emphasize a hands-on approach with live laboratory environments and real-world threat simulations.",
    sections: [
      {
        title: "Curriculum Overview",
        content: "The training covers a wide spectrum of domains including Network Security, Cryptography, Penetration Testing, and Incident Response. Each module is paired with a practical lab session to ensure theory meets practice."
      },
      {
        title: "Hands-on Learning",
        content: "Students get exclusive access to our 'Cyber Sandbox'—a safe, isolated environment where they can practice offensive and defensive techniques using industry-standard tools like Wireshark, Metasploit, and Kali Linux."
      }
    ],
    features: ["Live Lab Access", "Expert Mentorship", "Case Study Analysis", "Tool Mastery"],
    eligibility: "IT Students, Professionals, and Enthusiasts.",
    duration: "12 Weeks (3 Months)",
    outcomes: ["Deep Technical Proficiency", "Industry-Standard Skillset", "Professional Portfolio", "Job Readiness"]
  },
  'internship': {
    title: "Industrial Cyber Internship",
    icon: <Briefcase className="w-12 h-12" />,
    images: [
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1522071823991-b5ae7264040e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1454165833762-02ae4f2460a4?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Bridge the gap between academic learning and industry demands. Our internship program provides a unique opportunity to work on live investigation cases and real-world security projects under the guidance of seasoned experts.",
    sections: [
      {
        title: "Real-World Projects",
        content: "Interns are integrated into our core technical teams, assisting in digital forensic cases, threat intelligence reporting, and vulnerability assessments for our corporate partners."
      },
      {
        title: "Professional Growth",
        content: "Beyond technical skills, we focus on documentation, ethical reporting, and corporate communication, preparing you for a high-level career in cybersecurity."
      }
    ],
    features: ["Live Case Exposure", "Mentorship Programs", "Technical Writing", "PPO Opportunities"],
    eligibility: "Final Year Students or Recent Graduates.",
    duration: "4 to 6 Months",
    outcomes: ["Practical Work Experience", "Technical Certification", "Professional Network", "Career Guidance"]
  },
  'awareness': {
    title: "Cyber Awareness Programs",
    icon: <Megaphone className="w-12 h-12" />,
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Awareness is the first and most vital line of defense. Our programs are tailored for different sections of society, from school children to senior corporate executives, focusing on digital safety and hygiene.",
    sections: [
      {
        title: "Community Outreach",
        content: "We conduct widespread seminars, webinars, and workshops across schools and colleges to educate the youth about cyberbullying, financial fraud, and digital footprints."
      },
      {
        title: "Corporate Hygiene",
        content: "Customized training for organizations to prevent social engineering attacks, phishing, and internal data leaks, ensuring a secure work environment."
      }
    ],
    features: ["Public Workshops", "Webinar Series", "Safety Resources", "School Campaigns"],
    eligibility: "Open to Schools, Colleges, and Corporates.",
    duration: "Modular (Flexible)",
    outcomes: ["Informed Digital Society", "Risk Mitigation Skills", "Safety Awareness", "Community Resilience"]
  },
  'certification': {
    title: "Professional Certification Course",
    icon: <Award className="w-12 h-12" />,
    images: [
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&q=80&w=1200"
    ],
    description: "Validate your cybersecurity expertise with our globally recognized certification programs. These courses are designed to meet the rigorous standards of the modern security industry.",
    sections: [
      {
        title: "Specialized Domains",
        content: "Choose from specialized paths such as Certified Cyber Forensic Investigator, Legal Compliance Expert, or Advanced Security Auditor."
      },
      {
        title: "Industry Recognition",
        content: "Our certifications are backed by CRCCF's reputation and are recognized by several industrial and government partners as a mark of technical excellence."
      }
    ],
    features: ["Global Curriculum", "Final Assessment", "Verified Digital Badge", "Career Support"],
    eligibility: "Professionals with basic security experience.",
    duration: "6 Months",
    outcomes: ["Industry-Recognized Credential", "Specialized Expertise", "Enhanced Employability", "Technical Mastery"]
  }
};

const ProgramDetail = () => {
  const { programId } = useParams();
  const program = programData[programId];
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    if (!program) return;
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % program.images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [program]);

  if (!program) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold text-text-heading">Program not found</h2>
        <Link to="/skill-development" className="text-primary hover:underline mt-4 inline-block">Back to Skill Development</Link>
      </div>
    );
  }

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % program.images.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + program.images.length) % program.images.length);

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Dynamic Image Carousel Header */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden bg-bg-section">
        <AnimatePresence mode='wait'>
          <motion.img
            key={currentImg}
            src={program.images[currentImg]}
            alt={program.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-primary-nav/60 z-10"></div>
        
        {/* Navigation Arrows */}
        <div className="absolute inset-0 z-20 flex items-center justify-between px-4 md:px-8">
          <button onClick={prevImg} className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-sm">
            <ChevronLeft className="w-6 h-6 md:w-8 h-8" />
          </button>
          <button onClick={nextImg} className="p-2 md:p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all backdrop-blur-sm">
            <ChevronRight className="w-6 h-6 md:w-8 h-8" />
          </button>
        </div>

        {/* Text Content Overlay */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pt-20">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex p-4 bg-white/10 backdrop-blur-md rounded-3xl mb-8 border border-white/20"
            >
              <div className="text-white">{program.icon}</div>
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter"
            >
              {program.title}
            </motion.h1>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {program.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImg(i)}
              className={`h-1.5 transition-all duration-300 rounded-full ${i === currentImg ? 'w-8 bg-primary' : 'w-2 bg-white/30 hover:bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* Structured Content Section */}
      <div className="container mx-auto px-4 py-20 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Info Columns */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <h2 className="text-4xl font-bold text-text-heading mb-8 border-l-8 border-primary pl-6">Overview</h2>
              <p className="text-xl text-text-body leading-relaxed font-medium">
                {program.description}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {program.sections.map((section, i) => (
                <section key={i} className="space-y-4">
                  <div className="flex items-center gap-3 text-primary">
                    <FileText className="w-6 h-6" />
                    <h3 className="text-2xl font-bold text-text-heading">{section.title}</h3>
                  </div>
                  <p className="text-text-body leading-relaxed">
                    {section.content}
                  </p>
                </section>
              ))}
            </div>

            {/* Features & Benefits List */}
            <section className="bg-bg-section p-10 md:p-16 rounded-[3rem] border border-bg-section">
              <div className="flex items-center gap-4 mb-10">
                <Shield className="w-10 h-10 text-primary" />
                <h3 className="text-3xl font-bold text-text-heading">Key Program Highlights</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {program.outcomes.map((outcome, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-bg-section hover:border-primary transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                    <span className="font-bold text-text-heading">{outcome}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar / Quick Info */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-primary-nav text-white p-10 rounded-[3rem] shadow-2xl sticky top-32">
              <h3 className="text-2xl font-bold mb-10 flex items-center gap-3 pb-4 border-b border-white/10">
                <Info className="w-6 h-6 text-primary-light" /> Quick Info
              </h3>
              
              <div className="space-y-8">
                <div>
                  <div className="text-xs text-white/40 uppercase font-black tracking-[0.2em] mb-2">Duration</div>
                  <div className="text-xl font-bold flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary-light" /> {program.duration}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-white/40 uppercase font-black tracking-[0.2em] mb-2">Target Audience</div>
                  <div className="text-xl font-bold flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary-light" /> {program.eligibility}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="text-xs text-white/40 uppercase font-black tracking-[0.2em] mb-4">Features</div>
                  <div className="flex flex-wrap gap-2">
                    {program.features.map((f, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-primary-light">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-12 text-center">
                <Link to="/contact">
                  <button className="w-full py-5 bg-primary rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-primary-dark transition-all hover:scale-[1.02] shadow-xl">
                    Enquire About Program
                  </button>
                </Link>
                <p className="mt-4 text-[10px] text-white/30 uppercase tracking-widest">Speak with our academic advisors</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;

