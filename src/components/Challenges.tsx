import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Target, TrendingUp, Users, Medal, Clock } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface Challenge {
  id: string;
  name: string;
  description: string;
  goal: string;
  duration: string;
  reward: number;
  difficulty: 'easy' | 'medium' | 'hard';
  active: boolean;
  completed: boolean;
  progress: number;
  maxProgress: number;
}

interface ChallengesProps {
  totalEmissions: number;
  footprintData: any;
}

export function Challenges({ totalEmissions, footprintData }: ChallengesProps) {
  const { theme } = useTheme();
  const [challenges, setChallenges] = useLocalStorage<Challenge[]>('carboncut-challenges', [
    {
      id: 'zero-car-week',
      name: 'Zero Car Week',
      description: 'Don\'t use your car for 7 days',
      goal: 'Car usage: 0 km',
      duration: '7 days',
      reward: 100,
      difficulty: 'hard',
      active: false,
      completed: false,
      progress: footprintData.transport.carKm === 0 ? 7 : 0,
      maxProgress: 7,
    },
    {
      id: 'vegan-challenge',
      name: 'Vegan Challenge',
      description: 'Try a plant-based diet for a week',
      goal: 'Food: Vegan',
      duration: '7 days',
      reward: 75,
      difficulty: 'medium',
      active: false,
      completed: false,
      progress: footprintData.food === 'vegan' ? 1 : 0,
      maxProgress: 1,
    },
    {
      id: 'low-energy-month',
      name: 'Low Energy Month',
      description: 'Maintain low energy usage for a month',
      goal: 'Energy: Low',
      duration: '30 days',
      reward: 150,
      difficulty: 'hard',
      active: false,
      completed: false,
      progress: footprintData.homeEnergy === 'low' ? 30 : 0,
      maxProgress: 30,
    },
    {
      id: 'public-transport',
      name: 'Public Transport Warrior',
      description: 'Use public transport for all trips this week',
      goal: 'Public transport only',
      duration: '7 days',
      reward: 80,
      difficulty: 'medium',
      active: false,
      completed: false,
      progress: footprintData.transport.carKm === 0 && footprintData.transport.publicTransportKm > 0 ? 7 : 0,
      maxProgress: 7,
    },
    {
      id: 'eco-champion',
      name: 'Eco Champion',
      description: 'Keep total emissions under 5kg for a month',
      goal: 'Emissions < 5kg',
      duration: '30 days',
      reward: 200,
      difficulty: 'hard',
      active: false,
      completed: false,
      progress: totalEmissions < 5 && totalEmissions > 0 ? 30 : 0,
      maxProgress: 30,
    },
    {
      id: 'meatless-monday',
      name: 'Meatless Monday',
      description: 'Go vegetarian or vegan every Monday',
      goal: 'Plant-based diet',
      duration: '4 weeks',
      reward: 50,
      difficulty: 'easy',
      active: false,
      completed: false,
      progress: footprintData.food === 'vegetarian' || footprintData.food === 'vegan' ? 4 : 0,
      maxProgress: 4,
    },
  ]);

  const activeChallenges = challenges.filter(c => c.active && !c.completed);
  const availableChallenges = challenges.filter(c => !c.active && !c.completed);
  const completedChallenges = challenges.filter(c => c.completed);

  const acceptChallenge = (challengeId: string) => {
    setChallenges(challenges.map(c => 
      c.id === challengeId ? { ...c, active: true } : c
    ));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return theme === 'dark' ? 'text-green-400' : 'text-green-600';
      case 'medium': return theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600';
      case 'hard': return theme === 'dark' ? 'text-red-400' : 'text-red-600';
      default: return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const getDifficultyBg = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return theme === 'dark' ? 'bg-green-900/20 border-green-500/30' : 'bg-green-50 border-green-200';
      case 'medium': return theme === 'dark' ? 'bg-yellow-900/20 border-yellow-500/30' : 'bg-yellow-50 border-yellow-200';
      case 'hard': return theme === 'dark' ? 'bg-red-900/20 border-red-500/30' : 'bg-red-50 border-red-200';
      default: return theme === 'dark' ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className={`backdrop-blur-xl rounded-2xl p-6 border ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-emerald-500/20'
        : 'bg-white border-emerald-200'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Challenges
          </h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {completedChallenges.length} completed • {activeChallenges.length} active
          </p>
        </div>
        <Target className={`w-8 h-8 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
      </div>

      {/* Active Challenges */}
      {activeChallenges.length > 0 && (
        <div className="mb-6">
          <h3 className={`text-sm font-bold uppercase mb-3 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
            Active Challenges ({activeChallenges.length})
          </h3>
          <div className="space-y-3">
            {activeChallenges.map((challenge) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-4 rounded-xl border ${getDifficultyBg(challenge.difficulty)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {challenge.name}
                    </h4>
                    <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {challenge.description}
                    </p>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-2 text-xs">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{challenge.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Medal className="w-3 h-3" />
                    <span className={theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}>+{challenge.reward} XP</span>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className={`h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(challenge.progress / challenge.maxProgress) * 100}%` }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
                    />
                  </div>
                  <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                    Progress: {challenge.progress} / {challenge.maxProgress}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Available Challenges */}
      <div>
        <h3 className={`text-sm font-bold uppercase mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Available Challenges ({availableChallenges.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {availableChallenges.map((challenge) => (
            <motion.div
              key={challenge.id}
              whileHover={{ scale: 1.02 }}
              className={`p-4 rounded-xl border ${
                theme === 'dark' ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className={`font-semibold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {challenge.name}
                  </h4>
                  <p className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {challenge.description}
                  </p>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded ${getDifficultyColor(challenge.difficulty)}`}>
                  {challenge.difficulty.toUpperCase()}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-3 text-xs">
                <div className="flex items-center gap-1">
                  <Target className="w-3 h-3" />
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{challenge.goal}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{challenge.duration}</span>
                </div>
              </div>

              <button
                onClick={() => acceptChallenge(challenge.id)}
                className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-emerald-500 to-green-500 text-white text-sm font-semibold hover:shadow-lg transition-all"
              >
                Accept Challenge (+{challenge.reward} XP)
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Completed Challenges */}
      {completedChallenges.length > 0 && (
        <div className="mt-6">
          <h3 className={`text-sm font-bold uppercase mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Completed ({completedChallenges.length})
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {completedChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className={`p-3 rounded-lg border text-center ${
                  theme === 'dark' ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'
                }`}
              >
                <Medal className={`w-5 h-5 mx-auto mb-1 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
                <p className={`text-xs font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {challenge.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
