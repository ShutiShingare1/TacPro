import { motion } from 'motion/react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  FileCheck,
  Users,
  Award,
  CheckCircle2,
  ChevronRight,
  Globe,
  Heart,
  Building2
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../context/AuthContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TaxClock = () => {
  const [timeLeft, setTimeLeft] = useState('');
  const deadline = new Date('2026-04-15T23:59:59');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = deadline.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('Deadline Passed');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex flex-col items-center text-center">
      <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-2">Filing Deadline Countdown</span>
      <div className="text-3xl font-mono font-bold text-slate-900 tabular-nums">
        {timeLeft}
      </div>
      <p className="text-slate-500 text-xs mt-2">Until April 15th, 2026</p>
    </div>
  );
};

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-50/50 rounded-full blur-3xl opacity-50" />
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold mb-6">
              <Award size={14} />
              <span>Voted #1 Tax Portal 2025</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Expert Tax Solutions for Individuals, Businesses & <span className="text-emerald-600 italic serif">NGOs</span>.
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Maximize your impact and minimize your compliance burden. We specialize in comprehensive tax strategies and legal support for social organizations and businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to={user ? "/dashboard" : "/login"} 
                className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 active:scale-95 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {user ? 'Go to Dashboard' : 'Start Your Filing'} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </Link>
              <Link 
                to="/estimator" 
                className="bg-white border border-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all active:scale-95"
              >
                Tax Estimator
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -15, 0]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut",
              opacity: { duration: 0.8 },
              scale: { duration: 0.8 }
            }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Office" 
                className="w-full aspect-[4/3] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 z-20 hidden md:block"
            >
              <TaxClock />
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 z-20 hidden md:block bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-slate-900">Secure Vault</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your documents are encrypted with bank-grade security protocols.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-400 text-xs uppercase tracking-widest font-bold mb-8">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            <span className="text-2xl font-black text-slate-900">FORBES</span>
            <span className="text-2xl font-black text-slate-900">FINANCE</span>
            <span className="text-2xl font-black text-slate-900">BLOOMBERG</span>
            <span className="text-2xl font-black text-slate-900">REUTERS</span>
            <span className="text-2xl font-black text-slate-900">WSJ</span>
          </div>
        </div>
      </section>

      {/* Service Teasers */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Comprehensive Tax Services</h2>
            <p className="text-slate-600">We handle the complexity so you can focus on what matters most. From simple returns to complex corporate audits.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Income Tax & GST",
                desc: "Hassle-free filing for individuals and businesses with maximum deductions guaranteed.",
                icon: <FileCheck className="text-emerald-600" size={28} />,
                color: "bg-emerald-50"
              },
              {
                title: "NGO & Trust Setup",
                desc: "End-to-end support for Trust, Society, and NGO registrations including 12A & 80G.",
                icon: <TrendingUp className="text-blue-600" size={28} />,
                color: "bg-blue-50"
              },
              {
                title: "Charity Compliance",
                desc: "Specialized legal support, FCRA registration, and annual compliance for social organizations.",
                icon: <ShieldCheck className="text-purple-600" size={28} />,
                color: "bg-purple-50"
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ 
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
                }}
                className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110", service.color)}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
                <Link to="/services" className="text-slate-900 font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Services Overview */}
      <section className="py-32 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">All-in-One Financial <span className="text-emerald-600">& Legal</span> Solutions</h2>
              <p className="text-slate-600">From individual tax returns to complex NGO registrations, we cover every aspect of your financial and legal compliance.</p>
            </div>
            <Link to="/services" className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
              Explore All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Income Tax", 
                items: ["ITR Filing", "Tax Planning", "Notice Handling", "TDS Compliance"],
                icon: <FileCheck className="text-emerald-600" />
              },
              { 
                title: "GST Services", 
                items: ["Registration", "Return Filing", "GST Audit", "Refund Process"],
                icon: <Globe className="text-blue-600" />
              },
              { 
                title: "NGO & Trust", 
                items: ["Trust Registration", "12A & 80G", "FCRA / Darpan", "Annual Compliance"],
                icon: <Heart className="text-red-500" />
              },
              { 
                title: "Business Setup", 
                items: ["Company Reg.", "Partnership", "MSME / Udyam", "Shop Act"],
                icon: <Building2 className="text-purple-600" />
              }
            ].map((cat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 1)",
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all group cursor-default"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 group-hover:rotate-12">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item, j) => (
                    <li key={j} className="text-sm text-slate-500 flex items-center gap-2 group-hover:text-slate-700 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-emerald-500 group-hover:scale-150 transition-transform" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-slate-900 text-white px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Why thousands trust <span className="text-emerald-400">TaxPro</span> every year.</h2>
            <div className="space-y-8">
              {[
                { title: "99.9% Accuracy Rate", desc: "Our multi-level review process ensures zero errors in your filings." },
                { title: "Maximum Refunds", desc: "We identify every possible deduction and credit you're eligible for." },
                { title: "Bank-Grade Security", desc: "Your financial data is protected by industry-leading encryption." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-slate-800 p-8 rounded-3xl text-center">
                <div className="text-4xl font-bold text-emerald-400 mb-2">10k+</div>
                <div className="text-sm text-slate-400">Clients Served</div>
              </div>
              <div className="bg-emerald-600 p-8 rounded-3xl text-center">
                <div className="text-4xl font-bold text-white mb-2">$50M+</div>
                <div className="text-sm text-emerald-100">Tax Saved</div>
              </div>
            </div>
            <div className="pt-12 space-y-4">
              <div className="bg-slate-800 p-8 rounded-3xl text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">15+</div>
                <div className="text-sm text-slate-400">Years Experience</div>
              </div>
              <div className="bg-slate-800 p-8 rounded-3xl text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">24/7</div>
                <div className="text-sm text-slate-400">Expert Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-emerald-200">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <h2 className="text-4xl md:text-5xl font-bold mb-8 relative z-10">Ready to simplify your taxes?</h2>
          <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of satisfied clients and get your taxes filed by professionals today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/contact" className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all active:scale-95">
              Get a Free Consultation
            </Link>
            <Link to="/services" className="bg-emerald-700 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all active:scale-95">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

