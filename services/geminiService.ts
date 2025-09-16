
import { GoogleGenAI, Type } from "@google/genai";
import type { UserInputs, CropRecommendation } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const recommendationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      cropName: { type: Type.STRING, description: "Common name of the recommended crop." },
      scientificName: { type: Type.STRING, description: "Scientific name of the crop." },
      suitabilityScore: { type: Type.NUMBER, description: "A score from 1 to 100 indicating how suitable the crop is for the given conditions." },
      yieldForecast: { type: Type.STRING, description: "Estimated yield per acre or hectare (e.g., '3-4 tons/acre')." },
      profitMargin: { type: Type.STRING, description: "Estimated profit margin percentage or range (e.g., '25-35%')." },
      sustainabilityScore: { type: Type.NUMBER, description: "A score from 1 to 100 on how sustainable this crop is (water usage, soil health impact)." },
      reasoning: { type: Type.STRING, description: "A detailed explanation of why this crop is recommended, considering all inputs." },
      plantingTips: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "A list of actionable, concise tips for planting and growing this crop."
      },
    },
    required: ["cropName", "scientificName", "suitabilityScore", "yieldForecast", "profitMargin", "sustainabilityScore", "reasoning", "plantingTips"],
  },
};

export const getCropRecommendations = async (inputs: UserInputs): Promise<CropRecommendation[]> => {
  const prompt = `
    Act as an expert agronomist and agricultural economist. Based on the following data, provide the top 3 most suitable crop recommendations.

    Farmer's Input Data:
    - Location: ${inputs.location} (Consider general climate, soil types, and common pests for this region)
    - Soil pH: ${inputs.soilPH}
    - Soil Moisture Level: ${inputs.soilMoisture}
    - Market Preference: ${inputs.marketPreference} (Focus on crops profitable for this market type)

    Analyze these factors to generate detailed, actionable, and data-driven recommendations. For each crop, provide a suitability score, yield forecast, estimated profit margin, a sustainability score, a clear rationale, and practical planting tips.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    const recommendations: CropRecommendation[] = JSON.parse(jsonText);
    
    // Sort by suitability score descending
    return recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

  } catch (error) {
    console.error("Error fetching crop recommendations:", error);
    throw new Error("Failed to get recommendations from the AI. Please check your inputs and try again.");
  }
};
