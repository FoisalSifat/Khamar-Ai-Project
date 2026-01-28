
import { GoogleGenAI, Type } from "@google/genai";
import { AnimalType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLivestockAdvice = async (animal: AnimalType, symptoms: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `একটি ${animal} এর সমস্যা: ${symptoms}। সম্ভাব্য কারণ, প্রাথমিক চিকিৎসা এবং কখন ডাক্তার ডাকতে হবে তা বাংলায় সহজভাবে লিখুন। কোনো ওষুধের ডোজ দেবেন না।`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          causes: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of possible causes in Bengali"
          },
          advice: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of safe first-step advice in Bengali"
          },
          warning: {
            type: Type.STRING,
            description: "Critical warning when to call a vet in Bengali"
          }
        },
        required: ["causes", "advice", "warning"]
      },
      systemInstruction: "You are a professional veterinarian assistant for rural Bangladeshi farmers. Use simple, supportive, and formal Bengali. Never prescribe medicine dosages. Always include the disclaimer 'এই তথ্য ডাক্তারি পরামর্শের বিকল্প নয়' if needed."
    }
  });

  return JSON.parse(response.text || '{}');
};
