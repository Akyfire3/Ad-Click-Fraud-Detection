import React, { useState } from 'react';
import { predictService } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';

const Prediction = () => {
  const [formData, setFormData] = useState({
    daily_time_spent: 60,
    age: 30,
    area_income: 50000,
    daily_internet_usage: 180,
    male: 1,
    hour: 12,
    day_of_week: 0,
    month: 1,
    income_usage_ratio: 250,
    time_usage_ratio: 0.3,
    device: 'Mobile',
    browser: 'Chrome'
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await predictService.predictSingle(formData);
      setResult(res.data);
    } catch (err) {
      console.error("Prediction error:", err);
      alert("Error making prediction");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'male' || name === 'age' || name === 'hour' || name === 'day_of_week' || name === 'month' 
        ? parseInt(value) 
        : parseFloat(value)
    }));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold">Fraud Prediction</h1>
        <p className="text-slate-400">Manually input user behavior data to detect fraud</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form Section */}
        <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl border border-slate-700 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <InputField label="Time Spent (min)" name="daily_time_spent" value={formData.daily_time_spent} onChange={handleChange} />
            <InputField label="Age" name="age" type="number" value={formData.age} onChange={handleChange} />
            <InputField label="Area Income ($)" name="area_income" value={formData.area_income} onChange={handleChange} />
            <InputField label="Internet Usage" name="daily_internet_usage" value={formData.daily_internet_usage} onChange={handleChange} />
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase">Gender</label>
              <select 
                name="male" 
                value={formData.male} 
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={1}>Male</option>
                <option value={0}>Female</option>
              </select>
            </div>
            <InputField label="Hour (0-23)" name="hour" type="number" value={formData.hour} onChange={handleChange} />
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase">Device</label>
              <select 
                name="device" 
                value={formData.device} 
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Mobile">Mobile</option>
                <option value="Desktop">Desktop</option>
                <option value="Tablet">Tablet</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase">Browser</label>
              <select 
                name="browser" 
                value={formData.browser} 
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Chrome">Chrome</option>
                <option value="Safari">Safari</option>
                <option value="Firefox">Firefox</option>
                <option value="Edge">Edge</option>
              </select>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Run Prediction Analysis'}
          </button>
        </form>

        {/* Result Section */}
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-slate-500 border-2 border-dashed border-slate-800 rounded-2xl p-12"
              >
                <p>Results will appear here after analysis</p>
              </motion.div>
            ) : (
              <motion.div 
                key={result.is_fraud ? 'fraud' : 'legit'}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-8 rounded-2xl border-2 flex flex-col items-center text-center ${
                  result.is_fraud ? 'bg-red-500/10 border-red-500/50' : 'bg-green-500/10 border-green-500/50'
                }`}
              >
                {result.is_fraud ? (
                  <ShieldAlert size={64} className="text-red-500 mb-4" />
                ) : (
                  <ShieldCheck size={64} className="text-green-500 mb-4" />
                )}
                
                <h2 className="text-3xl font-bold mb-2">
                  {result.is_fraud ? 'Fraud Detected' : 'Legitimate Click'}
                </h2>
                
                <div className="text-lg mb-6">
                  Confidence Score: <span className="font-bold">{(result.probability * 100).toFixed(1)}%</span>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-slate-900/50 p-3 rounded-xl">
                    <div className="text-xs text-slate-400 uppercase">Risk Level</div>
                    <div className={`font-bold ${result.is_fraud ? 'text-red-400' : 'text-green-400'}`}>
                      {result.is_fraud ? 'High' : 'Low'}
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-3 rounded-xl">
                    <div className="text-xs text-slate-400 uppercase">Model Used</div>
                    <div className="font-bold text-blue-400 capitalize">
                      {result.model_used.replace('_', ' ')}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, name, type = "text", value, onChange }) => (
  <div className="space-y-1">
    <label className="text-xs text-slate-400 font-semibold uppercase">{label}</label>
    <input 
      type={type} 
      name={name} 
      value={value} 
      onChange={onChange}
      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

export default Prediction;
