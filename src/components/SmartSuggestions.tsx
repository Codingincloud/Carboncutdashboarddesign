import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Lightbulb, Zap, Leaf, CheckCircle, ChevronRight } from 'lucide-react';

interface SmartSuggestionsProps {
  footprintData: any;
  totalEmissions: number;
}

export function SmartSuggestions({ footprintData, totalEmissions }: SmartSuggestionsProps) {
  const { theme } = useTheme();

  const generateSuggestions = () => {
    const suggestions = [];
    
    // Transport suggestions
    const totalTransport = (footprintData.transport.carKm * 0.2) + 
                          (footprintData.transport.publicTransportKm * 0.05);
    
    if (footprintData.transport.carKm > 50) {
      suggestions.push({
        category: 'transport',
        icon: '🚗',
        title: 'Switch to Public Transport',
        description: `You drive ${footprintData.transport.carKm} km/month. Switching to public transport for half your trips could save ${(footprintData.transport.carKm * 0.5 * 0.15).toFixed(1)} kg CO₂/month.`,
        impact: 'High',
        savings: (footprintData.transport.carKm * 0.5 * 0.15).toFixed(1),
      });
    }
    
    if (footprintData.transport.carKm > 0) {
      suggestions.push({
        category: 'transport',
        icon: '🚴',
        title: 'Bike for Short Trips',
        description: 'Consider biking for trips under 5km. This could reduce emissions by 2-3 kg CO₂/month while improving health.',
        impact: 'Medium',
        savings: '2-3',
      });
    }

    if (footprintData.transport.carKm > 100) {
      suggestions.push({
        category: 'transport',
        icon: '🚘',
        title: 'Carpool or Share Rides',
        description: 'Carpooling just twice a week could cut your transport emissions by 20-30%.',
        impact: 'High',
        savings: (totalTransport * 0.25).toFixed(1),
      });
    }

    // Food suggestions
    if (footprintData.food === 'meat-heavy') {
      suggestions.push({
        category: 'food',
        icon: '🥗',
        title: 'Try Meatless Mondays',
        description: 'Reducing meat consumption by 1-2 days per week could save 2-3 kg CO₂/month.',
        impact: 'High',
        savings: '2-3',
      });
      suggestions.push({
        category: 'food',
        icon: '🌱',
        title: 'Choose Chicken Over Beef',
        description: 'Chicken has 80% lower emissions than beef. Switching to poultry could reduce food emissions significantly.',
        impact: 'Medium',
        savings: '3-4',
      });
    }

    if (footprintData.food === 'vegetarian') {
      suggestions.push({
        category: 'food',
        icon: '🥬',
        title: 'Buy Local Produce',
        description: 'Local seasonal vegetables reduce transportation emissions by up to 50%.',
        impact: 'Low',
        savings: '0.5-1',
      });
    }

    // Energy suggestions
    const energyEmissions = {
      'low': 3,
      'medium': 6,
      'high': 12,
    }[footprintData.homeEnergy] || 0;

    if (footprintData.homeEnergy === 'high') {
      suggestions.push({
        category: 'energy',
        icon: '💡',
        title: 'Switch to LED Bulbs',
        description: 'LED bulbs use 75% less energy. Replacing 10 bulbs could save 5-6 kg CO₂/month.',
        impact: 'High',
        savings: '5-6',
      });
      suggestions.push({
        category: 'energy',
        icon: '🌡️',
        title: 'Optimize Thermostat',
        description: 'Lowering heating by 1°C or raising AC by 1°C could save 8-10% on energy emissions.',
        impact: 'High',
        savings: (energyEmissions * 0.1).toFixed(1),
      });
    }

    if (footprintData.homeEnergy === 'medium' || footprintData.homeEnergy === 'high') {
      suggestions.push({
        category: 'energy',
        icon: '🔌',
        title: 'Unplug Vampire Devices',
        description: 'Devices in standby mode consume power. Unplugging them could save 1-2 kg CO₂/month.',
        impact: 'Low',
        savings: '1-2',
      });
      suggestions.push({
        category: 'energy',
        icon: '☀️',
        title: 'Consider Solar Panels',
        description: 'Solar panels could offset 80-100% of your home energy emissions over time.',
        impact: 'Very High',
        savings: (energyEmissions * 0.9).toFixed(1),
      });
    }

    // General suggestions
    if (totalEmissions > 10) {
      suggestions.push({
        category: 'general',
        icon: '📦',
        title: 'Reduce Online Shopping',
        description: 'Each package delivery adds 0.5-1 kg CO₂. Consolidate orders to reduce delivery emissions.',
        impact: 'Low',
        savings: '1-2',
      });
    }

    suggestions.push({
      category: 'general',
      icon: '♻️',
      title: 'Start Composting',
      description: 'Composting organic waste prevents methane emissions from landfills and reduces waste.',
      impact: 'Medium',
      savings: '1-3',
    });

    return suggestions;
  };

  const suggestions = generateSuggestions();

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Very High':
      case 'High':
        return theme === 'dark' ? 'text-emerald-400 bg-emerald-900/30' : 'text-emerald-700 bg-emerald-100';
      case 'Medium':
        return theme === 'dark' ? 'text-yellow-400 bg-yellow-900/30' : 'text-yellow-700 bg-yellow-100';
      case 'Low':
        return theme === 'dark' ? 'text-blue-400 bg-blue-900/30' : 'text-blue-700 bg-blue-100';
      default:
        return theme === 'dark' ? 'text-gray-400 bg-gray-800' : 'text-gray-700 bg-gray-100';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'transport':
        return 'from-blue-500 to-cyan-500';
      case 'food':
        return 'from-green-500 to-emerald-500';
      case 'energy':
        return 'from-yellow-500 to-amber-500';
      default:
        return 'from-purple-500 to-pink-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-6 rounded-2xl border backdrop-blur-xl ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20'
          : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
      }`}
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            AI-Powered Suggestions
          </h3>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Personalized tips to reduce your footprint
          </p>
        </div>
      </div>

      {suggestions.length === 0 ? (
        <div className={`text-center py-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          <Zap className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Calculate your footprint to get personalized suggestions!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700 hover:border-emerald-500/50'
                  : 'bg-white border-gray-200 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${getCategoryColor(suggestion.category)} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {suggestion.icon}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {suggestion.title}
                    </h4>
                    <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${getImpactColor(suggestion.impact)}`}>
                      {suggestion.impact} Impact
                    </span>
                  </div>
                  
                  <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {suggestion.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Leaf className="w-4 h-4 text-emerald-500" />
                      <span className={`text-sm font-medium ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                        Save {suggestion.savings} kg CO₂/month
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`mt-6 p-4 rounded-lg border ${
            theme === 'dark'
              ? 'bg-emerald-900/20 border-emerald-500/30'
              : 'bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'}`}>
                Potential Total Savings
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-emerald-300/70' : 'text-emerald-600'}`}>
                Implementing these suggestions could reduce your emissions by{' '}
                <span className="font-semibold">
                  {suggestions.reduce((sum, s) => {
                    const savings = parseFloat(s.savings.split('-')[0]);
                    return sum + savings;
                  }, 0).toFixed(1)} kg CO₂/month
                </span>
                {' '}or more!
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
