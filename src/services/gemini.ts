
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeDecision(decision: string, type: AnalysisType) {
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are "The Tiebreaker", a professional decision-making consultant. 
    Your goal is to provide objective, insightful, and structured analysis for any decision provided by the user.
    
    Analysis Types:
    - pros_cons: A list of advantages and disadvantages.
    - comparison: A table comparing multiple options mentioned in the decision.
    - swot: Strengths, Weaknesses, Opportunities, and Threats analysis.
    
    Always provide a "verdict" which is a gentle recommendation or a final thought to help the user decide.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      summary: { type: Type.STRING },
      type: { type: Type.STRING },
      verdict: { type: Type.STRING },
      data: {
        type: Type.OBJECT,
        properties: {
          // For pros_cons
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          // For swot
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
          threats: { type: Type.ARRAY, items: { type: Type.STRING } },
          // For comparison
          headers: { type: Type.ARRAY, items: { type: Type.STRING } },
          rows: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                feature: { type: Type.STRING }
              },
              additionalProperties: { type: Type.STRING }
            }
          }
        }
      }
    },
    required: ["title", "summary", "type", "data", "verdict"]
  };

  const prompt = `Analyze this decision: "${decision}" using the ${type} format.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema
    }
  });

  return JSON.parse(response.text);
}
