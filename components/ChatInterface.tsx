
import React, { useState, useCallback } from 'react';
import type { CropRecommendation, UserInputs } from '../types';
import { getCropRecommendations } from '../services/geminiService';
import RecommendationCard from './RecommendationCard';
import Spinner from './Spinner';
import { LocationIcon, PhIcon, MoistureIcon, MarketIcon } from './IconComponents';

const ChatInterface: React.FC = () => {
  const [inputs, setInputs] = useState<UserInputs>({
    location: 'Central Valley, California',
    soilPH: 6.5,
    soilMoisture: 'Medium',
    marketPreference: 'Local',
  });
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: name === 'soilPH' ? parseFloat(value) : value }));
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getCropRecommendations(inputs);
      setRecommendations(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [inputs]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-xl font-semibold font-lexend text-gray-700 mb-6 text-center">Enter Your Farm's Details</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="flex items-start space-x-4">
            <LocationIcon className="w-7 h-7 text-green-600 mt-2 flex-shrink-0" />
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={inputs.location}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                placeholder="e.g., Napa Valley, California"
              />
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <PhIcon className="w-7 h-7 text-green-600 mt-2 flex-shrink-0" />
            <div>
                <label htmlFor="soilPH" className="block text-sm font-medium text-gray-700 mb-1">Soil pH ({inputs.soilPH.toFixed(1)})</label>
                <input
                    type="range"
                    id="soilPH"
                    name="soilPH"
                    min="4"
                    max="9"
                    step="0.1"
                    value={inputs.soilPH}
                    onChange={handleInputChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <MoistureIcon className="w-7 h-7 text-green-600 mt-2 flex-shrink-0" />
            <div>
              <label htmlFor="soilMoisture" className="block text-sm font-medium text-gray-700 mb-1">Soil Moisture</label>
              <select
                id="soilMoisture"
                name="soilMoisture"
                value={inputs.soilMoisture}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <MarketIcon className="w-7 h-7 text-green-600 mt-2 flex-shrink-0" />
            <div>
              <label htmlFor="marketPreference" className="block text-sm font-medium text-gray-700 mb-1">Market Preference</label>
              <select
                id="marketPreference"
                name="marketPreference"
                value={inputs.marketPreference}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
              >
                <option>Local</option>
                <option>Export</option>
                <option>Both</option>
              </select>
            </div>
          </div>
          
          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? 'Analyzing...' : 'Get Recommendations'}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-10">
        {isLoading && <Spinner />}
        {error && <p className="text-center text-red-600 bg-red-100 p-4 rounded-lg">{error}</p>}
        {!isLoading && !error && recommendations.length === 0 && (
          <div className="text-center text-gray-500 p-8 bg-white/60 rounded-2xl">
            <h3 className="text-lg font-semibold">Ready for your crop recommendations?</h3>
            <p className="mt-2">Fill in the details above and let our AI find the best crops for your land.</p>
          </div>
        )}
        {recommendations.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-lexend text-gray-800 text-center mb-4">Top Crop Recommendations</h2>
            {recommendations.map((rec, index) => (
              <RecommendationCard key={rec.cropName} recommendation={rec} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;
