import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, FileText, CheckCircle, Shield } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';

const Report = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="pt-32 pb-24 bg-red-50/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex p-4 bg-red-100 text-red-600 rounded-full mb-6">
              <Shield className="w-12 h-12" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Report Cyber Crime</h1>
            <p className="text-lg text-gray-600">Please provide the details below. Our experts will review your case and provide guidance within 24-48 hours.</p>
          </div>

          {/* Form Wizard */}
          <Card className="p-8 md:p-12 mb-12">
            <div className="flex justify-between mb-12 relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 -z-10"></div>
              {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= s ? 'bg-primary-light text-white scale-110 shadow-lg' : 'bg-white text-gray-400 border-2 border-gray-100'
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>

            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 className="text-2xl font-bold text-primary mb-6">Type of Cyber Crime</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {['Financial Fraud', 'Cyber Stalking', 'Identity Theft', 'Social Media Crime', 'Hacking', 'Other'].map((type) => (
                    <button 
                      key={type}
                      className="p-4 text-left border-2 border-gray-100 rounded-xl hover:border-primary-light hover:bg-primary-light/5 transition-all font-semibold text-gray-700"
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <Button onClick={() => setStep(2)} className="w-full py-4 text-lg">Continue to Details</Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 className="text-2xl font-bold text-primary mb-6">Provide Evidence & Details</h3>
                <div className="space-y-6 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Description of the Incident</label>
                    <textarea 
                      className="w-full p-4 bg-gray-50 border-none rounded-xl h-32 focus:ring-2 focus:ring-primary-light/20 outline-none"
                      placeholder="Explain what happened in detail..."
                    ></textarea>
                  </div>
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <FileText className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500 font-medium">Upload Screenshots or Documents (Max 5MB)</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep(1)} className="w-full">Back</Button>
                  <Button onClick={() => setStep(3)} className="w-full">Next Step</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <input type="text" placeholder="Full Name" className="p-4 bg-gray-50 rounded-xl outline-none" />
                  <input type="email" placeholder="Email Address" className="p-4 bg-gray-50 rounded-xl outline-none" />
                  <input type="tel" placeholder="Phone Number" className="p-4 bg-gray-50 rounded-xl outline-none" />
                  <input type="text" placeholder="City" className="p-4 bg-gray-50 rounded-xl outline-none" />
                </div>
                <Button className="w-full py-4 text-lg bg-red-600 hover:bg-red-700" onClick={() => alert("Report Submitted Successfully!")}>
                  Submit Report
                </Button>
              </motion.div>
            )}
          </Card>

          {/* Guidelines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-3 text-primary font-bold mb-4">
                <Info className="text-primary-light" />
                Important Instructions
              </div>
              <ul className="text-sm text-gray-600 space-y-3">
                <li className="flex gap-2"><span>1.</span> Do not delete any chat history or transaction logs.</li>
                <li className="flex gap-2"><span>2.</span> Take screenshots of URLs and profile IDs immediately.</li>
                <li className="flex gap-2"><span>3.</span> Report financial fraud to 1930 within the golden hour.</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div className="flex gap-3 text-primary font-bold mb-4">
                <CheckCircle className="text-green-500" />
                Victim Rights
              </div>
              <ul className="text-sm text-gray-600 space-y-3">
                <li className="flex gap-2"><span>•</span> Right to file a Zero FIR at any police station.</li>
                <li className="flex gap-2"><span>•</span> Right to privacy and confidentiality.</li>
                <li className="flex gap-2"><span>•</span> Protection against harassment during inquiry.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
