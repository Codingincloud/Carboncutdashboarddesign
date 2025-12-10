import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Flame, Calendar, Trophy, TrendingUp } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useEffect, useState } from 'react';

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: string;
  totalCheckIns: number;
  streakHistory: Array<{ date: string; maintained: boolean }>;
}

interface StreakTrackerProps {
  currentEmissions: number;
}

export function StreakTracker({ currentEmissions }: StreakTrackerProps) {
  const { theme } = useTheme();
  const [streakData, setStreakData] = useLocalStorage<StreakData>('carboncut-streak', {
    currentStreak: 0,
    longestStreak: 0,
    lastCheckIn: '',
    totalCheckIns: 0,
    streakHistory: [],
  });

  const [showStreakAnimation, setShowStreakAnimation] = useState(false);

  // Check and update streak
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    
    // Only update if we have emissions data and it's a new day
    if (currentEmissions > 0 && streakData.lastCheckIn !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      let newStreak = streakData.currentStreak;
      
      // Good emissions (under 10kg/month is excellent)
      const isGoodDay = currentEmissions < 10;

      if (isGoodDay) {
        if (streakData.lastCheckIn === yesterdayStr) {
          // Continue streak
          newStreak = streakData.currentStreak + 1;
          setShowStreakAnimation(true);
          setTimeout(() => setShowStreakAnimation(false), 2000);
        } else if (streakData.lastCheckIn === '') {
          // First check-in
          newStreak = 1;
        } else {
          // Streak broken, restart
          newStreak = 1;
        }

        setStreakData({
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, streakData.longestStreak),
          lastCheckIn: today,
          totalCheckIns: streakData.totalCheckIns + 1,
          streakHistory: [...streakData.streakHistory, { date: today, maintained: true }].slice(-365),
        });
      } else if (streakData.lastCheckIn === yesterdayStr) {
        // High emissions broke the streak
        setStreakData({
          ...streakData,
          currentStreak: 0,
          lastCheckIn: today,
          totalCheckIns: streakData.totalCheckIns + 1,
          streakHistory: [...streakData.streakHistory, { date: today, maintained: false }].slice(-365),
        });
      }
    }
  }, [currentEmissions]);

  const getStreakMessage = () => {
    if (streakData.currentStreak === 0) {
      return 'Start your streak today!';
    } else if (streakData.currentStreak === 1) {
      return 'Great start! Keep it going!';
    } else if (streakData.currentStreak < 7) {
      return `${streakData.currentStreak} days strong! 💪`;
    } else if (streakData.currentStreak < 30) {
      return `Amazing ${streakData.currentStreak}-day streak! 🌟`;
    } else {
      return `Legendary ${streakData.currentStreak}-day streak! 🏆`;
    }
  };

  const getStreakColor = () => {
    if (streakData.currentStreak >= 30) return 'from-purple-500 to-pink-500';
    if (streakData.currentStreak >= 14) return 'from-orange-500 to-red-500';
    if (streakData.currentStreak >= 7) return 'from-yellow-500 to-orange-500';
    return 'from-emerald-500 to-green-500';
  };

  return (
    <div className={`backdrop-blur-xl rounded-2xl p-6 border ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-emerald-500/20'
        : 'bg-white border-emerald-200'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Streak Tracker
        </h2>
        <Flame className={`w-6 h-6 ${streakData.currentStreak > 0 ? 'text-orange-500' : 'text-gray-400'}`} />
      </div>

      {/* Main Streak Display */}
      <motion.div
        animate={showStreakAnimation ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5 }}
        className={`relative mb-6 p-8 rounded-2xl bg-gradient-to-r ${getStreakColor()} overflow-hidden`}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-2">
            {streakData.currentStreak > 0 && (
              <>
                {[...Array(Math.min(streakData.currentStreak, 10))].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    🔥
                  </motion.div>
                ))}
                {streakData.currentStreak > 10 && <span className="text-2xl">×{streakData.currentStreak}</span>}
              </>
            )}
            {streakData.currentStreak === 0 && <span className="text-4xl opacity-30">🔥</span>}
          </div>
          <p className="text-5xl font-bold mb-2">{streakData.currentStreak}</p>
          <p className="text-lg font-medium opacity-90">Day Streak</p>
          <p className="text-sm mt-2 opacity-75">{getStreakMessage()}</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-gray-800/50 border-gray-700'
              : 'bg-gray-50 border-gray-200'
          }`}
        >
          <Trophy className={`w-5 h-5 mb-2 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {streakData.longestStreak}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Longest Streak</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-gray-800/50 border-gray-700'
              : 'bg-gray-50 border-gray-200'
          }`}
        >
          <Calendar className={`w-5 h-5 mb-2 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {streakData.totalCheckIns}
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Check-ins</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-gray-800/50 border-gray-700'
              : 'bg-gray-50 border-gray-200'
          }`}
        >
          <TrendingUp className={`w-5 h-5 mb-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {streakData.totalCheckIns > 0 ? Math.round((streakData.streakHistory.filter(h => h.maintained).length / streakData.totalCheckIns) * 100) : 0}%
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Success Rate</p>
        </motion.div>
      </div>

      {/* Streak History (Last 30 days) */}
      <div>
        <h3 className={`text-sm font-semibold mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
          Recent Activity
        </h3>
        <div className="flex gap-1 flex-wrap">
          {streakData.streakHistory.slice(-30).map((day, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.02 }}
              className={`w-6 h-6 rounded ${
                day.maintained
                  ? 'bg-emerald-500'
                  : theme === 'dark' ? 'bg-gray-700' : 'bg-gray-300'
              }`}
              title={`${day.date}: ${day.maintained ? 'Maintained' : 'Broken'}`}
            />
          ))}
          {streakData.streakHistory.length === 0 && (
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
              No activity yet. Start tracking to see your progress!
            </p>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className={`mt-6 p-4 rounded-xl border ${
        theme === 'dark'
          ? 'bg-emerald-900/20 border-emerald-500/30'
          : 'bg-emerald-50 border-emerald-200'
      }`}>
        <p className={`text-sm font-medium ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'}`}>
          💡 Keep your emissions under 10kg/month to maintain your streak!
        </p>
      </div>
    </div>
  );
}
