import { Car, Utensils, Home } from 'lucide-react';
import { FootprintData } from '../App';
import { useTheme } from '../contexts/ThemeContext';

interface InputCardProps {
  footprintData: FootprintData;
  setFootprintData: (data: FootprintData) => void;
}

export function InputCard({ footprintData, setFootprintData }: InputCardProps) {
  const { theme } = useTheme();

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
    <div className={`backdrop-blur-xl rounded-2xl p-6 shadow-xl border transition-colors ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-emerald-500/20'
        : 'bg-white border-emerald-200'
    }`}>
      <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Activity Tracker</h2>
      
      {/* Transport Section */}
      <div className={`mb-6 pb-6 border-b ${theme === 'dark' ? 'border-emerald-500/10' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Car className="w-5 h-5 text-emerald-500" />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Transport</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="car-km" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Car (km driven)
            </label>
            <input
              id="car-km"
              type="number"
              min="0"
              value={footprintData.transport.carKm}
              onChange={(e) => updateTransport('carKm', parseFloat(e.target.value) || 0)}
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                theme === 'dark'
                  ? 'bg-gray-950/50 border-emerald-500/20 text-gray-200 placeholder-gray-500'
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400'
              }`}
              placeholder="0"
            />
          </div>
          
          <div>
            <label htmlFor="public-transport-km" className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Public Transport (km)
            </label>
            <input
              id="public-transport-km"
              type="number"
              min="0"
              value={footprintData.transport.publicTransportKm}
              onChange={(e) => updateTransport('publicTransportKm', parseFloat(e.target.value) || 0)}
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                theme === 'dark'
                  ? 'bg-gray-950/50 border-emerald-500/20 text-gray-200 placeholder-gray-500'
                  : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400'
              }`}
              placeholder="0"
            />
          </div>
        </div>
      </div>
      
      {/* Food Section */}
      <div className={`mb-6 pb-6 border-b ${theme === 'dark' ? 'border-emerald-500/10' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2 mb-4">
          <Utensils className="w-5 h-5 text-emerald-500" />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Food</h3>
        </div>
        
        <div className="space-y-2">
          {(['meat-heavy', 'vegetarian', 'vegan'] as const).map((option) => (
            <label
              key={option}
              className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-gray-950/50 border-emerald-500/10 hover:border-emerald-500/30 hover:bg-gray-950'
                  : 'bg-gray-50 border-gray-300 hover:border-emerald-300 hover:bg-white'
              }`}
            >
              <input
                type="radio"
                name="food"
                value={option}
                checked={footprintData.food === option}
                onChange={() => updateFood(option)}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500"
              />
              <span className={`font-medium ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                {option === 'meat-heavy' ? 'Meat-heavy' : option.charAt(0).toUpperCase() + option.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>
      
      {/* Home Energy Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Home className="w-5 h-5 text-emerald-500" />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Home Energy</h3>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          {(['low', 'medium', 'high'] as const).map((level) => (
            <button
              key={level}
              onClick={() => updateHomeEnergy(level)}
              className={`py-3 px-4 rounded-xl capitalize transition-all ${
                footprintData.homeEnergy === level
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30'
                  : theme === 'dark'
                  ? 'bg-gray-950/50 border border-emerald-500/10 text-gray-400 hover:border-emerald-500/30 hover:bg-gray-950'
                  : 'bg-gray-50 border border-gray-300 text-gray-600 hover:border-emerald-300 hover:bg-white'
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