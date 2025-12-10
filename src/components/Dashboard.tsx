import { useState } from 'react';
import { Header } from './Header';
import { InputCard } from './InputCard';
import { ResultsCard } from './ResultsCard';
import { FootprintData } from '../App';
import { LogOut } from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [footprintData, setFootprintData] = useState<FootprintData>({
    transport: {
      carKm: 0,
      publicTransportKm: 0,
    },
    food: '',
    homeEnergy: '',
  });

  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f0a] via-[#0f1810] to-[#0a0f0a]">
      {/* Enhanced Header */}
      <header className="border-b border-[#1a3d1a] bg-[#0a0f0a]/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl bg-gradient-to-r from-[#34d399] to-[#10b981] bg-clip-text text-transparent">
                CarbonCut
              </h1>
              <p className="text-sm text-gray-400 mt-1">Track your carbon footprint</p>
            </div>
            
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-[#1a3d1a]/50 border border-[#34d399]/20 text-gray-300 hover:text-white hover:border-[#34d399]/50 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <InputCard 
              footprintData={footprintData}
              setFootprintData={setFootprintData}
            />
            
            <button
              onClick={handleCalculate}
              className="w-full mt-6 bg-gradient-to-r from-[#34d399] to-[#10b981] text-white py-4 px-6 rounded-xl hover:shadow-lg hover:shadow-[#34d399]/50 transition-all"
            >
              Calculate & Get AI Insights
            </button>
          </div>
          
          <div>
            <ResultsCard 
              footprintData={footprintData}
              showResults={showResults}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
