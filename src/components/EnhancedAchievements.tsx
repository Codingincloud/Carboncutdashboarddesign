import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Trophy, Star, Award, Shield, Zap, Leaf, Heart, Target, Crown } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useEffect } from 'react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: any;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  unlockedDate?: string;
  xpReward: number;
}

interface EnhancedAchievementsProps {
  totalEmissions: number;
  footprintData: any;
  streakDays: number;
  totalCalculations: number;
}

export function EnhancedAchievements({ 
  totalEmissions, 
  footprintData, 
  streakDays,
  totalCalculations 
}: EnhancedAchievementsProps) {
  const { theme } = useTheme();
  const [achievements, setAchievements] = useLocalStorage<Achievement[]>('carboncut-achievements', []);

  const allAchievements: Achievement[] = [
    // Tier: Bronze
    {
      id: 'first-step',
      name: 'First Step',
      description: 'Complete your first carbon footprint calculation',
      icon: Leaf,
      tier: 'bronze',
      unlocked: totalCalculations >= 1,
      progress: Math.min(totalCalculations, 1),
      maxProgress: 1,
      xpReward: 10,
    },
    {
      id: 'eco-aware',
      name: 'Eco Aware',
      description: 'Keep emissions under 12kg/month',
      icon: Star,
      tier: 'bronze',
      unlocked: totalEmissions > 0 && totalEmissions < 12,
      progress: totalEmissions > 0 ? Math.min(12 - totalEmissions, 12) : 0,
      maxProgress: 12,
      xpReward: 15,
    },
    {
      id: 'weekly-warrior',
      name: 'Weekly Warrior',
      description: 'Maintain a 7-day streak',
      icon: Zap,
      tier: 'bronze',
      unlocked: streakDays >= 7,
      progress: Math.min(streakDays, 7),
      maxProgress: 7,
      xpReward: 25,
    },
    
    // Tier: Silver
    {
      id: 'eco-warrior',
      name: 'Eco Warrior',
      description: 'Keep emissions under 8kg/month',
      icon: Shield,
      tier: 'silver',
      unlocked: totalEmissions > 0 && totalEmissions < 8,
      progress: totalEmissions > 0 ? Math.min(8 - totalEmissions, 8) : 0,
      maxProgress: 8,
      xpReward: 30,
    },
    {
      id: 'green-champion',
      name: 'Green Champion',
      description: 'Go vegetarian or vegan',
      icon: Heart,
      tier: 'silver',
      unlocked: footprintData.food === 'vegetarian' || footprintData.food === 'vegan',
      progress: footprintData.food === 'vegetarian' || footprintData.food === 'vegan' ? 1 : 0,
      maxProgress: 1,
      xpReward: 35,
    },
    {
      id: 'consistency-king',
      name: 'Consistency King',
      description: 'Complete 10 calculations',
      icon: Target,
      tier: 'silver',
      unlocked: totalCalculations >= 10,
      progress: Math.min(totalCalculations, 10),
      maxProgress: 10,
      xpReward: 40,
    },
    {
      id: 'monthly-master',
      name: 'Monthly Master',
      description: 'Maintain a 30-day streak',
      icon: Award,
      tier: 'silver',
      unlocked: streakDays >= 30,
      progress: Math.min(streakDays, 30),
      maxProgress: 30,
      xpReward: 75,
    },

    // Tier: Gold
    {
      id: 'carbon-saver',
      name: 'Carbon Saver',
      description: 'Keep emissions under 5kg/month',
      icon: Trophy,
      tier: 'gold',
      unlocked: totalEmissions > 0 && totalEmissions < 5,
      progress: totalEmissions > 0 ? Math.min(5 - totalEmissions, 5) : 0,
      maxProgress: 5,
      xpReward: 50,
    },
    {
      id: 'plant-based-hero',
      name: 'Plant-Based Hero',
      description: 'Adopt a vegan lifestyle',
      icon: Leaf,
      tier: 'gold',
      unlocked: footprintData.food === 'vegan',
      progress: footprintData.food === 'vegan' ? 1 : 0,
      maxProgress: 1,
      xpReward: 60,
    },
    {
      id: 'dedication-master',
      name: 'Dedication Master',
      description: 'Complete 50 calculations',
      icon: Star,
      tier: 'gold',
      unlocked: totalCalculations >= 50,
      progress: Math.min(totalCalculations, 50),
      maxProgress: 50,
      xpReward: 100,
    },

    // Tier: Platinum
    {
      id: 'climate-hero',
      name: 'Climate Hero',
      description: 'Keep emissions under 3kg/month',
      icon: Crown,
      tier: 'platinum',
      unlocked: totalEmissions > 0 && totalEmissions < 3,
      progress: totalEmissions > 0 ? Math.min(3 - totalEmissions, 3) : 0,
      maxProgress: 3,
      xpReward: 100,
    },
    {
      id: 'legendary-streak',
      name: 'Legendary Streak',
      description: 'Maintain a 100-day streak',
      icon: Zap,
      tier: 'platinum',
      unlocked: streakDays >= 100,
      progress: Math.min(streakDays, 100),
      maxProgress: 100,
      xpReward: 200,
    },
    {
      id: 'carbon-master',
      name: 'Carbon Master',
      description: 'Complete 100 calculations',
      icon: Trophy,
      tier: 'platinum',
      unlocked: totalCalculations >= 100,
      progress: Math.min(totalCalculations, 100),
      maxProgress: 100,
      xpReward: 250,
    },
  ];

  // Update achievements when data changes
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const updatedAchievements = allAchievements.map(achievement => {
      const existing = achievements.find(a => a.id === achievement.id);
      if (achievement.unlocked && !existing?.unlocked) {
        return { ...achievement, unlockedDate: today };
      }
      return existing?.unlockedDate ? { ...achievement, unlockedDate: existing.unlockedDate } : achievement;
    });
    setAchievements(updatedAchievements);
  }, [totalEmissions, streakDays, totalCalculations, footprintData]);

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return theme === 'dark' ? 'from-amber-700 to-amber-900' : 'from-amber-400 to-amber-600';
      case 'silver': return theme === 'dark' ? 'from-gray-400 to-gray-600' : 'from-gray-300 to-gray-500';
      case 'gold': return theme === 'dark' ? 'from-yellow-400 to-yellow-600' : 'from-yellow-300 to-yellow-500';
      case 'platinum': return theme === 'dark' ? 'from-purple-400 to-pink-600' : 'from-purple-300 to-pink-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getTierBgColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return theme === 'dark' ? 'bg-amber-900/20 border-amber-500/30' : 'bg-amber-50 border-amber-200';
      case 'silver': return theme === 'dark' ? 'bg-gray-800/50 border-gray-500/30' : 'bg-gray-50 border-gray-200';
      case 'gold': return theme === 'dark' ? 'bg-yellow-900/20 border-yellow-500/30' : 'bg-yellow-50 border-yellow-200';
      case 'platinum': return theme === 'dark' ? 'bg-purple-900/20 border-purple-500/30' : 'bg-purple-50 border-purple-200';
      default: return theme === 'dark' ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-200';
    }
  };

  const tierOrder = ['bronze', 'silver', 'gold', 'platinum'];
  const groupedAchievements = tierOrder.map(tier => ({
    tier,
    achievements: achievements.filter(a => a.tier === tier),
  }));

  const totalUnlocked = achievements.filter(a => a.unlocked).length;
  const totalXP = achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.xpReward, 0);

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
            Achievements
          </h2>
          <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            {totalUnlocked} / {achievements.length} unlocked • {totalXP} XP earned
          </p>
        </div>
        <Trophy className={`w-8 h-8 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className={`h-3 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(totalUnlocked / achievements.length) * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
          />
        </div>
      </div>

      {/* Achievements by Tier */}
      <div className="space-y-6">
        {groupedAchievements.map(({ tier, achievements: tierAchievements }) => (
          <div key={tier}>
            <h3 className={`text-sm font-bold uppercase mb-3 bg-gradient-to-r ${getTierColor(tier)} bg-clip-text text-transparent`}>
              {tier} Tier ({tierAchievements.filter(a => a.unlocked).length}/{tierAchievements.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tierAchievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    whileHover={{ scale: achievement.unlocked ? 1.02 : 1 }}
                    className={`p-4 rounded-xl border ${
                      achievement.unlocked
                        ? getTierBgColor(achievement.tier)
                        : theme === 'dark' ? 'bg-gray-900/50 border-gray-800' : 'bg-gray-100 border-gray-200'
                    } ${!achievement.unlocked && 'opacity-50'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${getTierColor(achievement.tier)}`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                            {achievement.name}
                          </h4>
                          {achievement.unlocked && (
                            <span className="text-xs text-emerald-500 font-medium">+{achievement.xpReward} XP</span>
                          )}
                        </div>
                        <p className={`text-xs mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {achievement.description}
                        </p>
                        
                        {/* Progress Bar */}
                        {!achievement.unlocked && achievement.maxProgress > 1 && (
                          <div>
                            <div className={`h-1.5 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-300'}`}>
                              <div
                                className="h-full bg-gradient-to-r from-emerald-500 to-green-500 transition-all"
                                style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                              />
                            </div>
                            <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                              {achievement.progress} / {achievement.maxProgress}
                            </p>
                          </div>
                        )}

                        {achievement.unlocked && achievement.unlockedDate && (
                          <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                            Unlocked: {achievement.unlockedDate}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
