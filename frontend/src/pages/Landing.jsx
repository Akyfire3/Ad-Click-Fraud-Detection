import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart3, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] overflow-x-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[20%] -right-[10%] w-[35%] h-[35%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="p-12 max-w-7xl mx-auto relative">
        <header className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6"
          >
            Next-Gen Fraud Protection
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl font-extrabold mb-8 tracking-tighter leading-tight"
          >
            Stop Click Fraud <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent animate-gradient">
              With AI Intelligence
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Protect your advertising budget from bots and malicious actors using our advanced enterprise-grade detection system.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12 flex justify-center gap-6"
          >
            <Link to="/dashboard" className="px-10 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20">
              Launch Dashboard
            </Link>
            <Link to="/predict" className="px-10 py-4 glass hover:bg-white/10 rounded-2xl font-bold transition-all border border-white/10">
              Try Prediction
            </Link>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          <FeatureCard 
            icon={<ShieldCheck className="text-blue-400" size={32} />}
            title="Advanced ML"
            description="Ensemble learning models including XGBoost and LightGBM for superior accuracy."
          />
          <FeatureCard 
            icon={<Zap className="text-indigo-400" size={32} />}
            title="Real-time Detection"
            description="Classification results in milliseconds using optimized FastAPI backend."
          />
          <FeatureCard 
            icon={<BarChart3 className="text-purple-400" size={32} />}
            title="Rich Analytics"
            description="Deep dive into fraud patterns with interactive geographic and device visualizations."
          />
          <FeatureCard 
            icon={<Lock className="text-pink-400" size={32} />}
            title="Batch Processing"
            description="Analyze thousands of clicks simultaneously with our bulk CSV processing engine."
          />
        </div>

        <section className="mt-32 glass p-16 rounded-[40px] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-8 tracking-tight">Enterprise-Grade <br />Protection</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Our system uses a multi-layered approach to identify fraud, looking at behavioral patterns, device fingerprints, and geographic anomalies.
              </p>
              <div className="space-y-6">
                <CheckItem text="Automated feature engineering" />
                <CheckItem text="Support for large-scale CSV datasets" />
                <CheckItem text="Interactive model comparison leaderboard" />
                <CheckItem text="Confidence scoring for every prediction" />
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-800/50 aspect-square rounded-3xl border border-white/5 flex items-center justify-center relative z-10">
                <ShieldCheck size={160} className="text-blue-500/30" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full m-12"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const CheckItem = ({ text }) => (
  <div className="flex items-center gap-4">
    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
      <ShieldCheck size={14} />
    </div>
    <span className="text-slate-300 font-medium">{text}</span>
  </div>
);

const FeatureCard = ({ icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-8 rounded-2xl border border-slate-700"
  >
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

export default Landing;
