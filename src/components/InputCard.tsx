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
    <div className="bg-gradient-to-br from-[#1a3d1a]/30 to-[#0f1810]/30 backdrop-blur-xl border border-[#34d399]/20 rounded-2xl p-6 shadow-xl">
      <h2 className="text-white mb-6">Activity Tracker</h2>
      
      {/* Transport Section */}
      <div className="mb-6 pb-6 border-b border-[#34d399]/10">
        <div className="flex items-center gap-2 mb-4">
          <Car className="w-5 h-5 text-[#34d399]" />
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
              className="w-full bg-[#0a0f0a]/50 border border-[#34d399]/20 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-[#34d399] focus:ring-2 focus:ring-[#34d399]/20 transition-all"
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
              className="w-full bg-[#0a0f0a]/50 border border-[#34d399]/20 rounded-xl px-4 py-3 text-gray-200 focus:outline-none focus:border-[#34d399] focus:ring-2 focus:ring-[#34d399]/20 transition-all"
              placeholder="0"
            />
          </div>
        </div>
      </div>
      
      {/* Food Section */}
      <div className="mb-6 pb-6 border-b border-[#34d399]/10">
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="w-5 h-5 text-[#34d399]" />
          <h3 className="text-gray-200">Food</h3>
        </div>
        
        <div className="space-y-2">
          {(['meat-heavy', 'vegetarian', 'vegan'] as const).map((option) => (
            <label
              key={option}
              className="flex items-center gap-3 p-3 bg-[#0a0f0a]/50 border border-[#34d399]/10 rounded-xl cursor-pointer hover:border-[#34d399]/30 hover:bg-[#0a0f0a] transition-all"
            >
              <input
                type="radio"
                name="food"
                value={option}
                checked={footprintData.food === option}
                onChange={() => updateFood(option)}
                className="w-4 h-4 text-[#34d399] focus:ring-[#34d399]"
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
          <Home className="w-5 h-5 text-[#34d399]" />
          <h3 className="text-gray-200">Home Energy</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {(['low', 'medium', 'high'] as const).map((level) => (
            <button
              key={level}
              onClick={() => updateHomeEnergy(level)}
              className={`py-3 px-4 rounded-xl capitalize transition-all ${
                footprintData.homeEnergy === level
                  ? 'bg-gradient-to-r from-[#34d399] to-[#10b981] text-white shadow-lg shadow-[#34d399]/30'
                  : 'bg-[#0a0f0a]/50 border border-[#34d399]/10 text-gray-400 hover:border-[#34d399]/30 hover:bg-[#0a0f0a]'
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