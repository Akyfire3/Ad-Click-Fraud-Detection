import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LayoutDashboard, MousePointer2, FileUp, Home, ShieldAlert } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Prediction from './pages/Prediction';
import BulkUpload from './pages/BulkUpload';
import Landing from './pages/Landing';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f172a] text-white flex">
        {/* Sidebar */}
        <nav className="w-64 bg-[#1e293b] border-r border-slate-700 flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <ShieldAlert className="text-blue-500 w-8 h-8" />
            <span className="text-xl font-bold tracking-tight">FraudGuard</span>
          </div>
          
          <div className="flex-1 px-4 py-6 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <Home size={20} />
              <span>Home</span>
            </Link>
            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            <Link to="/predict" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <MousePointer2 size={20} />
              <span>Predict</span>
            </Link>
            <Link to="/bulk" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <FileUp size={20} />
              <span>Bulk Prediction</span>
            </Link>
          </div>
          
          <div className="p-6 border-t border-slate-700">
            <div className="text-xs text-slate-400 uppercase font-semibold mb-2">Academic Project</div>
            <div className="text-sm">v1.0.0</div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/predict" element={<Prediction />} />
            <Route path="/bulk" element={<BulkUpload />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
