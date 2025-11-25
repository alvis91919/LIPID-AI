import { PatientProfile, RiskAnalysisResult, GuidelineTarget } from '../types';

export const calculateRiskProfile = (profile: PatientProfile): RiskAnalysisResult => {
  let riskCategory = "Low Risk";
  let notes: string[] = [];

  // 1. Determine Risk Category (Simplified Heuristic based on major guidelines)
  
  // Extreme Risk (Taiwan / some emerging guidelines)
  if (profile.hasASCVD && (profile.hasDM || profile.recurrentEvents)) {
    riskCategory = "Extreme Risk";
    notes.push("Patient has ASCVD combined with high-risk comorbidities or recurrent events.");
  } 
  // Very High Risk
  else if (
    profile.hasASCVD || 
    (profile.hasDM && (profile.hasCKD || profile.isSmoker || profile.hasHypertension)) || // DM with target organ damage or major risk factor
    profile.hasCKD // Severe CKD often places here
  ) {
    riskCategory = "Very High Risk";
    notes.push("Documented ASCVD, or DM with target organ damage/major risk factors, or severe CKD.");
  }
  // High Risk
  else if (
    (profile.hasDM && profile.age > 40) || // Most DM patients > 40
    profile.ldl >= 190 || // Severe primary hypercholesterolemia
    (profile.hasCKD && !profile.hasASCVD) // Moderate CKD
  ) {
    riskCategory = "High Risk";
    notes.push("Diabetes without organ damage, or LDL > 190 mg/dL, or moderate CKD.");
  }
  // Moderate Risk (Calculated typically via scores, simplified here)
  else if (profile.hasHypertension || profile.isSmoker || profile.age > 65) {
    riskCategory = "Moderate Risk";
    notes.push("Presence of risk factors without established disease.");
  }
  
  // 2. Map Risk to Guideline Targets
  
  const targets: GuidelineTarget[] = [];

  // ESC 2019/2021 (Europe)
  let escTarget = 116;
  if (riskCategory === "Extreme Risk") escTarget = 40; // Emerging evidence, ESC mostly says <55 but suggests lower for recurrent
  else if (riskCategory === "Very High Risk") escTarget = 55;
  else if (riskCategory === "High Risk") escTarget = 70;
  else if (riskCategory === "Moderate Risk") escTarget = 100;

  targets.push({
    name: "ESC Guidelines (2021)",
    region: "EU",
    targetLDL: escTarget,
    description: `Goal for ${riskCategory} patients.`,
    color: "#3b82f6" // blue-500
  });

  // ACC/AHA (USA)
  let accTarget = 100; // General primary prevention often doesn't have a hard "goal" but thresholds, treating < 100 is common.
  if (riskCategory === "Extreme Risk" || riskCategory === "Very High Risk") accTarget = 70; // High intensity statin goal
  if (riskCategory === "Very High Risk" && profile.hasASCVD) accTarget = 55; // 2018 guideline update for very high risk

  targets.push({
    name: "ACC/AHA Guidelines",
    region: "US",
    targetLDL: accTarget,
    description: riskCategory.includes("High") || riskCategory.includes("Extreme") ? "High intensity statin therapy target." : "Primary prevention goal.",
    color: "#ef4444" // red-500
  });

  // Taiwan TSLA (2022)
  let twTarget = 116;
  if (riskCategory === "Extreme Risk") twTarget = 30; // TSLA 2022 special category
  else if (riskCategory === "Very High Risk") twTarget = 55;
  else if (riskCategory === "High Risk") twTarget = 70;
  else if (riskCategory === "Moderate Risk") twTarget = 100;

  targets.push({
    name: "Taiwan TSLA (2022)",
    region: "TW",
    targetLDL: twTarget,
    description: riskCategory === "Extreme Risk" ? "Intensive lipid lowering for acute/recurrent events." : `Standard target for ${riskCategory}.`,
    color: "#10b981" // emerald-500
  });

  // Taiwan NHI Payment Criteria (Approximate for Statin/Ezetimibe)
  let nhiTarget = 190; // Default usually requires high LDL to start
  if (profile.hasASCVD) nhiTarget = 100; // Or 70 depending on specific drug combinations, simplified to 100 for "Start Treatment/Payment"
  else if (profile.hasDM) nhiTarget = 100;
  else if (riskCategory === "High Risk") nhiTarget = 130;
  
  targets.push({
    name: "Taiwan NHI Payment Threshold",
    region: "TW",
    targetLDL: nhiTarget,
    description: "Typical LDL level required to qualify for statin reimbursement (simplified).",
    color: "#f59e0b" // amber-500
  });

  return {
    riskCategory,
    calculatedTargets: targets,
    notes
  };
};
