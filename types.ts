
export interface CropRecommendation {
  cropName: string;
  scientificName: string;
  suitabilityScore: number;
  yieldForecast: string;
  profitMargin: string;
  sustainabilityScore: number;
  reasoning: string;
  plantingTips: string[];
}

export interface UserInputs {
  location: string;
  soilPH: number;
  soilMoisture: string;
  marketPreference: string;
}
