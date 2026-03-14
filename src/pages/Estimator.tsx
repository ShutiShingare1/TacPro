import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { 
  Calculator, 
  Info, 
  ArrowRight, 
  DollarSign, 
  TrendingDown,
  AlertCircle
} from 'lucide-react';

export default function Estimator() {
  const [income, setIncome] = useState<number>(60000);
  const [deductions, setDeductions] = useState<number>(13850); // Standard deduction 2024

  // Simple US 2024 Tax Bracket Logic (Single Filer)
  const calculateTax = (taxableIncome: number) => {
    if (taxableIncome <= 0) return 0;
    
    let tax = 0;
    const brackets = [
      { limit: 11600, rate: 0.10 },
      { limit: 47150, rate: 0.12 },
      { limit: 100525, rate: 0.22 },
      { limit: 191950, rate: 0.24 },
      { limit: 243725, rate: 0.32 },
      { limit: 609350, rate: 0.35 },
      { limit: Infinity, rate: 0.37 }
    ];

    let prevLimit = 0;
    for (const bracket of brackets) {
      if (taxableIncome > bracket.limit) {
        tax += (bracket.limit - prevLimit) * bracket.rate;
        prevLimit = bracket.limit;
      } else {
        tax += (taxableIncome - prevLimit) * bracket.rate;
        break;
      }
    }
    return tax;
  };

  const taxableIncome = Math.max(0, income - deductions);
  const estimatedTax = calculateTax(taxableIncome);
  const effectiveRate = income > 0 ? (estimatedTax / income) * 100 : 0;
  const takeHome = income - estimatedTax;

  const chartData = [
    { name: 'Take Home', value: takeHome, color: '#10b981' },
    { name: 'Tax Liability', value: estimatedTax, color: '#ef4444' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Left: Controls */}
        <div className="lg:w-1/2">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Tax Estimator 2026</h1>
            <p className="text-slate-600">Get a quick estimate of your federal tax liability based on the latest 2024-2025 tax brackets.</p>
          </div>

          <div className="space-y-8 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center justify-between">
                <span>Annual Gross Income</span>
                <span className="text-emerald-600 text-lg">${income.toLocaleString()}</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="500000" 
                step="1000"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>$0</span>
                <span>$250k</span>
                <span>$500k+</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-4 flex items-center justify-between">
                <span>Standard & Itemized Deductions</span>
                <span className="text-blue-600 text-lg">${deductions.toLocaleString()}</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="100000" 
                step="500"
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>$0</span>
                <span>$50k</span>
                <span>$100k+</span>
              </div>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3">
              <AlertCircle className="text-amber-600 shrink-0" size={20} />
              <p className="text-xs text-amber-800 leading-relaxed">
                This is a simplified estimate for educational purposes. Actual tax liability depends on filing status, credits, state taxes, and specific financial situations.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:w-1/2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl shadow-slate-900/20 transition-all"
            >
              <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Estimated Tax</div>
              <div className="text-3xl font-bold text-emerald-400">${estimatedTax.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-2">Effective Rate</div>
              <div className="text-3xl font-bold text-slate-900">{effectiveRate.toFixed(1)}%</div>
            </motion.div>
          </div>

          <motion.div 
            whileHover={{ boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
            className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm h-[400px] transition-all"
          >
            <h3 className="font-bold text-slate-900 mb-6">Income Breakdown</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-8 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-xs text-slate-600 font-medium">Take Home</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-xs text-slate-600 font-medium">Tax Liability</span>
              </div>
            </div>
          </motion.div>

          <div className="mt-8">
            <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-95 group">
              Get a Detailed Professional Analysis <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
