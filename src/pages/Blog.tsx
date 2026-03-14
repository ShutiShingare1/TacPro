import { motion } from 'motion/react';
import { 
  Search, 
  Calendar, 
  User, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const posts = [
  {
    title: "Top 10 Tax-Saving Tips for 2026",
    excerpt: "Discover the latest deductions and credits you can claim to maximize your tax savings this year.",
    category: "Tax Tips",
    author: "Sarah Jenkins",
    date: "Mar 10, 2026",
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Understanding the New Corporate Tax Laws",
    excerpt: "A comprehensive guide for small business owners navigating the recent changes in corporate taxation.",
    category: "Corporate",
    author: "Michael Chen",
    date: "Mar 05, 2026",
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "How to Prepare for a Tax Audit",
    excerpt: "Stay calm and organized. Here's exactly what you need to do if the IRS contacts you for an audit.",
    category: "Audit",
    author: "David Henderson",
    date: "Feb 28, 2026",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "The Future of Digital Currency and Taxes",
    excerpt: "How crypto assets are being taxed in 2026 and what you need to report to stay compliant.",
    category: "Crypto",
    author: "Elena Rodriguez",
    date: "Feb 20, 2026",
    img: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Blog() {
  return (
    <div className="pb-32">
      {/* Header */}
      <section className="py-20 px-6 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">Resource Center</h1>
            <p className="text-slate-600 text-lg">Expert insights, tax-saving strategies, and the latest financial news to keep you informed.</p>
          </div>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search articles..."
              className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <Link to="#" className="group">
          <div className="relative rounded-[3rem] overflow-hidden aspect-[21/9] mb-12 shadow-2xl">
            <img 
              src={posts[0].img} 
              alt={posts[0].title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-12 left-12 right-12 text-white">
              <div className="bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-6">Featured Article</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl">{posts[0].title}</h2>
              <div className="flex items-center gap-6 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <User size={16} /> {posts[0].author}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} /> {posts[0].date}
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.slice(1).map((post, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link to="#">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] mb-6 shadow-sm">
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-3">{post.category}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">{post.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <div className="text-slate-900 font-bold text-sm flex items-center gap-1">
                    Read More <ChevronRight size={16} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Stay ahead of the tax season.</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto relative z-10">Get the latest tax tips and financial insights delivered straight to your inbox every month.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto relative z-10">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
            />
            <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-95">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
