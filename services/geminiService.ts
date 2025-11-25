import { GoogleGenAI } from "@google/genai";
import { PatientProfile, RiskAnalysisResult } from '../types';

export const generateMedicalAdvice = async (profile: PatientProfile, riskResult: RiskAnalysisResult): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are an expert cardiologist and lipidologist. 
    Based on the following patient profile, provide personalized medical advice.
    
    Patient Data:
    - Age: ${profile.age}
    - Gender: ${profile.gender}
    - Current LDL: ${profile.ldl} mg/dL
    - Comorbidities: ${profile.hasDM ? 'Diabetes, ' : ''}${profile.hasCKD ? 'CKD, ' : ''}${profile.hasASCVD ? 'ASCVD History, ' : ''}${profile.isSmoker ? 'Smoker, ' : ''}
    
    Risk Analysis:
    - Category: ${riskResult.riskCategory}
    
    Please provide the response in Markdown format with the following sections:
    1. **Clinical Interpretation**: Briefly explain what their risk category means for their long-term health.
    2. **Lifestyle Modifications**: Actionable advice on smoking, weight, and activity.
    3. **Dietary Recommendations**: Specific foods to eat and avoid (mention DASH or Mediterranean if applicable, or specific Taiwanese diet adjustments).
    4. **Why It Matters**: A motivational sentence on why hitting the LDL target is crucial for this specific patient.

    Keep the tone professional, empathetic, and encouraging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Unable to generate advice at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please check your network or API key.";
  }
};
