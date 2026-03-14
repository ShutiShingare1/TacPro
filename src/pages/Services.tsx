import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Heart, 
  Globe, 
  Scale, 
  Building2, 
  FileCheck, 
  HandHeart 
} from 'lucide-react';
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const ServiceCard = ({ title, items, icon: Icon, highlight = false }: { title: string, items: string[], icon: React.ElementType, highlight?: boolean }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -12,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      viewport={{ once: true }}
      className={cn(
        "p-8 rounded-[2.5rem] border transition-all duration-500 h-full flex flex-col group relative overflow-hidden",
        highlight 
          ? "bg-slate-900 text-white border-emerald-500/30 shadow-[0_20px_50px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/20" 
          : "bg-white text-slate-900 border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-500/20"
      )}
    >
      {/* Background Decorative Elements */}
      <div className={cn(
        "absolute top-0 right-0 w-40 h-40 rounded-full -translate-y-1/2 translate-x-1/2 transition-all duration-700 group-hover:scale-150",
        highlight ? "bg-emerald-500/10" : "bg-emerald-500/5"
      )} />
      
      {highlight && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}

      <div className="flex items-center gap-5 mb-8 relative z-10">
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6",
          highlight 
            ? "bg-emerald-500 text-white shadow-[0_10px_20px_rgba(16,185,129,0.3)]" 
            : "bg-emerald-50 text-emerald-600 shadow-sm group-hover:bg-emerald-100"
        )}>
          <Icon size={28} />
        </div>
        <h3 className={cn(
          "text-2xl font-bold leading-tight transition-colors duration-300",
          highlight ? "text-white group-hover:text-emerald-400" : "text-slate-900 group-hover:text-emerald-600"
        )}>{title}</h3>
      </div>

      <ul className="space-y-4 flex-grow relative z-10">
        {items.map((item, i) => (
          <motion.li 
            key={i} 
            initial={false}
            whileHover={{ x: 4 }}
            className={cn(
              "flex items-start gap-3 text-sm group/item p-2 -m-2 rounded-xl transition-all duration-300",
              highlight ? "hover:bg-white/5" : "hover:bg-emerald-50/50"
            )}
          >
            <CheckCircle2 size={18} className={cn(
              "mt-0.5 shrink-0 transition-all duration-300 group-hover/item:scale-125 group-hover/item:text-emerald-400", 
              highlight ? "text-emerald-400" : "text-emerald-500"
            )} />
            <span className={cn(
              "transition-colors duration-300 leading-relaxed",
              highlight ? "text-slate-300 group-hover/item:text-white" : "text-slate-600 group-hover/item:text-slate-900"
            )}>{item}</span>
          </motion.li>
        ))}
      </ul>

      <div className="mt-8 pt-6 border-t border-dashed border-slate-200/10 relative z-10">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "text-sm font-bold flex items-center gap-2 transition-all duration-300 group/btn",
            highlight ? "text-emerald-400 hover:text-emerald-300" : "text-emerald-600 hover:text-emerald-700"
          )}
        >
          <span className="relative">
            Learn more about this service
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover/btn:w-full" />
          </span>
          <ArrowRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default function Services() {
  const incomeTaxServices = [
    "Income Tax Return (ITR) Filing for Individuals, Firms, and Companies",
    "Tax Planning and Tax Saving Advice",
    "Handling Income Tax Notices and Replies",
    "PAN Card Application and Correction",
    "TDS Return Filing and Compliance",
    "Advance Tax Calculation and Guidance"
  ];

  const gstServices = [
    "GST Registration",
    "GST Return Filing (Monthly / Quarterly / Annual)",
    "GST Audit and Compliance",
    "GST Notice Handling",
    "GST Refund Process",
    "GST Advisory for Businesses"
  ];

  const charityServices = [
    "Trust Registration",
    "Society Registration",
    "Section 12A Registration (for tax exemption)",
    "80G Certificate (for donor tax benefit)",
    "NGO Darpan Registration",
    "CSR Funding Documentation Support",
    "FCRA Registration / Renewal (for foreign donations)",
    "Trust Deed Drafting and Legal Documentation",
    "Annual Compliance for Trust / NGO",
    "Charity Commissioner Office Work",
    "Change Report Filing for Trust",
    "Accounts Preparation for NGOs / Trusts",
    "Audit for Trust / Charitable Organizations",
    "Project Reports for Charity Activities",
    "Guidance for Donations and Legal Compliance"
  ];

  const businessServices = [
    "Proprietorship Registration",
    "Partnership Firm Registration",
    "LLP Registration",
    "Private Limited Company Registration",
    "MSME / Udyam Registration",
    "Shop Act License"
  ];

  const otherServices = [
    "Digital Signature Certificate (DSC)",
    "Project Report for Bank Loan",
    "Business Consultancy",
    "Accounting and Bookkeeping",
    "Startup Registration Guidance"
  ];

  return (
    <div className="pb-32 bg-slate-50/50">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 md:py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,#10b981,transparent)]" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-500/20">
              Expert Solutions
            </span>
            <h1 className="text-4xl md:text-7xl font-bold mb-6 md:mb-8 tracking-tight leading-tight">
              Professional <span className="text-emerald-500">Tax & NGO</span> Services
            </h1>
            <p className="text-slate-400 text-base md:text-xl max-w-3xl mx-auto leading-relaxed">
              Comprehensive financial, legal, and compliance solutions with a specialized focus on Charity, NGO, and Trust management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Special Focus Banner */}
      <section className="py-10 md:py-12 bg-emerald-600 text-white px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-4 md:gap-6">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm shrink-0">
              <HandHeart size={32} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Specialized NGO & Trust Support</h2>
              <p className="text-emerald-100 text-sm md:text-base">Empowering social organizations with robust legal and tax frameworks.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-4 justify-center">
            {["NGO Setup", "Compliance", "Tax Benefits", "Legal Support"].map((tag, i) => (
              <span key={i} className="px-3 py-1.5 md:px-4 md:py-2 bg-white/10 rounded-full text-[10px] md:text-sm font-medium backdrop-blur-sm border border-white/20">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Charity / NGO Section - Highlighted */}
          <div className="lg:col-span-2">
            <ServiceCard 
              title="Charity / NGO / Trust Related Services" 
              items={charityServices} 
              icon={Heart} 
              highlight={true} 
            />
          </div>

          <ServiceCard 
            title="Income Tax Services" 
            items={incomeTaxServices} 
            icon={FileCheck} 
          />

          <ServiceCard 
            title="GST Services" 
            items={gstServices} 
            icon={Globe} 
          />

          <ServiceCard 
            title="Business Registration" 
            items={businessServices} 
            icon={Building2} 
          />

          <ServiceCard 
            title="Financial & Legal" 
            items={otherServices} 
            icon={Scale} 
          />
        </div>
      </section>

      {/* Detailed NGO Services Section */}
      <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3">
              <h2 className="text-4xl font-bold mb-6">Specialized <span className="text-emerald-500">NGO & Trust</span> Solutions</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                We provide end-to-end legal and financial support for social organizations. From initial setup to complex foreign donation compliance, our experts ensure your mission stays on track.
              </p>
              <div className="space-y-4">
                {[
                  { title: "NGO / Trust Setup", desc: "Complete registration and legal drafting." },
                  { title: "Charity Compliance", desc: "Annual filings and commissioner office work." },
                  { title: "Donation Tax Benefits", desc: "12A and 80G certifications for tax savings." },
                  { title: "Legal Support", desc: "FCRA, Darpan, and CSR documentation." }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ x: 10, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                    className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 transition-all cursor-default group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm group-hover:text-emerald-400 transition-colors">{item.title}</h4>
                      <p className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {charityServices.map((service, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors group">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 group-hover:scale-150 transition-transform" />
                  <span className="text-sm text-slate-300">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-24 bg-white px-6 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">How We Work</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our systematic approach ensures your compliance is handled with zero stress.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
            {[
              { step: "01", title: "Consultation", desc: "Detailed discussion to identify your specific requirements." },
              { step: "02", title: "Documentation", desc: "We guide you through the necessary paperwork and legal drafts." },
              { step: "03", title: "Processing", desc: "Our experts handle the filing and follow-ups with authorities." },
              { step: "04", title: "Compliance", desc: "Receive your certificates and final reports with full guidance." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center group hover:border-emerald-500 transition-colors">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-bold mx-auto mb-6 shadow-xl group-hover:bg-emerald-600 transition-colors">
                  {item.step}
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 max-w-5xl mx-auto text-center">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to secure your organization's future?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Whether you're starting a new NGO or need help with complex tax compliance, our team is here to guide you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all active:scale-95 flex items-center justify-center gap-2">
                Book a Free Consultation <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all backdrop-blur-sm">
                View Pricing Plans
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

