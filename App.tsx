import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultsDashboard from './components/ResultsDashboard';
import AdviceSection from './components/AdviceSection';
import { PatientProfile, Gender, RiskAnalysisResult } from './types';
import { calculateRiskProfile } from './services/riskCalculator';
import { HeartPulse } from 'lucide-react';

const App: React.FC = () => {
  const [profile, setProfile] = useState<PatientProfile>({
    age: 55,
    gender: Gender.Male,
    ldl: 145,
    hdl: 45,
    tc: 210,
    sbp: 135,
    hasASCVD: false,
    hasDM: false,
    hasCKD: false,
    isSmoker: false,
    hasHypertension: false,
    hasFamilyHistory: false,
    postACS: false,
    recurrentEvents: false
  });

  const [results, setResults] = useState<RiskAnalysisResult | null>(null);

  const handleCalculate = () => {
    const analysis = calculateRiskProfile(profile);
    setResults(analysis);
    
    // Smooth scroll to results
    setTimeout(() => {
      const element = document.getElementById('results-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-cyan-600">
              LipidGuard AI
            </h1>
          </div>
          <div className="text-xs text-slate-500 hidden sm:block">
            Supports ACC/AHA • ESC • TSLA Guidelines
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-800 text-sm mb-4">
              <strong>Instructions:</strong> Enter the patient's clinical data below. The tool calculates risk stratification based on 2022 Taiwan Lipid Guidelines and compares goals with ESC/AHA standards.
            </div>
            <InputForm 
              profile={profile} 
              setProfile={setProfile} 
              onCalculate={handleCalculate} 
            />
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7 space-y-8" id="results-section">
            {results ? (
              <>
                <ResultsDashboard 
                  results={results} 
                  currentLDL={profile.ldl} 
                />
                <AdviceSection 
                  profile={profile} 
                  riskResult={results} 
                />
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[400px] border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                <HeartPulse className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium">Enter patient data and click Analyze</p>
                <p className="text-sm">Results will appear here</p>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p className="mb-2">© 2024 LipidGuard AI. For Medical Professional Use Only.</p>
          <p className="text-xs opacity-60">This tool is a clinical decision aid and does not replace professional medical judgment. Guidelines based on TSLA 2022, ESC 2021, and ACC/AHA 2018.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
