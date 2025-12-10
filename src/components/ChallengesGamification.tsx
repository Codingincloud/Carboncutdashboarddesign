import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Flame, Target, Clock, Trophy, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Progress } from './ui/progress';

export function ChallengesGamification() {
  const { theme } = useTheme();
  const [streak, setStreak] = useState(7);
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);

  const weekChallenges = [
    {
      id: 'no-car-monday',
      title: 'No Car Monday',
      description: 'Avoid using your car for the entire Monday',
      reward: 50,
      progress: 100,
      completed: true,
      icon: '🚗',
      difficulty: 'easy',
    },
    {
      id: 'vegetarian-week',
      title: 'Vegetarian Week',
      description: 'Go vegetarian for 7 consecutive days',
      reward: 150,
      progress: 71,
      completed: false,
      icon: '🥗',
      difficulty: 'medium',
    },
    {
      id: 'zero-waste',
      title: 'Zero Waste Weekend',
      description: 'Produce zero plastic waste over the weekend',
      reward: 100,
      progress: 30,
      completed: false,
      icon: '♻️',
      difficulty: 'hard',
    },
    {
      id: 'bike-commute',
      title: 'Bike to Work',
      description: 'Bike to work 3 times this week',
      reward: 120,
      progress: 66,
      completed: false,
      icon: '🚴',
      difficulty: 'medium',
    },
    {
      id: 'local-food',
      title: 'Buy Local Only',
      description: 'Purchase only locally sourced food for a week',
      reward: 80,
      progress: 0,
      completed: false,
      icon: '🌾',
      difficulty: 'easy',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return theme === 'dark' ? 'text-green-400 bg-green-900/30' : 'text-green-700 bg-green-100';
      case 'medium':
        return theme === 'dark' ? 'text-yellow-400 bg-yellow-900/30' : 'text-yellow-700 bg-yellow-100';
      case 'hard':
        return theme === 'dark' ? 'text-red-400 bg-red-900/30' : 'text-red-700 bg-red-100';
      default:
        return theme === 'dark' ? 'text-gray-400 bg-gray-800' : 'text-gray-700 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Streak Counter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-orange-900/20 to-red-900/20 border-orange-500/20'
            : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-200'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Flame className="w-16 h-16 text-orange-500" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="text-2xl font-bold text-white drop-shadow-lg">
                  {streak}
                </span>
              </motion.div>
            </div>
            
            <div>
              <h3 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                {streak} Day Streak! 🔥
              </h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Keep logging daily to maintain your streak
              </p>
            </div>
          </div>

          <div className={`px-6 py-4 rounded-xl ${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-white/50'
          }`}>
            <p className={`text-xs mb-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Total Points
            </p>
            <p className={`text-3xl font-bold ${theme === 'dark' ? 'text-orange-400' : 'text-orange-600'}`}>
              1,247
            </p>
          </div>
        </div>
      </motion.div>

      {/* Weekly Challenges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`p-6 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20'
            : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Target className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Weekly Challenges
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <Clock className={`w-4 h-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
            <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              3 days left
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {weekChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedChallenge(challenge.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                challenge.completed
                  ? theme === 'dark'
                    ? 'bg-emerald-900/30 border-emerald-500/30'
                    : 'bg-emerald-50 border-emerald-200'
                  : theme === 'dark'
                    ? 'bg-gray-800/50 border-gray-700 hover:border-emerald-500/50'
                    : 'bg-white border-gray-200 hover:border-emerald-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{challenge.icon}</div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <h4 className={`font-semibold mb-1 ${
                        challenge.completed
                          ? theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                          : theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {challenge.title}
                      </h4>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                        {challenge.description}
                      </p>
                    </div>
                    
                    <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                  </div>

                  <div className="mb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                        Progress
                      </span>
                      <span className={`text-xs font-medium ${
                        challenge.completed
                          ? theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'
                          : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {challenge.progress}%
                      </span>
                    </div>
                    <Progress value={challenge.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className={`w-4 h-4 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
                      <span className={`text-sm font-medium ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>
                        +{challenge.reward} points
                      </span>
                    </div>
                    
                    {challenge.completed && (
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span className={`text-xs ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                          Completed
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Level Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`p-6 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20'
            : 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Level 5: Eco Warrior
            </h3>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              253 points to Level 6
            </p>
          </div>
          
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
            theme === 'dark' 
              ? 'bg-purple-900/50 text-purple-400 border-2 border-purple-500'
              : 'bg-purple-100 text-purple-700 border-2 border-purple-400'
          }`}>
            5
          </div>
        </div>

        <Progress value={83} className="h-3 mb-2" />
        <p className={`text-xs text-right ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
          1,247 / 1,500 XP
        </p>
      </motion.div>
    </div>
  );
}
