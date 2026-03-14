import { motion } from 'motion/react';
import { 
  Award, 
  Target, 
  Shield, 
  Users, 
  TrendingUp,
  Quote
} from 'lucide-react';

export default function About() {
  return (
    <div className="pb-32">
      {/* Hero Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-4 block">Our Story</span>
          <h1 className="text-5xl font-bold text-slate-900 mb-8 leading-tight">
            Built on Trust, Driven by <span className="text-emerald-600 italic serif">Precision</span>.
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">
            Founded in 2010, TaxPro Portal began with a simple mission: to make professional tax expertise accessible to everyone. We specialize in empowering individuals, businesses, and social organizations with robust financial and legal frameworks.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">15+</div>
              <div className="text-sm text-slate-500">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">99%</div>
              <div className="text-sm text-slate-500">Accuracy Rate</div>
            </div>
          </div>
        </motion.div>
        <div className="relative">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
              alt="Founder" 
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
            <Quote className="text-emerald-500 mb-4" size={32} />
            <p className="text-slate-600 text-sm italic leading-relaxed mb-4">
              "Our goal isn't just to file returns; it's to build lasting financial security for our clients through ethical practices."
            </p>
            <div className="font-bold text-slate-900">David Henderson</div>
            <div className="text-xs text-slate-400">Founder & Lead Consultant</div>
          </div>
        </div>
      </section>

      {/* Vision & Ethics */}
      <section className="py-32 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">The principles that guide every decision we make and every return we file.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Ethical Integrity",
                desc: "We adhere to the highest standards of professional ethics and legal compliance.",
                icon: <Shield className="text-emerald-600" size={32} />
              },
              {
                title: "Social Impact",
                desc: "We are committed to supporting NGOs and Trusts in their mission to create positive change.",
                icon: <Target className="text-blue-600" size={32} />
              },
              {
                title: "Data Privacy",
                desc: "We use bank-grade encryption to ensure your sensitive data remains private and secure.",
                icon: <Award className="text-purple-600" size={32} />
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10 }}
                className="text-center group p-8 rounded-[2.5rem] hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-sm border border-slate-100 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Meet the Experts</h2>
            <p className="text-slate-600">Our team consists of certified public accountants, tax attorneys, and financial advisors with decades of combined experience.</p>
          </div>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
            Join Our Team
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Sarah Jenkins", role: "Sr. Tax Attorney", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
            { name: "Michael Chen", role: "CPA & Audit Lead", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
            { name: "Elena Rodriguez", role: "Corporate Strategist", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" },
            { name: "James Wilson", role: "Financial Advisor", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" }
          ].map((member, i) => (
            <div key={i} className="group">
              <div className="rounded-3xl overflow-hidden mb-6 aspect-[3/4]">
                <img 
                  src={member.img} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-bold text-slate-900 text-lg">{member.name}</h4>
              <p className="text-slate-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
