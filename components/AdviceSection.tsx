import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateMedicalAdvice } from '../services/geminiService';
import { PatientProfile, RiskAnalysisResult } from '../types';
import { Sparkles, Loader2, Stethoscope } from 'lucide-react';

interface AdviceSectionProps {
  profile: PatientProfile;
  riskResult: RiskAnalysisResult;
}

const AdviceSection: React.FC<AdviceSectionProps> = ({ profile, riskResult }) => {
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateMedicalAdvice(profile, riskResult);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-blue-900 rounded-2xl shadow-xl p-6 md:p-8 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-3 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-300" />
          <h2 className="text-xl font-bold">AI Personalized Lipid Management Plan</h2>
        </div>

        {!advice && (
          <div className="text-center py-8">
            <p className="text-blue-100 mb-6 max-w-lg mx-auto">
              Get customized lifestyle, diet, and exercise recommendations based on the Taiwan Society of Lipids & Atherosclerosis and international guidelines.
            </p>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white text-blue-900 hover:bg-blue-50 font-bold py-3 px-8 rounded-full shadow-lg transition-all transform hover:scale-105 disabled:opacity-70 disabled:scale-100 flex items-center justify-center mx-auto space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  <span>Consulting AI Specialist...</span>
                </>
              ) : (
                <>
                  <Stethoscope className="w-5 h-5" />
                  <span>Generate Recommendations</span>
                </>
              )}
            </button>
          </div>
        )}

        {advice && (
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 animate-fade-in">
             <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown>{advice}</ReactMarkdown>
             </div>
             <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setAdvice(null)}
                  className="text-xs text-blue-200 hover:text-white underline"
                >
                  Clear and Ask Again
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdviceSection;
