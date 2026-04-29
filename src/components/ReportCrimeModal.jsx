import React, { useState, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { ShieldAlert, X } from 'lucide-react';
import { AdminContext } from '../admin/context/AdminContext';

const ReportCrimeModal = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { addReport } = useContext(AdminContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    complaint: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addReport(formData);
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', complaint: '' });
    }, 3000);
  };

  return (
    <>
      {/* Floating Button - Hidden on Home Page */}
      {location.pathname !== '/' && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed left-6 bottom-6 z-50 bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-2xl flex items-center gap-3 transition-transform hover:scale-105"
        >
          <ShieldAlert className="w-6 h-6" />
          <span className="font-bold hidden md:inline">Report Cyber Crime</span>
        </button>
      )}

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-300">
            {/* Header */}
            <div className="bg-red-600 text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShieldAlert className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Report Cyber Crime</h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form Content */}
            <div className="p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Report Submitted</h3>
                  <p className="text-gray-600">Your complaint has been successfully registered. We will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <p className="text-gray-600 text-sm mb-6">Please provide your details and a brief description of the incident. This data is securely stored for administrative review.</p>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                      <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                      <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="+91 XXXXX XXXXX" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Complaint Details</label>
                    <textarea required value={formData.complaint} onChange={e => setFormData({...formData, complaint: e.target.value})} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all resize-none" placeholder="Describe the cyber crime incident..."></textarea>
                  </div>

                  <button type="submit" className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-600/20 transition-all active:scale-95">
                    Submit Report
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReportCrimeModal;
