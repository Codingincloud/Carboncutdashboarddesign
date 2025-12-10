import { Car, Utensils, Home } from 'lucide-react';
import { FootprintData } from '../App';

interface InputCardProps {
  footprintData: FootprintData;
  setFootprintData: (data: FootprintData) => void;
}

export function InputCard({ footprintData, setFootprintData }: InputCardProps) {
  const updateTransport = (field: 'carKm' | 'publicTransportKm', value: number) => {
    setFootprintData({
      ...footprintData,
      transport: {
        ...footprintData.transport,
        [field]: value,
      },
    });
  };

  const updateFood = (value: 'meat-heavy' | 'vegetarian' | 'vegan') => {
    setFootprintData({
      ...footprintData,
      food: value,
    });
  };

  const updateHomeEnergy = (value: 'low' | 'medium' | 'high') => {
    setFootprintData({
      ...footprintData,
      homeEnergy: value,
    });
  };

  return (
    <div className="bg-[#2a2a2a] rounded-lg p-6 border border-[#3a3a3a]">
      <h2 className="text-gray-100 mb-6">Activity Tracker</h2>
      
      {/* Transport Section */}
      <div className="mb-6 pb-6 border-b border-[#3a3a3a]">
        <div className="flex items-center gap-2 mb-4">
          <Car className="w-5 h-5 text-[#2d7a3e]" />
          <h3 className="text-gray-200">Transport</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="car-km" className="block text-sm text-gray-400 mb-2">
              Car (km driven)
            </label>
            <input
              id="car-km"
              type="number"
              min="0"
              value={footprintData.transport.carKm}
              onChange={(e) => updateTransport('carKm', parseFloat(e.target.value) || 0)}
              className="w-full bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-[#2d7a3e]"
              placeholder="0"
            />
          </div>
          
          <div>
            <label htmlFor="public-transport-km" className="block text-sm text-gray-400 mb-2">
              Public Transport (km)
            </label>
            <input
              id="public-transport-km"
              type="number"
              min="0"
              value={footprintData.transport.publicTransportKm}
              onChange={(e) => updateTransport('publicTransportKm', parseFloat(e.target.value) || 0)}
              className="w-full bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-[#2d7a3e]"
              placeholder="0"
            />
          </div>
        </div>
      </div>
      
      {/* Food Section */}
      <div className="mb-6 pb-6 border-b border-[#3a3a3a]">
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="w-5 h-5 text-[#2d7a3e]" />
          <h3 className="text-gray-200">Food</h3>
        </div>
        
        <div className="space-y-2">
          {(['meat-heavy', 'vegetarian', 'vegan'] as const).map((option) => (
            <label
              key={option}
              className="flex items-center gap-3 p-3 bg-[#1a1a1a] rounded-lg cursor-pointer hover:bg-[#252525] transition-colors"
            >
              <input
                type="radio"
                name="food"
                value={option}
                checked={footprintData.food === option}
                onChange={() => updateFood(option)}
                className="w-4 h-4 text-[#2d7a3e] focus:ring-[#2d7a3e]"
              />
              <span className="text-gray-300 capitalize">
                {option === 'meat-heavy' ? 'Meat-heavy' : option.charAt(0).toUpperCase() + option.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Home Energy Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Home className="w-5 h-5 text-[#2d7a3e]" />
          <h3 className="text-gray-200">Home Energy</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {(['low', 'medium', 'high'] as const).map((level) => (
            <button
              key={level}
              onClick={() => updateHomeEnergy(level)}
              className={`py-3 px-4 rounded-lg capitalize transition-colors ${
                footprintData.homeEnergy === level
                  ? 'bg-[#2d7a3e] text-white'
                  : 'bg-[#1a1a1a] text-gray-400 hover:bg-[#252525]'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
