import { useState, useEffect } from 'react';
import { InputCard } from './InputCard';
import { ResultsCard } from './ResultsCard';
import { FootprintData } from '../App';
import { LogOut, Sun, Moon, TrendingDown, Users, Award, TreePine, Sparkles, LayoutDashboard, History, Lightbulb, ShoppingCart, Zap, Flame, Trophy } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { calculateTotalEmissions, validateFootprintData } from '../utils/calculations';
import { useTheme } from '../contexts/ThemeContext';
import { AnimatedBackground } from './AnimatedBackground';
import { StatsCounter } from './StatsCounter';
import { AchievementBadge } from './AchievementBadge';
import { HistoryChart } from './HistoryChart';
import { GoalTracker } from './GoalTracker';
import { SmartSuggestions } from './SmartSuggestions';
import { CarbonOffsetMarketplace } from './CarbonOffsetMarketplace';
import { StreakTracker } from './StreakTracker';
import { EnhancedAchievements } from './EnhancedAchievements';
import { Challenges } from './Challenges';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const { theme, toggleTheme } = useTheme();
  const [footprintData, setFootprintData] = useLocalStorage<FootprintData>('carboncut-footprint', {
    transport: {
      carKm: 0,
      publicTransportKm: 0,
    },
    food: '',
    homeEnergy: '',
  });

  const [showResults, setShowResults] = useLocalStorage('carboncut-show-results', false);
  const [totalEmissions, setTotalEmissions] = useLocalStorage('carboncut-total-emissions', 0);
  const [emissionHistory, setEmissionHistory] = useLocalStorage<Array<{date: string, emissions: number}>>('carboncut-history', []);
  const [showStats, setShowStats] = useState(true);
  const [isCalculating, setIsCalculating] = useState(false);
  const [totalCalculations, setTotalCalculations] = useLocalStorage('carboncut-total-calcs', 0);
  const [streakData, setStreakData] = useLocalStorage<{currentStreak: number}>('carboncut-streak', {currentStreak: 0});

  // Global stats (simulated)
  const globalStats = {
    totalUsers: 24567,
    totalCO2Saved: 156789,
    averageFootprint: 12.4,
    treesEquivalent: 8432,
  };

  const handleCalculate = () => {
    // Validate input
    const validation = validateFootprintData(footprintData);
    if (!validation.isValid) {
      validation.errors.forEach(error => {
        toast.error('Validation Error', { description: error });
      });
      return;
    }

    setIsCalculating(true);
    
    // Simulate loading for better UX
    setTimeout(() => {
      // Calculate total using utility function
      const total = calculateTotalEmissions(footprintData);
      setTotalEmissions(total);
      setShowResults(true);
      setTotalCalculations(totalCalculations + 1);

      // Save to history
      const today = new Date().toISOString().split('T')[0];
      const existingEntryIndex = emissionHistory.findIndex(entry => entry.date === today);
      
      if (existingEntryIndex >= 0) {
        // Update existing entry
        const newHistory = [...emissionHistory];
        newHistory[existingEntryIndex] = { date: today, emissions: total };
        setEmissionHistory(newHistory);
      } else {
        // Add new entry
        setEmissionHistory([...emissionHistory, { date: today, emissions: total }].slice(-365)); // Keep last year
      }

      setIsCalculating(false);

      // Show celebration if low footprint
      if (total < 5 && total > 0) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#6ee7b7'],
        });
        toast.success('Amazing! Your carbon footprint is excellent!', {
          description: 'You\'re making a real difference for our planet! 🌍',
        });
      } else if (total > 0) {
        toast.success('Calculation complete!', {
          description: 'Check out your personalized insights below.',
        });
      }
    }, 500);
  };

  // Example data function
  const fillExampleData = () => {
    setFootprintData({
      transport: {
        carKm: 100,
        publicTransportKm: 50,
      },
      food: 'vegetarian',
      homeEnergy: 'medium',
    });
    toast.info('Example data loaded!', {
      description: 'Click Calculate to see realistic results.',
    });
  };

  // Check for achievements
  const achievements = [
    {
      type: 'eco-warrior' as const,
      unlocked: totalEmissions < 8 && totalEmissions > 0,
      description: 'Eco Warrior',
    },
    {
      type: 'carbon-saver' as const,
      unlocked: totalEmissions < 5 && totalEmissions > 0,
      description: 'Carbon Saver',
    },
    {
      type: 'green-champion' as const,
      unlocked: footprintData.food === 'vegan',
      description: 'Green Champion',
    },
    {
      type: 'climate-hero' as const,
      unlocked: totalEmissions < 3 && totalEmissions > 0,
      description: 'Climate Hero',
    },
  ];

  // Calculate comparison
  const comparisonPercentage = totalEmissions > 0 
    ? Math.round(((globalStats.averageFootprint - totalEmissions) / globalStats.averageFootprint) * 100)
    : 0;

  // Calculate trees equivalent
  const treesNeeded = Math.ceil(totalEmissions * 0.06); // Rough estimate: 1 tree absorbs ~16.5kg CO2/year

  // Calculate cost savings
  const costSavings = totalEmissions > 0 
    ? ((globalStats.averageFootprint - totalEmissions) * 0.5).toFixed(2) // Rough estimate
    : '0.00';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'
    }`}>
      <AnimatedBackground />

      {/* Enhanced Header */}
      <header className={`border-b sticky top-0 z-50 backdrop-blur-xl transition-colors ${
        theme === 'dark'
          ? 'bg-gray-950/80 border-emerald-900/20'
          : 'bg-white/80 border-emerald-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/50"
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className={`text-xl bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent`}>
                  CarbonCut Dashboard
                </h1>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Track, Analyze, Reduce
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={onLogout}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white border border-gray-700'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
                }`}
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Global Stats */}
        <AnimatePresence>
          {showStats && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border backdrop-blur-xl ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-emerald-900/20 to-green-900/20 border-emerald-500/20'
                    : 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200'
                }`}
              >
                <Users className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                <p className={`text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  <StatsCounter end={globalStats.totalUsers} />
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Active Users</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border backdrop-blur-xl ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-green-900/20 to-teal-900/20 border-green-500/20'
                    : 'bg-gradient-to-br from-green-50 to-teal-50 border-green-200'
                }`}
              >
                <TrendingDown className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                <p className={`text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  <StatsCounter end={globalStats.totalCO2Saved} suffix=" kg" />
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>CO₂ Saved Globally</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border backdrop-blur-xl ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-teal-900/20 to-cyan-900/20 border-teal-500/20'
                    : 'bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200'
                }`}
              >
                <TreePine className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-teal-400' : 'text-teal-600'}`} />
                <p className={`text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  <StatsCounter end={globalStats.treesEquivalent} />
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Trees Planted Equiv.</p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-2xl border backdrop-blur-xl ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-yellow-900/20 to-amber-900/20 border-yellow-500/20'
                    : 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200'
                }`}
              >
                <Award className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <p className={`text-2xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  <StatsCounter end={globalStats.averageFootprint} decimals={1} suffix=" kg" />
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Global Average</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <Tabs defaultValue="calculator" className="w-full">
          <TabsList className={`inline-flex h-auto w-auto items-center justify-center rounded-xl p-1 mb-6 ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
          }`}>
            <TabsTrigger value="calculator" className="gap-2 px-4 py-2">
              <LayoutDashboard className="w-4 h-4" />
              <span>Calculator</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2 px-4 py-2">
              <History className="w-4 h-4" />
              <span>History</span>
            </TabsTrigger>
            <TabsTrigger value="tips" className="gap-2 px-4 py-2">
              <Lightbulb className="w-4 h-4" />
              <span>Tips</span>
            </TabsTrigger>
            <TabsTrigger value="gamify" className="gap-2 px-4 py-2">
              <Trophy className="w-4 h-4" />
              <span>Gamify</span>
            </TabsTrigger>
            <TabsTrigger value="offset" className="gap-2 px-4 py-2">
              <ShoppingCart className="w-4 h-4" />
              <span>Offset</span>
            </TabsTrigger>
          </TabsList>

          {/* Calculator Tab */}
          <TabsContent value="calculator">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Input */}
              <div className="lg:col-span-1">
                <InputCard 
                  footprintData={footprintData}
                  setFootprintData={setFootprintData}
                />
                
                <div className="mt-6 flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCalculate}
                    disabled={isCalculating}
                    className={`flex-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white py-4 px-6 rounded-xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all font-semibold ${
                      isCalculating ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {isCalculating ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Calculating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          Calculate My Footprint
                        </>
                      )}
                    </span>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={fillExampleData}
                    className={`px-6 py-4 rounded-xl border-2 font-semibold transition-all ${
                      theme === 'dark'
                        ? 'bg-gray-800/50 border-emerald-500/50 text-emerald-400 hover:bg-gray-800 hover:border-emerald-500'
                        : 'bg-white border-emerald-200 text-emerald-600 hover:border-emerald-400'
                    }`}
                    title="Try with example data"
                  >
                    <Zap className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Achievements */}
                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 p-4 rounded-2xl border backdrop-blur-xl ${
                      theme === 'dark'
                        ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20'
                        : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Award className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                      <h3 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Your Achievements</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {achievements.map((achievement) => (
                        <AchievementBadge key={achievement.type} {...achievement} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right Column - Results */}
              <div className="lg:col-span-2 space-y-6">
                <ResultsCard 
                  footprintData={footprintData}
                  showResults={showResults}
                />

                {/* Comparison & Impact */}
                {showResults && totalEmissions > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  >
                    {/* Comparison */}
                    <div className={`p-6 rounded-2xl border backdrop-blur-xl ${
                      theme === 'dark'
                        ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border-blue-500/20'
                        : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
                    }`}>
                      <h4 className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        vs. Global Average
                      </h4>
                      <p className={`text-3xl font-bold mb-1 ${
                        comparisonPercentage > 0 
                          ? theme === 'dark' ? 'text-green-400' : 'text-green-600'
                          : theme === 'dark' ? 'text-red-400' : 'text-red-600'
                      }`}>
                        {comparisonPercentage > 0 ? '↓' : '↑'} {Math.abs(comparisonPercentage)}%
                      </p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                        {comparisonPercentage > 0 ? 'Better than average!' : 'Room for improvement'}
                      </p>
                    </div>

                    {/* Trees */}
                    <div className={`p-6 rounded-2xl border backdrop-blur-xl ${
                      theme === 'dark'
                        ? 'bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/20'
                        : 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'
                    }`}>
                      <h4 className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        Trees to Offset
                      </h4>
                      <p className={`text-3xl font-bold mb-1 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                        {treesNeeded}
                      </p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                        trees needed monthly
                      </p>
                    </div>

                    {/* Savings */}
                    <div className={`p-6 rounded-2xl border backdrop-blur-xl ${
                      theme === 'dark'
                        ? 'bg-gradient-to-br from-amber-900/20 to-yellow-900/20 border-amber-500/20'
                        : 'bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200'
                    }`}>
                      <h4 className={`text-sm mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        Potential Savings
                      </h4>
                      <p className={`text-3xl font-bold mb-1 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`}>
                        ${costSavings}
                      </p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                        per month vs. average
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <div className="space-y-6">
              <HistoryChart currentEmissions={totalEmissions} />
              <GoalTracker currentEmissions={totalEmissions} />
            </div>
          </TabsContent>

          {/* Tips Tab */}
          <TabsContent value="tips">
            <SmartSuggestions footprintData={footprintData} totalEmissions={totalEmissions} />
          </TabsContent>

          {/* Gamify Tab */}
          <TabsContent value="gamify">
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <StreakTracker currentEmissions={totalEmissions} />
                <EnhancedAchievements 
                  totalEmissions={totalEmissions}
                  footprintData={footprintData}
                  streakDays={streakData.currentStreak}
                  totalCalculations={totalCalculations}
                />
              </div>
              <Challenges totalEmissions={totalEmissions} footprintData={footprintData} />
            </div>
          </TabsContent>

          {/* Offset Tab */}
          <TabsContent value="offset">
            <CarbonOffsetMarketplace totalEmissions={totalEmissions} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
