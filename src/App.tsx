import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsCard } from './components/ResultsCard';

export interface FootprintData {
  transport: {
    carKm: number;
    publicTransportKm: number;
  };
  food: 'meat-heavy' | 'vegetarian' | 'vegan' | '';
  homeEnergy: 'low' | 'medium' | 'high' | '';
}

export default function App() {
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
    <div className="min-h-screen bg-[#1a1a1a]">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <InputCard 
              footprintData={footprintData}
              setFootprintData={setFootprintData}
            />
            
            <button
              onClick={handleCalculate}
              className="w-full mt-6 bg-[#2d7a3e] hover:bg-[#246632] text-white py-4 px-6 rounded-lg transition-colors duration-200"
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
