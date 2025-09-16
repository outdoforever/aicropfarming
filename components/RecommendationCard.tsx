
import React, { useState } from 'react';
import type { CropRecommendation } from '../types';
import { YieldIcon, ProfitIcon, SustainabilityIcon, ChevronDownIcon, BulbIcon } from './IconComponents';

interface RecommendationCardProps {
  recommendation: CropRecommendation;
  index: number;
}

const ScoreBar: React.FC<{ score: number; colorClass: string }> = ({ score, colorClass }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div className={`${colorClass} h-2.5 rounded-full`} style={{ width: `${score}%` }}></div>
  </div>
);

const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSustainabilityColor = (score: number) => {
    if (score > 75) return 'bg-emerald-500';
    if (score > 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  const getSuitabilityColor = (score: number) => {
    if (score > 85) return 'bg-green-600';
    if (score > 70) return 'bg-lime-600';
    return 'bg-amber-500';
  };

  return (
    <div className="bg-white border border-gray-200/80 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-green-300">
      <div className="p-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between">
          <div>
            <div className="flex items-center mb-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-700 font-bold text-lg mr-3">{index + 1}</span>
                <div>
                    <h3 className="text-2xl font-bold font-lexend text-gray-800">{recommendation.cropName}</h3>
                    <p className="text-sm text-gray-500 italic">{recommendation.scientificName}</p>
                </div>
            </div>
          </div>
          <div className="mt-4 md:mt-0 md:ml-6 text-right flex-shrink-0">
             <p className="text-sm font-medium text-gray-500 mb-1">Suitability</p>
             <div className="flex items-center justify-end gap-2">
                <span className="text-3xl font-bold font-lexend text-green-600">{recommendation.suitabilityScore}</span>
                <span className="text-lg font-semibold text-gray-400">/100</span>
             </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                <YieldIcon className="w-7 h-7 mb-2 text-green-500" />
                <p className="text-sm font-medium text-gray-500">Yield Forecast</p>
                <p className="text-lg font-semibold text-gray-800">{recommendation.yieldForecast}</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                <ProfitIcon className="w-7 h-7 mb-2 text-green-500" />
                <p className="text-sm font-medium text-gray-500">Profit Margin</p>
                <p className="text-lg font-semibold text-gray-800">{recommendation.profitMargin}</p>
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg">
                <SustainabilityIcon className="w-7 h-7 mb-2 text-green-500" />
                <p className="text-sm font-medium text-gray-500 mb-1">Sustainability</p>
                <ScoreBar score={recommendation.sustainabilityScore} colorClass={getSustainabilityColor(recommendation.sustainabilityScore)} />
            </div>
        </div>
        
        <div className="mt-6">
            <p className="text-gray-600 text-sm leading-relaxed">{recommendation.reasoning}</p>
        </div>
      </div>
      
      <div className={`bg-green-50/50 px-5 transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-96 py-5' : 'max-h-0 py-0'} overflow-hidden`}>
        <h4 className="font-semibold text-gray-700 flex items-center mb-3"><BulbIcon className="w-5 h-5 mr-2 text-yellow-500"/> Planting Tips</h4>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
          {recommendation.plantingTips.map(tip => <li key={tip}>{tip}</li>)}
        </ul>
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-center py-2 bg-gray-100 text-sm font-semibold text-gray-600 hover:bg-gray-200 transition flex items-center justify-center"
      >
        {isExpanded ? 'Show Less' : 'Show Planting Tips'}
        <ChevronDownIcon className={`w-5 h-5 ml-1 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
};

export default RecommendationCard;
