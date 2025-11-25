import React from 'react';
import { RiskAnalysisResult, PatientProfile } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { ShieldCheck, TrendingDown, Info } from 'lucide-react';

interface ResultsDashboardProps {
  results: RiskAnalysisResult;
  currentLDL: number;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ results, currentLDL }) => {
  const chartData = [
    { name: 'Current', ldl: currentLDL, color: currentLDL > 100 ? '#ef4444' : '#3b82f6', type: 'current' },
    ...results.calculatedTargets.map(t => ({
      name: t.name.split(' ')[0] + (t.region === 'TW' ? ' (TW)' : ''), // Shorten name
      fullName: t.name,
      ldl: t.targetLDL,
      color: t.color,
      type: 'goal',
      description: t.description
    }))
  ];

  return (
    <div className="space-y-6">
      {/* Risk Category Card */}
      <div className={`rounded-2xl p-6 text-white shadow-lg ${
        results.riskCategory.includes("Extreme") ? "bg-gradient-to-r from-red-800 to-red-600" :
        results.riskCategory.includes("Very High") ? "bg-gradient-to-r from-red-600 to-orange-600" :
        results.riskCategory.includes("High") ? "bg-gradient-to-r from-orange-500 to-amber-500" :
        "bg-gradient-to-r from-blue-500 to-cyan-500"
      }`}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-blue-100 font-medium mb-1">Risk Classification</p>
            <h2 className="text-3xl font-bold">{results.riskCategory}</h2>
          </div>
          <ShieldCheck className="w-10 h-10 text-white opacity-80" />
        </div>
        <div className="mt-4 bg-white/10 rounded-lg p-3 backdrop-blur-sm">
          <ul className="list-disc list-inside text-sm text-white/90 space-y-1">
            {results.notes.map((note, idx) => <li key={idx}>{note}</li>)}
          </ul>
        </div>
      </div>

      {/* Targets Chart */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
          <TrendingDown className="w-5 h-5 mr-2 text-blue-600" />
          LDL-C Goals Comparison
        </h3>
        
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis label={{ value: 'mg/dL', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8' } }} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <ReferenceLine y={currentLDL} stroke="#94a3b8" strokeDasharray="3 3" />
              <Bar dataKey="ldl" radius={[4, 4, 0, 0]} barSize={50}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Details */}
        <div className="mt-6 space-y-3">
          {results.calculatedTargets.map((target, idx) => (
            <div key={idx} className="flex items-start p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="w-3 h-3 rounded-full mt-1.5 mr-3 flex-shrink-0" style={{ backgroundColor: target.color }} />
              <div>
                <div className="flex items-center justify-between w-full">
                  <span className="font-semibold text-slate-800">{target.name}</span>
                  <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-100">{target.targetLDL} <span className="text-xs font-normal text-slate-500">mg/dL</span></span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{target.description}</p>
                <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                   <div 
                      className="h-2 rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${Math.min((currentLDL / target.targetLDL) * 100, 100)}%`,
                        backgroundColor: currentLDL <= target.targetLDL ? '#10b981' : '#f59e0b'
                      }}
                   />
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Current: {currentLDL}</span>
                  <span>Gap: {Math.max(0, currentLDL - target.targetLDL)} mg/dL</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
