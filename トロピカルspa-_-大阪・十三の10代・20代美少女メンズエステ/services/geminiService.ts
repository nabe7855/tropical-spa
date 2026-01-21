
import { GoogleGenAI, Type } from "@google/genai";
import { THERAPISTS } from "../constants";

export const getAIRecommendation = async (userPreference: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const therapistData = THERAPISTS.map(t => ({
    name: t.name,
    age: t.age,
    tags: t.tags,
    comment: t.comment
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `あなたは大阪・十三のメンズエステ「トロピカルSPA」のコンシェルジュです。
ユーザーの要望: "${userPreference}"
在籍セラピスト情報: ${JSON.stringify(therapistData)}

上記の要望に最も合うセラピストを1名提案し、その理由を南国リゾートの雰囲気たっぷりに説明してください。
回答はJSON形式で返してください。`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          therapistName: { type: Type.STRING },
          reason: { type: Type.STRING },
          message: { type: Type.STRING }
        },
        required: ["therapistName", "reason", "message"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return null;
  }
};
