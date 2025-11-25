import React from 'react';
import { PatientProfile, Gender } from '../types';
import { Activity, Heart, Cigarette, AlertCircle, Calculator } from 'lucide-react';

interface InputFormProps {
  profile: PatientProfile;
  setProfile: React.Dispatch<React.SetStateAction<PatientProfile>>;
  onCalculate: () => void;
}

const InputForm: React.FC<InputFormProps> = ({ profile, setProfile, onCalculate }) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setProfile(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? Number(value) : value)
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6 border border-slate-100">
      <div className="flex items-center space-x-2 border-b border-slate-100 pb-4">
        <Activity className="text-blue-600 w-6 h-6" />
        <h2 className="text-xl font-bold text-slate-800">Patient Profile</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <label className="block">
            <span className="text-slate-600 font-medium text-sm">Gender</span>
            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            >
              <option value={Gender.Male}>Male</option>
              <option value={Gender.Female}>Female</option>
            </select>
          </label>

          <label className="block">
            <span className="text-slate-600 font-medium text-sm">Age</span>
            <input
              type="number"
              name="age"
              value={profile.age}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </label>

           <label className="block">
            <span className="text-slate-600 font-medium text-sm">Systolic BP (mmHg)</span>
            <input
              type="number"
              name="sbp"
              value={profile.sbp}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </label>
        </div>

        {/* Lipid Profile */}
        <div className="space-y-4">
          <label className="block">
            <span className="text-slate-600 font-medium text-sm">LDL-C (mg/dL)</span>
            <input
              type="number"
              name="ldl"
              value={profile.ldl}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500 border-l-4 border-l-blue-500"
            />
          </label>

          <label className="block">
            <span className="text-slate-600 font-medium text-sm">HDL-C (mg/dL)</span>
            <input
              type="number"
              name="hdl"
              value={profile.hdl}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </label>

           <label className="block">
            <span className="text-slate-600 font-medium text-sm">Total Cholesterol (mg/dL)</span>
            <input
              type="number"
              name="tc"
              value={profile.tc}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border-slate-200 bg-slate-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500"
            />
          </label>
        </div>
      </div>

      {/* Clinical History Toggles */}
      <div className="pt-4">
        <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center">
          <AlertCircle className="w-4 h-4 mr-2" />
          Clinical Conditions & History
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Toggle label="Diabetes Mellitus (DM)" name="hasDM" checked={profile.hasDM} onChange={handleChange} icon={<span className="text-xl mr-2">🩸</span>} />
          <Toggle label="ASCVD History (Stroke/MI)" name="hasASCVD" checked={profile.hasASCVD} onChange={handleChange} icon={<Heart className="w-5 h-5 mr-2 text-red-500" />} />
          <Toggle label="Chronic Kidney Disease (CKD)" name="hasCKD" checked={profile.hasCKD} onChange={handleChange} icon={<span className="text-xl mr-2">🩺</span>} />
          <Toggle label="Current Smoker" name="isSmoker" checked={profile.isSmoker} onChange={handleChange} icon={<Cigarette className="w-5 h-5 mr-2 text-gray-500" />} />
          <Toggle label="Hypertension" name="hasHypertension" checked={profile.hasHypertension} onChange={handleChange} icon={<span className="text-xl mr-2">🌡️</span>} />
          <Toggle label="Recurrent Events (despite Tx)" name="recurrentEvents" checked={profile.recurrentEvents} onChange={handleChange} description="2+ events within 2 years" />
        </div>
      </div>

      <div className="pt-4">
        <button
          onClick={onCalculate}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform transition hover:-translate-y-0.5 flex items-center justify-center space-x-2"
        >
          <Calculator className="w-5 h-5" />
          <span>Analyze & Calculate Targets</span>
        </button>
      </div>
    </div>
  );
};

const Toggle = ({ label, name, checked, onChange, icon, description }: any) => (
  <label className={`flex items-start space-x-3 p-3 rounded-lg border cursor-pointer transition-all ${checked ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
    <input type="checkbox" name={name} checked={checked} onChange={onChange} className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
    <div className="flex-1">
      <div className="flex items-center">
        {icon}
        <span className={`text-sm font-medium ${checked ? 'text-blue-900' : 'text-slate-700'}`}>{label}</span>
      </div>
      {description && <p className="text-xs text-slate-500 mt-0.5 ml-1">{description}</p>}
    </div>
  </label>
);

export default InputForm;
