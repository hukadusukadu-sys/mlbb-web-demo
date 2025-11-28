import { GoogleGenAI, Type, Schema } from "@google/genai";
import { HeroData, HeroRole } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey });

const heroSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    title: { type: Type.STRING },
    role: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    specialty: { type: Type.STRING },
    lane: { type: Type.STRING },
    price: {
      type: Type.OBJECT,
      properties: {
        battlePoints: { type: Type.NUMBER },
        diamonds: { type: Type.NUMBER }
      }
    },
    loreShort: { type: Type.STRING },
    skills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          description: { type: Type.STRING },
          cooldown: { type: Type.STRING }
        }
      }
    },
    recommendedBuild: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    counters: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    counteredBy: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    tips: { type: Type.STRING }
  },
  required: ["name", "role", "skills", "recommendedBuild", "counteredBy"]
};

export const fetchHeroData = async (heroName: string): Promise<HeroData> => {
  if (!apiKey) throw new Error("API Key missing");

  const prompt = `
    Provide detailed game data for the Mobile Legends: Bang Bang hero "${heroName}".
    Ensure the data is accurate to the current meta. 
    If the hero does not exist, return generic placeholder data but indicate in the 'tips' field that the hero was not found.
    For 'role', use values like 'Mage', 'Tank', 'Fighter', 'Assassin', 'Marksman', 'Support'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: heroSchema,
        temperature: 0.3, // Low temperature for factual data
      }
    });

    const text = response.text;
    if (!text) throw new Error("No data returned");
    
    const data = JSON.parse(text);
    
    // Normalize role strings to Enums if possible, simplified here
    return data as HeroData;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const getStrategyAdvice = async (question: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a Mythical Glory ranked Mobile Legends: Bang Bang coach. Answer this question briefly and effectively: ${question}`,
    });

    return response.text || "I couldn't generate advice at this moment.";
  } catch (error) {
    console.error("Gemini Strategy Error:", error);
    return "Connection error. Please check your API key.";
  }
};

export const generateRandomHeroName = async (): Promise<string[]> => {
    // Helper to populate the initial list if empty
    // Simulating a quick fetch of popular heroes
    return ["Layla", "Tigreal", "Fanny", "Gusion", "Nana", "Chou", "Saber", "Miya"];
};
