import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText,
  ShieldCheck,
  FileUp, 
  History, 
  Settings, 
  LogOut,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  ArrowRight,
  User,
  Mail,
  Bell,
  Lock,
  Trash2,
  Plus
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth, OperationType, handleFirestoreError } from '../context/AuthContext';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { user, userProfile, loading: authLoading, logout } = useAuth();
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!user) return;

    const path = `users/${user.uid}/documents`;
    const q = query(collection(db, path), orderBy('uploadedAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDocuments(docs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [user]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setIsUploading(true);
    const path = `users/${user.uid}/documents`;

    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      await addDoc(collection(db, path), {
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        type: file.type,
        status: 'pending',
        uploadedAt: serverTimestamp(),
        url: '#' // In a real app, this would be the Firebase Storage URL
      });
      
      // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsUploading(false);
    }
  };

  if (authLoading) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-500 font-medium">Loading your dashboard...</p>
    </div>
  );

  if (!user) return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 px-6 text-center">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
        <Lock size={40} />
      </div>
      <div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Access Restricted</h2>
        <p className="text-slate-500 max-w-xs mx-auto">Please login to access your secure tax dashboard and document vault.</p>
      </div>
      <button 
        onClick={() => window.location.href = '/login'}
        className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
      >
        Go to Login
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        className="hidden" 
        accept=".pdf,.jpg,.png,.zip"
      />

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="lg:w-72 shrink-0">
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm sticky top-24">
            <div className="flex items-center gap-4 mb-10 px-2">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg shadow-emerald-200">
                {userProfile?.displayName?.charAt(0) || 'U'}
              </div>
              <div className="overflow-hidden">
                <div className="font-bold text-slate-900 truncate">{userProfile?.displayName || 'User'}</div>
                <div className="text-xs text-slate-400 capitalize flex items-center gap-1">
                  <ShieldCheck size={12} className="text-emerald-500" />
                  {userProfile?.role || 'Client'} Account
                </div>
              </div>
            </div>

            <nav className="space-y-1">
              {[
                { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
                { id: 'vault', label: 'Document Vault', icon: <FileUp size={18} /> },
                { id: 'history', label: 'Filing History', icon: <History size={18} /> },
                { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group",
                    activeTab === item.id 
                      ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <span className={cn(
                    "transition-colors",
                    activeTab === item.id ? "text-emerald-400" : "group-hover:text-emerald-600"
                  )}>
                    {item.icon}
                  </span>
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  )}
                </button>
              ))}
              
              <div className="pt-8 mt-8 border-t border-slate-50">
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all group"
                >
                  <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                  Logout
                </button>
              </div>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
                  <div className="text-sm text-slate-400 font-medium">
                    Welcome back, <span className="text-slate-900">{userProfile?.displayName?.split(' ')[0]}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                      <FileText size={20} />
                    </div>
                    <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Total Documents</div>
                    <div className="text-3xl font-bold text-slate-900">{documents.length}</div>
                    <div className="mt-4 flex items-center gap-2 text-xs text-emerald-600 font-bold">
                      <Plus size={14} />
                      <span>{documents.filter(d => d.status === 'pending').length} Pending Review</span>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                      <ShieldCheck size={20} />
                    </div>
                    <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Account Status</div>
                    <div className="text-3xl font-bold text-slate-900 capitalize">{userProfile?.role || 'Client'}</div>
                    <div className="mt-4 flex items-center gap-2 text-xs text-blue-600 font-bold">
                      <CheckCircle2 size={14} />
                      <span>Verified Profile</span>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                      <Clock size={20} />
                    </div>
                    <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Last Upload</div>
                    <div className="text-3xl font-bold text-slate-900">
                      {documents[0]?.uploadedAt?.toDate ? documents[0].uploadedAt.toDate().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'}
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-xs text-purple-600 font-bold truncate">
                      <History size={14} />
                      <span>{documents[0]?.name || 'No recent activity'}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="font-bold text-xl text-slate-900">Recent Activity</h3>
                    <button 
                      onClick={() => setActiveTab('vault')}
                      className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                    >
                      View All <ArrowRight size={14} />
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    {documents.length > 0 ? documents.slice(0, 5).map((doc, i) => (
                      <motion.div 
                        key={doc.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex gap-4 items-center">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                            <FileText size={18} />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm">{doc.name}</div>
                            <div className="text-xs text-slate-400">Document Uploaded • {doc.size}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-bold text-slate-900">
                            {doc.uploadedAt?.toDate ? doc.uploadedAt.toDate().toLocaleDateString() : 'Just now'}
                          </div>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">
                            {doc.status}
                          </div>
                        </div>
                      </motion.div>
                    )) : (
                      <div className="py-12 text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                          <History size={32} />
                        </div>
                        <p className="text-slate-400 text-sm">No recent activity found.</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'vault' && (
              <motion.div 
                key="vault"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Document Vault</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage and store your tax documents securely.</p>
                  </div>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="bg-emerald-600 text-white px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-95 disabled:opacity-50 disabled:scale-100"
                  >
                    {isUploading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <FileUp size={18} />
                    )}
                    {isUploading ? 'Uploading...' : 'Upload New'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {documents.length > 0 ? documents.map((doc, i) => (
                    <motion.div 
                      key={doc.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:border-emerald-200 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all">
                          <FileText size={28} />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm truncate max-w-[150px]">{doc.name}</div>
                          <div className="text-xs text-slate-400 font-medium">{doc.size} • {doc.uploadedAt?.toDate ? doc.uploadedAt.toDate().toLocaleDateString() : 'Just now'}</div>
                          <div className={cn(
                            "inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mt-2",
                            doc.status === 'pending' ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                          )}>
                            {doc.status}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                          <Download size={20} />
                        </button>
                        <button className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </motion.div>
                  )) : (
                    <div className="col-span-2 py-20 text-center bg-slate-50/50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 shadow-sm">
                        <FileUp size={40} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Your vault is empty</h3>
                      <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8">Start by uploading your first tax document or financial statement.</p>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="text-emerald-600 font-bold hover:underline flex items-center gap-2 mx-auto"
                      >
                        <Plus size={18} /> Browse Files
                      </button>
                    </div>
                  )}
                </div>

                {documents.length > 0 && (
                  <div className="bg-emerald-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-xl shadow-emerald-100">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="max-w-md text-center md:text-left">
                        <h3 className="text-2xl font-bold mb-2">Need help with your documents?</h3>
                        <p className="text-emerald-100 text-sm">Our tax experts are available 24/7 to help you organize and review your filings.</p>
                      </div>
                      <button className="bg-white text-emerald-600 px-8 py-3.5 rounded-2xl font-bold hover:bg-emerald-50 transition-all shrink-0">
                        Chat with an Expert
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div 
                key="history"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Filing History</h2>
                    <p className="text-slate-500 text-sm mt-1">Review your past tax returns and compliance status.</p>
                  </div>
                </div>

                <div className="bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
                  <div className="w-24 h-24 bg-slate-50 text-slate-200 rounded-full flex items-center justify-center mx-auto mb-8">
                    <History size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">No Filing History Yet</h3>
                  <p className="text-slate-500 max-w-sm mx-auto mb-10">Once you complete your first filing with TaxPro, all your records will be stored here for easy access.</p>
                  <button 
                    onClick={() => setActiveTab('vault')}
                    className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 mx-auto"
                  >
                    Start Your First Filing <ArrowRight size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-8 bg-blue-50 border border-blue-100 rounded-[2rem] flex gap-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                      <AlertCircle size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-2">Upcoming Deadlines</h4>
                      <p className="text-blue-800/70 text-sm leading-relaxed">The federal tax filing deadline is April 15th, 2026. Ensure all documents are uploaded by April 1st for guaranteed processing.</p>
                    </div>
                  </div>
                  <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[2rem] flex gap-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-emerald-900 mb-2">Compliance Status</h4>
                      <p className="text-emerald-800/70 text-sm leading-relaxed">Your account is currently in good standing. No outstanding notices or compliance issues detected.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div 
                key="settings"
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900">Account Settings</h2>
                    <p className="text-slate-500 text-sm mt-1">Manage your profile, security, and notification preferences.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <h3 className="font-bold text-lg text-slate-900 mb-8 flex items-center gap-2">
                        <User size={20} className="text-emerald-600" /> Personal Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                          <div className="p-4 bg-slate-50 rounded-xl text-slate-900 font-medium border border-slate-100">
                            {userProfile?.displayName || 'Not set'}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                          <div className="p-4 bg-slate-50 rounded-xl text-slate-900 font-medium border border-slate-100">
                            {userProfile?.email || 'Not set'}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account Role</label>
                          <div className="p-4 bg-slate-50 rounded-xl text-slate-900 font-medium border border-slate-100 capitalize">
                            {userProfile?.role || 'Client'}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Member Since</label>
                          <div className="p-4 bg-slate-50 rounded-xl text-slate-900 font-medium border border-slate-100">
                            {user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}
                          </div>
                        </div>
                      </div>
                      <button className="mt-8 text-emerald-600 font-bold text-sm hover:underline">Edit Profile Details</button>
                    </div>

                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                      <h3 className="font-bold text-lg text-slate-900 mb-8 flex items-center gap-2">
                        <Bell size={20} className="text-blue-600" /> Notifications
                      </h3>
                      <div className="space-y-4">
                        {[
                          { label: 'Email Notifications', desc: 'Receive updates about your filing status via email.', checked: true },
                          { label: 'Security Alerts', desc: 'Get notified about new logins and security changes.', checked: true },
                          { label: 'Marketing Updates', desc: 'Receive tips and news about tax saving strategies.', checked: false },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                            <div>
                              <div className="font-bold text-slate-900 text-sm">{item.label}</div>
                              <div className="text-xs text-slate-500">{item.desc}</div>
                            </div>
                            <div className={cn(
                              "w-12 h-6 rounded-full p-1 transition-colors cursor-pointer",
                              item.checked ? "bg-emerald-500" : "bg-slate-200"
                            )}>
                              <div className={cn(
                                "w-4 h-4 bg-white rounded-full transition-transform",
                                item.checked ? "translate-x-6" : "translate-x-0"
                              )} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-200">
                      <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <ShieldCheck size={20} className="text-emerald-400" /> Security
                      </h3>
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-emerald-400">
                            <Lock size={18} />
                          </div>
                          <div>
                            <div className="text-sm font-bold">Two-Factor Auth</div>
                            <div className="text-xs text-slate-400">Highly Recommended</div>
                          </div>
                          <button className="ml-auto text-xs font-bold text-emerald-400 hover:underline">Enable</button>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-blue-400">
                            <History size={18} />
                          </div>
                          <div>
                            <div className="text-sm font-bold">Login History</div>
                            <div className="text-xs text-slate-400">Last login: Today</div>
                          </div>
                          <button className="ml-auto text-xs font-bold text-blue-400 hover:underline">View</button>
                        </div>
                      </div>
                      <button className="w-full mt-10 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all">
                        Change Password
                      </button>
                    </div>

                    <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100">
                      <h3 className="font-bold text-lg text-red-900 mb-2">Danger Zone</h3>
                      <p className="text-red-800/70 text-xs mb-6 leading-relaxed">Once you delete your account, there is no going back. Please be certain.</p>
                      <button className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-red-100">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
