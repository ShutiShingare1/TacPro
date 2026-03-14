import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { OperationType, handleFirestoreError } from '../context/AuthContext';

export default function Contact() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const inquiryData = {
      name: formData.get('name'),
      email: formData.get('email'),
      service: formData.get('service'),
      message: formData.get('message'),
      submittedAt: serverTimestamp(),
      status: 'new'
    };

    try {
      await addDoc(collection(db, 'inquiries'), inquiryData);
      setFormStatus('success');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'inquiries');
    }
  };

  return (
    <div className="pb-32">
      {/* Header */}
      <section className="py-20 px-6 text-center max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-slate-900 mb-6">Get in Touch</h1>
        <p className="text-slate-600 text-lg">
          Expert guidance for Individuals, Businesses, and Social Organizations. Our team is ready to help you navigate the complexity.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-100"
        >
          {formStatus === 'success' ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
              <p className="text-slate-600 mb-8">Thank you for reaching out. One of our tax experts will contact you within 24 hours.</p>
              <button 
                onClick={() => setFormStatus('idle')}
                className="text-emerald-600 font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Service Needed</label>
                <select name="service" className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none">
                  <option>Income Tax Services</option>
                  <option>GST Compliance</option>
                  <option>NGO / Trust Registration</option>
                  <option>12A / 80G Certification</option>
                  <option>Charity Audit & Compliance</option>
                  <option>Business Registration</option>
                  <option>Other Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Message</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>
              <button 
                disabled={formStatus === 'submitting'}
                className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-50"
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send Message'} <Send size={18} />
              </button>
            </form>
          )}
        </motion.div>

        {/* Info & Map */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                <Mail size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Email Us</h4>
              <p className="text-slate-500 text-sm">support@taxproportal.com</p>
              <p className="text-slate-500 text-sm">info@taxproportal.com</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <Phone size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Call Us</h4>
              <p className="text-slate-500 text-sm">+1 (555) 123-4567</p>
              <p className="text-slate-500 text-sm">Mon-Fri: 9am - 6pm</p>
            </motion.div>
          </div>

          <div className="relative rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl h-[400px]">
            {/* Google Maps Embed (Placeholder for real API) */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1645484533930!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(1) contrast(1.2) invert(0.05)' }} 
              allowFullScreen 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl flex items-center justify-between shadow-lg">
              <div>
                <h5 className="font-bold text-slate-900 text-sm">Our Headquarters</h5>
                <p className="text-slate-500 text-xs">123 Financial Plaza, New York, NY</p>
              </div>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-colors"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          <div className="bg-emerald-600 p-8 rounded-3xl text-white flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <MessageSquare size={24} />
              </div>
              <div>
                <h4 className="font-bold">Need instant help?</h4>
                <p className="text-emerald-100 text-sm">Chat with us on WhatsApp</p>
              </div>
            </div>
            <a 
              href="https://wa.me/15551234567" 
              className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-all"
            >
              Chat Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
