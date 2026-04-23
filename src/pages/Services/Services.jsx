import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, ShieldCheck, Search, Gavel, Cpu, Share2 } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Services = () => {
  const services = [
    {
      title: "Software & IT Services",
      icon: <Monitor />,
      desc: "Custom software development, secure cloud integration, and enterprise IT infrastructure management.",
      features: ["Custom Web Apps", "Cloud Solutions", "System Audits"]
    },
    {
      title: "Cyber Security Services",
      icon: <ShieldCheck />,
      desc: "End-to-end security audits, penetration testing, and threat management for organizations.",
      features: ["Security Audits", "Penetration Testing", "Threat Intel"]
    },
    {
      title: "Cyber Investigation",
      icon: <Search />,
      desc: "Forensic analysis of digital devices, data recovery, and tracking of malicious online activities.",
      features: ["Digital Forensics", "Data Recovery", "IP Tracking"]
    },
    {
      title: "Legal Information Support",
      icon: <Gavel />,
      desc: "Documentation assistance for cyber crime reporting and guidance on Information Technology laws.",
      features: ["FIR Guidance", "Legal Drafting", "IT Act Advice"]
    },
    {
      title: "Digital Marketing",
      icon: <Share2 />,
      desc: "Ethical brand building and reputation management in the digital landscape.",
      features: ["SEO / SEM", "Brand Protection", "Social Media Care"]
    },
    {
      title: "R&D Services",
      icon: <Cpu />,
      desc: "Researching new threats and developing innovative defensive tools for a safer web.",
      features: ["Threat Research", "Tool Dev", "Vulnerability Labs"]
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-extrabold text-primary mb-6">Expert Services for a Digital Age</h1>
          <p className="text-xl text-gray-600">From technical defense to legal guidance, we cover all aspects of digital safety.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <Card key={i} className="p-0 flex flex-col group">
              <div className="p-8 flex-grow">
                <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-light transition-colors">
                  {React.cloneElement(service.icon, { className: 'w-7 h-7' })}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm">{service.desc}</p>
                <div className="space-y-2">
                  {service.features.map((feat, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs font-bold text-primary-light">
                      <div className="w-1.5 h-1.5 bg-primary-light rounded-full"></div>
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t border-gray-100 bg-white">
                <Button variant="outline" className="w-full">Get Quote / Details</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
