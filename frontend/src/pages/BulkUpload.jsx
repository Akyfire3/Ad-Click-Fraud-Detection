import React, { useState } from 'react';
import { predictService } from '../services/api';
import { FileUp, Download, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const BulkUpload = () => {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await predictService.predictBulk(formData);
      setResults(res.data);
    } catch (err) {
      console.error("Bulk upload error:", err);
      alert("Error processing CSV file");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + Object.keys(results[0]).join(",") + "\n"
      + results.map(row => Object.values(row).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "fraud_prediction_report.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Bulk Fraud Analysis</h1>
        <p className="text-slate-400">Upload a CSV file for batch prediction and reporting</p>
      </header>

      <div className="glass p-12 rounded-2xl border-2 border-dashed border-slate-700 flex flex-col items-center text-center">
        <FileUp size={48} className="text-blue-500 mb-4" />
        <h3 className="text-xl font-bold mb-2">Select Dataset File</h3>
        <p className="text-slate-400 mb-6 max-w-sm">
          Ensure your CSV file contains columns: Daily Time Spent on Site, Age, Area Income, Daily Internet Usage, Male, Timestamp, Device, and Browser.
        </p>
        
        <input 
          type="file" 
          id="csv-upload" 
          className="hidden" 
          accept=".csv"
          onChange={handleFileChange}
        />
        <div className="flex gap-4">
          <label 
            htmlFor="csv-upload" 
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors border border-slate-600"
          >
            {file ? file.name : 'Choose CSV File'}
          </label>
          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold transition-all flex items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Start Batch Process'}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Analysis Results ({results.length} rows)</h2>
            <button 
              onClick={downloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-bold transition-colors"
            >
              <Download size={18} />
              Download Report
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryBox 
              title="Fraudulent Clicks" 
              count={results.filter(r => r.is_fraud).length} 
              icon={<AlertCircle className="text-red-400" />}
              color="text-red-400"
            />
            <SummaryBox 
              title="Legitimate Clicks" 
              count={results.filter(r => !r.is_fraud).length} 
              icon={<CheckCircle className="text-green-400" />}
              color="text-green-400"
            />
            <SummaryBox 
              title="Avg Confidence" 
              count={`${(results.reduce((acc, r) => acc + r.probability, 0) / results.length * 100).toFixed(1)}%`} 
              icon={<FileUp className="text-blue-400" />}
              color="text-blue-400"
            />
          </div>

          <div className="glass rounded-2xl border border-slate-700 overflow-hidden">
            <div className="overflow-x-auto max-h-96">
              <table className="w-full text-left">
                <thead className="sticky top-0 bg-slate-900 shadow-xl">
                  <tr className="text-slate-400 border-b border-slate-700">
                    <th className="p-4">Row</th>
                    <th className="p-4">Prediction</th>
                    <th className="p-4">Probability</th>
                    <th className="p-4">Device</th>
                    <th className="p-4">Browser</th>
                    <th className="p-4">Age</th>
                    <th className="p-4">Income</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {results.slice(0, 100).map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/50">
                      <td className="p-4 text-slate-500">#{idx + 1}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          row.is_fraud ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {row.is_fraud ? 'FRAUD' : 'LEGIT'}
                        </span>
                      </td>
                      <td className="p-4">{(row.probability * 100).toFixed(1)}%</td>
                      <td className="p-4 text-sm text-slate-300">{row.Device}</td>
                      <td className="p-4 text-sm text-slate-300">{row.Browser}</td>
                      <td className="p-4">{row.Age}</td>
                      <td className="p-4">${row['Area Income']?.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {results.length > 100 && (
                <div className="p-4 text-center text-slate-500 italic">
                  Showing first 100 results. Download report for full analysis.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const SummaryBox = ({ title, count, icon, color }) => (
  <div className="glass p-6 rounded-2xl border border-slate-700 flex items-center gap-4">
    <div className="p-3 bg-slate-800 rounded-xl">{icon}</div>
    <div>
      <div className="text-sm text-slate-400">{title}</div>
      <div className={`text-2xl font-bold ${color}`}>{count}</div>
    </div>
  </div>
);

export default BulkUpload;
