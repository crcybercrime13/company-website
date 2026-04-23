import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, Megaphone, Award, ArrowRight } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Training = () => {
  const cards = [
    {
      id: "training",
      title: "Training",
      icon: <GraduationCap className="w-8 h-8 text-primary-light" />,
      content: "Deep dive into the architecture of modern cyber threats. Our intensive training modules cover everything from low-level network security and advanced cryptography to ethical hacking and incident response. Designed by field experts, these sessions provide the technical backbone required for a high-level career in digital defense, featuring live lab environments and real-world simulation scenarios."
    },
    {
      id: "internship",
      title: "Internship",
      icon: <Briefcase className="w-8 h-8 text-primary-light" />,
      content: "Gain unparalleled exposure to the front lines of cyber investigation. Our internship program isn't just about observation; it's about active participation in live forensic cases, threat intelligence reporting, and industrial security audits. Work alongside seasoned investigators to understand the daily operations of a premier cyber crime foundation and build a professional portfolio that stands out in the industry."
    },
    {
      id: "awareness",
      title: "Awareness Programs",
      icon: <Megaphone className="w-8 h-8 text-primary-light" />,
      content: "Education is the ultimate deterrent. CRCCF's awareness initiatives are designed to empower the vulnerable by demystifying complex cyber threats. From school-level workshops on digital safety to corporate seminars on data hygiene and phishing prevention, we reach out to thousands of citizens across India to build a resilient, informed, and secure digital society."
    },
    {
      id: "certification",
      title: "Certification Course",
      icon: <Award className="w-8 h-8 text-primary-light" />,
      content: "Validate your expertise with industry-recognized credentials. Our certification courses are aligned with global security standards and are constantly updated to reflect the evolving threat landscape. Whether you are specializing in Cyber Forensics, Legal Compliance, or Advanced Security Auditing, our certifications provide a verified mark of technical excellence that is respected by government and industrial partners worldwide."
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-surface-main min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-text-heading mb-6"
          >
            Skill Development Programs
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-body"
          >
            Enhancing digital capabilities through expert-led training, internships, and comprehensive awareness initiatives.
          </motion.p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full min-h-[380px] p-8 flex flex-col hover:shadow-2xl transition-all duration-300 border-t-4 border-t-primary group">
                <div className="flex items-center gap-5 mb-6">
                  <div className="p-4 bg-primary-badge rounded-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-text-heading">{card.title}</h3>
                </div>
                <p className="text-text-body leading-relaxed flex-grow text-sm md:text-base">
                  {card.content}
                </p>
                <div className="mt-8 pt-6 border-t border-bg-section">
                  <Link to={`/skill-development/${card.id}`}>
                    <Button variant="outline" className="w-full flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-all">
                      Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Training;
