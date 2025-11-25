export enum Gender {
  Male = 'Male',
  Female = 'Female',
}

export enum RiskFactorStatus {
  Yes = 'Yes',
  No = 'No',
}

export interface PatientProfile {
  age: number;
  gender: Gender;
  ldl: number; // mg/dL
  hdl: number; // mg/dL
  tc: number; // Total Cholesterol mg/dL
  sbp: number; // Systolic BP
  hasASCVD: boolean; // Atherosclerotic Cardiovascular Disease history
  hasDM: boolean; // Diabetes Mellitus
  hasCKD: boolean; // Chronic Kidney Disease (Stage 3-5)
  isSmoker: boolean;
  hasHypertension: boolean;
  hasFamilyHistory: boolean; // Premature CVD
  postACS: boolean; // Recent Acute Coronary Syndrome (< 12 months)
  recurrentEvents: boolean; // Recurrent ASCVD events despite treatment
}

export interface GuidelineTarget {
  name: string;
  region: 'US' | 'EU' | 'TW' | 'General';
  targetLDL: number;
  description: string;
  color: string;
}

export interface RiskAnalysisResult {
  riskCategory: string; // e.g., "Very High Risk"
  calculatedTargets: GuidelineTarget[];
  notes: string[];
}
