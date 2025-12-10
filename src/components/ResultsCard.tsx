import { FootprintData } from '../App';
import { Leaf, AlertCircle, TrendingUp, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';

interface ResultsCardProps {
  footprintData: FootprintData;
  showResults: boolean;
}

export function ResultsCard({ footprintData, showResults }: ResultsCardProps) {
  const { theme } = useTheme();
  
  if (!showResults) {
    return (
      <div className={`backdrop-blur-xl rounded-2xl p-6 shadow-xl h-full flex items-center justify-center border transition-colors ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-emerald-500/20'
          : 'bg-white border-emerald-200'
      }`}>
        <div className="text-center">
          <Leaf className={`w-12 h-12 mx-auto mb-3 opacity-50 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <h2 className={`mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>My Daily Footprint &amp; Analysis</h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>Enter your activities and click calculate to see your carbon footprint</p>
        </div>
      </div>
    );
  }

  // Calculate carbon footprint with exact formulas
  const carEmissions = footprintData.transport.carKm * 0.2; // kg CO2 per km
  const publicTransportEmissions = footprintData.transport.publicTransportKm * 0.05; // kg CO2 per km
  const transportTotal = carEmissions + publicTransportEmissions;
  
  const foodEmissions = {
    'meat-heavy': 7,
    'vegetarian': 3,
    'vegan': 1,
    '': 0,
  }[footprintData.food] || 0;
  
  const energyEmissions = {
    'low': 3,
    'medium': 6,
    'high': 12,
    '': 0,
  }[footprintData.homeEnergy] || 0;
  
  const totalEmissions = transportTotal + foodEmissions + energyEmissions;
  
  // Determine impact rating
  const getImpactRating = (total: number) => {
    if (total < 5) {
      return { label: 'Low Impact', color: '#2d7a3e', bgColor: 'bg-[#2d7a3e]' };
    } else if (total <= 15) {
      return { label: 'Moderate Impact', color: '#d97706', bgColor: 'bg-[#d97706]' };
    } else {
      return { label: 'High Impact', color: '#dc2626', bgColor: 'bg-[#dc2626]' };
    }
  };
  
  const impactRating = getImpactRating(totalEmissions);
  
  // Find highest emitting category
  const categories = [
    { name: 'Transport', value: transportTotal },
    { name: 'Food', value: foodEmissions },
    { name: 'Home Energy', value: energyEmissions },
  ];
  
  const highestCategory = categories.reduce((prev, current) => 
    current.value > prev.value ? current : prev
  );
  
  // Generate AI insights based on highest category
  const getAIInsights = () => {
    const insights = [];
    
    if (highestCategory.name === 'Transport' && transportTotal > 0) {
      const potentialReduction = ((transportTotal / totalEmissions) * 30).toFixed(0);
      insights.push(`Try biking or carpooling 3 days this week to cut emissions by ${potentialReduction}%.`);
      insights.push('Consider using public transport more often - it emits 75% less CO₂ than driving.');
      insights.push('Plan combined trips to reduce overall distance traveled.');
    } else if (highestCategory.name === 'Food' && foodEmissions > 0) {
      insights.push("Implement a 'Meatless Monday' and choose local produce to reduce your food impact.");
      insights.push('Reducing meat consumption by just one day per week can save 5-7 kg CO₂ monthly.');
      insights.push('Buy seasonal and locally-sourced foods to minimize transportation emissions.');
    } else if (highestCategory.name === 'Home Energy' && energyEmissions > 0) {
      insights.push('Switch to LED bulbs and unplug chargers when not in use to lower your energy consumption.');
      insights.push('Adjust your thermostat by 2°C to reduce heating/cooling emissions by up to 10%.');
      insights.push('Use cold water for laundry when possible - it can save up to 90% of energy used.');
    } else {
      // Default insights if all are zero or equal
      insights.push('Great start! Enter your daily activities to get personalized insights.');
      insights.push('Small changes in transport, food, and energy can make a big difference.');
      insights.push('Track your footprint regularly to identify improvement opportunities.');
    }
    
    return insights;
  };
  
  const aiInsights = getAIInsights();
  
  // Prepare data for bar chart
  const chartData = [
    { name: 'Transport', value: transportTotal, color: '#3b82f6' },
    { name: 'Food', value: foodEmissions, color: '#f59e0b' },
    { name: 'Home Energy', value: energyEmissions, color: '#8b5cf6' },
  ];

  return (
    <div className={`backdrop-blur-xl rounded-2xl p-6 shadow-xl border transition-colors ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-emerald-500/20'
        : 'bg-white border-emerald-200'
    }`}>
      <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>My Daily Footprint &amp; Analysis</h2>
      
      {/* Total Emissions with Impact Rating */}
      <div className={`border rounded-xl p-6 mb-6 ${
        theme === 'dark'
          ? 'bg-gray-950/50 border-emerald-500/20'
          : 'bg-gray-50 border-gray-300'
      }`}>
        <div className="text-center">
          <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Daily Emissions</p>
          <p className={`text-4xl mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{totalEmissions.toFixed(2)} kg</p>
          <p className={`text-xs mb-4 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>CO₂ equivalent</p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: impactRating.color + '20' }}>
            <div className={`w-2 h-2 rounded-full ${impactRating.bgColor}`}></div>
            <span className="text-sm" style={{ color: impactRating.color }}>{impactRating.label}</span>
          </div>
        </div>
      </div>
      
      {/* Bar Chart Breakdown */}
      <div className="mb-6">
        <h3 className={`text-sm font-semibold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>Emissions Breakdown</h3>
        <div className={`border rounded-xl p-4 ${
          theme === 'dark'
            ? 'bg-gray-950/50 border-emerald-500/10'
            : 'bg-gray-50 border-gray-300'
        }`}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke={theme === 'dark' ? '#34d399' : '#d1d5db'} 
                strokeOpacity={theme === 'dark' ? 0.1 : 0.3} 
              />
              <XAxis 
                dataKey="name" 
                tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                stroke={theme === 'dark' ? '#34d399' : '#d1d5db'}
                strokeOpacity={theme === 'dark' ? 0.2 : 0.5}
              />
              <YAxis 
                tick={{ fill: theme === 'dark' ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                stroke={theme === 'dark' ? '#34d399' : '#d1d5db'}
                strokeOpacity={theme === 'dark' ? 0.2 : 0.5}
                label={{ 
                  value: 'kg CO₂e', 
                  angle: -90, 
                  position: 'insideLeft', 
                  fill: theme === 'dark' ? '#9ca3af' : '#6b7280', 
                  fontSize: 12 
                }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: theme === 'dark' ? '#0a0f0a' : '#ffffff', 
                  border: theme === 'dark' ? '1px solid #34d399' : '1px solid #d1d5db',
                  borderRadius: '8px',
                  color: theme === 'dark' ? '#e5e7eb' : '#111827'
                }}
                formatter={(value) => [`${value} kg`, 'Emissions']}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Detailed Breakdown */}
      <div className="space-y-3 mb-6">
        <h3 className={`text-sm font-semibold mb-3 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>Detailed Breakdown</h3>
        
        <div className={`flex justify-between items-center p-3 border rounded-xl ${
          theme === 'dark'
            ? 'bg-gray-950/50 border-emerald-500/10'
            : 'bg-gray-50 border-gray-300'
        }`}>
          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Transport</span>
          <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-900'}>{transportTotal.toFixed(2)} kg</span>
        </div>
        
        <div className={`flex justify-between items-center p-3 border rounded-xl ${
          theme === 'dark'
            ? 'bg-gray-950/50 border-emerald-500/10'
            : 'bg-gray-50 border-gray-300'
        }`}>
          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Food</span>
          <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-900'}>{foodEmissions.toFixed(2)} kg</span>
        </div>
        
        <div className={`flex justify-between items-center p-3 border rounded-xl ${
          theme === 'dark'
            ? 'bg-gray-950/50 border-emerald-500/10'
            : 'bg-gray-50 border-gray-300'
        }`}>
          <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Home Energy</span>
          <span className={theme === 'dark' ? 'text-gray-200' : 'text-gray-900'}>{energyEmissions.toFixed(2)} kg</span>
        </div>
      </div>
      
      {/* Personalized AI Insights */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-emerald-500" />
          <h3 className={`text-sm font-semibold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>Personalized AI Insights</h3>
        </div>
        <div className={`border rounded-xl p-4 ${
          theme === 'dark'
            ? 'bg-gray-950/50 border-emerald-500/10'
            : 'bg-gray-50 border-gray-300'
        }`}>
          <ul className="space-y-3">
            {aiInsights.map((insight, index) => (
              <li key={index} className={`flex gap-3 text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
                <span className="text-emerald-500 flex-shrink-0 font-bold">•</span>
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}