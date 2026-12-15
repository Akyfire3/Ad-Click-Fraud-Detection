import React, { useState, useEffect } from 'react';
import { analyticsService } from '../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Activity, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [comparison, setComparison] = useState([]);
  const [importance, setImportance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, compRes, impRes] = await Promise.all([
          analyticsService.getStats(),
          analyticsService.getModelComparison(),
          analyticsService.getFeatureImportance()
        ]);
        setStats(statsRes.data);
        setComparison(compRes.data);
        setImportance(impRes.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-12">Loading analytics...</div>;

  const COLORS = ['#3b82f6', '#8b5cf6', '#ef4444', '#10b981', '#f59e0b'];

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        <p className="text-slate-400">Overview of system performance and fraud statistics</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Samples" value={stats?.total_samples} icon={<Activity className="text-blue-400" />} />
        <StatCard title="Fraud Detected" value={stats?.fraud_count} icon={<AlertTriangle className="text-red-400" />} color="text-red-400" />
        <StatCard title="Legitimate Clicks" value={stats?.legit_count} icon={<CheckCircle className="text-green-400" />} color="text-green-400" />
        <StatCard title="Fraud Rate" value={`${stats?.fraud_percentage.toFixed(2)}%`} icon={<TrendingUp className="text-purple-400" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Model Performance Comparison */}
        <div className="glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Model Performance Comparison</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="Model" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="Accuracy" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="F1-Score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Geographic Fraud Distribution */}
        <div className="glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Geographic Fraud Distribution</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.geo_data} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis dataKey="country" type="category" stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                />
                <Bar dataKey="fraud" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Device Breakdown */}
        <div className="glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Device Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.device_data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="total"
                  nameKey="device"
                >
                  {stats?.device_data?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Browser Breakdown */}
        <div className="glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Browser Breakdown</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.browser_data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="total"
                  nameKey="browser"
                >
                  {stats?.browser_data?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Distribution Pie Chart */}
        <div className="glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Fraud Distribution</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Legit', value: stats?.legit_count },
                    { name: 'Fraud', value: stats?.fraud_count }
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Accuracy Leaderboard */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-slate-700">
          <h2 className="text-xl font-bold mb-6">Model Leaderboard</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="pb-4 font-semibold">Model Name</th>
                  <th className="pb-4 font-semibold">Accuracy</th>
                  <th className="pb-4 font-semibold">Precision</th>
                  <th className="pb-4 font-semibold">Recall</th>
                  <th className="pb-4 font-semibold">F1-Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {comparison.sort((a, b) => b.Accuracy - a.Accuracy).map((model, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 font-medium">{model.Model}</td>
                    <td className="py-4">{(model.Accuracy * 100).toFixed(1)}%</td>
                    <td className="py-4">{(model.Precision * 100).toFixed(1)}%</td>
                    <td className="py-4">{(model.Recall * 100).toFixed(1)}%</td>
                    <td className="py-4 text-purple-400 font-bold">{(model['F1-Score'] * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color = "text-white" }) => (
  <div className="glass p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
    <div className="p-3 bg-slate-800 rounded-xl">{icon}</div>
    <div>
      <div className="text-sm text-slate-400">{title}</div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
    </div>
  </div>
);

export default Dashboard;
