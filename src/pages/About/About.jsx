import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, BookOpen, Scale, Award, Heart } from 'lucide-react';
import Card from '../../components/Card';

const About = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl font-extrabold text-primary mb-6">Empowering a Safer Digital India</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            CR Cyber Crime Foundation (CRCCF) is a non-profit organization dedicated to combating cybercrime through awareness, education, and victim support.
          </p>
        </div>

        {/* Mission/Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <Card className="p-10 bg-primary text-white border-none">
            <Target className="w-12 h-12 text-primary-light mb-6" />
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To create a robust digital safety ecosystem by providing accessible legal and technical assistance to cybercrime victims, and fostering a generation of cyber-aware citizens.
            </p>
          </Card>
          <Card className="p-10 bg-primary-light text-white border-none">
            <Users className="w-12 h-12 text-primary mb-6" />
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-white/80 leading-relaxed">
              To be the most trusted authority in cyber safety, envisioning a future where every digital interaction is secure, private, and protected by law.
            </p>
          </Card>
        </div>

        {/* Objectives */}
        <div className="mb-24">
          <h2 className="text-4xl font-bold text-primary text-center mb-16">Our Core Objectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen />, title: "Education", desc: "Providing training and certification in cyber security and laws." },
              { icon: <Heart />, title: "Victim Support", desc: "Offering counseling and guidance for those affected by digital fraud." },
              { icon: <Scale />, title: "Legal Advocacy", desc: "Helping victims understand their rights and file legal complaints." },
              { icon: <Award />, title: "Recognition", desc: "Collaborating with law enforcement and government bodies." },
              { icon: <Users />, title: "Community", desc: "Building a network of volunteers and cyber safety advocates." },
              { icon: <Target />, title: "Innovation", desc: "Developing tools and resources for digital forensic research." }
            ].map((obj, i) => (
              <div key={i} className="flex gap-4 p-6 hover:bg-gray-50 rounded-2xl transition-colors">
                <div className="bg-primary/5 p-4 rounded-xl text-primary-light h-fit">
                  {React.cloneElement(obj.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">{obj.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-r-2xl">
          <h3 className="text-red-700 font-bold text-xl mb-2 flex items-center gap-2">
            <Scale className="w-6 h-6" />
            Legal & Compliance
          </h3>
          <p className="text-red-600/80 text-sm">
            CRCCF is a registered organization. We provide support and documentation assistance but are not a substitute for official law enforcement agencies. We work in tandem with the law to ensure justice for cybercrime victims.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
