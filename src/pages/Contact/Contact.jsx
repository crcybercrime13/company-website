import React from 'react';
import { Mail, Phone, MapPin, Clock, Globe, MessageSquare } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Contact = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h1 className="text-5xl font-extrabold text-primary mb-6">Contact Help Desk</h1>
          <p className="text-xl text-gray-600">Our dedicated team of cyber experts and legal advisors is here to assist you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="bg-primary-light/10 p-4 rounded-2xl text-primary-light">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Call Us</h4>
                  <p className="text-gray-500 text-sm mb-2">Mon-Sat, 9am - 6pm</p>
                  <p className="text-lg font-bold text-primary">+91 12345 67890</p>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="bg-primary-light/10 p-4 rounded-2xl text-primary-light">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Email Support</h4>
                  <p className="text-gray-500 text-sm mb-2">24/7 Response Time</p>
                  <p className="text-lg font-bold text-primary">help@crccf.org</p>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex gap-6 items-start">
                <div className="bg-primary-light/10 p-4 rounded-2xl text-primary-light">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Head Office</h4>
                  <p className="text-gray-500 text-sm mb-2">Cyber Safety Tower</p>
                  <p className="text-sm font-medium text-primary">Digital City, India - 110001</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-10">
              <h2 className="text-3xl font-bold text-primary mb-8">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Your Name</label>
                    <input type="text" className="w-full p-4 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-light/20" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input type="email" className="w-full p-4 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-light/20" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Subject</label>
                  <select className="w-full p-4 bg-gray-50 border-none rounded-xl outline-none focus:ring-2 focus:ring-primary-light/20">
                    <option>General Inquiry</option>
                    <option>Partnership</option>
                    <option>Career</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Message</label>
                  <textarea className="w-full p-4 bg-gray-50 border-none rounded-xl h-32 outline-none focus:ring-2 focus:ring-primary-light/20" placeholder="How can we help you?"></textarea>
                </div>
                <Button className="w-full py-4 text-lg">Send Message</Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
