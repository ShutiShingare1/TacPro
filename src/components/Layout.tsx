import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  ShieldCheck, 
  FileText, 
  User, 
  Phone, 
  Menu, 
  X,
  ChevronRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Zap,
  Clock
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../context/AuthContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Estimator', path: '/estimator' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Dashboard', path: '/dashboard' },
];

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { user, login, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-300 font-sans selection:bg-emerald-100 selection:text-emerald-900",
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-[#FDFDFD] text-slate-900"
    )}>
      {/* Navigation */}
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
          isScrolled ? (isDarkMode ? "bg-slate-900/80 backdrop-blur-md shadow-lg py-3" : "bg-white/80 backdrop-blur-md shadow-sm py-3") : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white group-hover:bg-emerald-700 transition-colors">
              <Calculator size={24} />
            </div>
            <span className={cn(
              "text-xl font-bold tracking-tight",
              isDarkMode ? "text-white" : "text-slate-900"
            )}>
              Tax<span className="text-emerald-600">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1 bg-slate-100/50 dark:bg-slate-800/50 p-1 rounded-full border border-slate-200/50 dark:border-slate-700/50">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 relative group",
                    location.pathname === item.path 
                      ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/20" 
                      : (isDarkMode ? "text-slate-400 hover:text-white hover:bg-slate-800" : "text-slate-600 hover:text-emerald-600 hover:bg-white")
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {location.pathname !== item.path && (
                    <motion.span 
                      layoutId="nav-hover"
                      className="absolute inset-0 bg-emerald-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  )}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={cn(
                  "p-2.5 rounded-full transition-all duration-300 hover:scale-110 active:scale-95",
                  isDarkMode ? "bg-slate-800 text-amber-400 hover:bg-slate-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <Zap size={18} /> : <Clock size={18} />}
              </button>

              {user ? (
                <Link 
                  to="/dashboard"
                  className={cn(
                    "px-6 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95 shadow-lg relative overflow-hidden group",
                    isDarkMode ? "bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-900/20" : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
                  )}
                >
                  <span className="relative z-10">Dashboard</span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Link>
              ) : (
                <div className="flex items-center gap-3">
                  <Link 
                    to="/login"
                    className={cn(
                      "px-4 py-2 text-sm font-bold transition-colors",
                      isDarkMode ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
                    )}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/login"
                    state={{ isRegister: true }}
                    className={cn(
                      "px-6 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95 shadow-lg relative overflow-hidden group",
                      isDarkMode ? "bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-900/20" : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
                    )}
                  >
                    <span className="relative z-10">Sign Up</span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={cn(
              "md:hidden p-2.5 rounded-xl transition-all duration-300",
              isDarkMode ? "text-white bg-slate-800" : "text-slate-900 bg-slate-100"
            )}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className={cn(
                "fixed top-0 right-0 bottom-0 z-50 w-[280px] shadow-2xl md:hidden flex flex-col p-8",
                isDarkMode ? "bg-slate-900" : "bg-white"
              )}
            >
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "p-2 rounded-full",
                    isDarkMode ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-900"
                  )}
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "text-xl font-bold transition-colors block py-2",
                        location.pathname === item.path ? "text-emerald-600" : (isDarkMode ? "text-slate-300" : "text-slate-600")
                      )}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.1 }}
                  className="mt-8"
                >
                  {user ? (
                    <Link 
                      to="/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full bg-emerald-600 text-white py-4 rounded-xl text-center text-lg font-bold shadow-lg shadow-emerald-600/20 block"
                    >
                      Dashboard
                    </Link>
                  ) : (
                    <Link 
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full bg-emerald-600 text-white py-4 rounded-xl text-center text-lg font-bold shadow-lg shadow-emerald-600/20 block"
                    >
                      Client Login
                    </Link>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center text-white">
                <Calculator size={18} />
              </div>
              <span className="text-xl font-bold tracking-tight">TaxPro</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Providing expert tax solutions and financial planning for individuals and businesses worldwide. Accuracy, security, and integrity in every return.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Individual Tax Filing</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Corporate Tax Planning</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">GST/VAT Compliance</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Audit Representation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Resource Center</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex gap-3">
                <Phone size={18} className="text-emerald-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <FileText size={18} className="text-emerald-500 shrink-0" />
                <span>support@taxproportal.com</span>
              </li>
              <li className="flex gap-3">
                <User size={18} className="text-emerald-500 shrink-0" />
                <span>123 Financial Plaza, Suite 400, New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
          <p>© 2026 TaxPro Portal. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/15551234567" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
      >
        <Phone size={28} />
      </a>

      {/* Back to Top Button */}
      <AnimatePresence>
        {isScrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={cn(
              "fixed bottom-24 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-95",
              isDarkMode ? "bg-slate-800 text-white hover:bg-slate-700" : "bg-white text-slate-900 hover:bg-slate-50 border border-slate-100"
            )}
          >
            <ChevronRight size={24} className="-rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
