import { Award, Trophy, Target, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

interface AchievementBadgeProps {
  type: 'eco-warrior' | 'carbon-saver' | 'green-champion' | 'climate-hero';
  unlocked: boolean;
  description: string;
}

export function AchievementBadge({ type, unlocked, description }: AchievementBadgeProps) {
  const { theme } = useTheme();

  const badgeConfig = {
    'eco-warrior': { icon: Award, color: 'from-emerald-500 to-green-500' },
    'carbon-saver': { icon: Target, color: 'from-green-500 to-teal-500' },
    'green-champion': { icon: Trophy, color: 'from-yellow-500 to-amber-500' },
    'climate-hero': { icon: Zap, color: 'from-blue-500 to-cyan-500' },
  };

  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      whileHover={{ scale: unlocked ? 1.05 : 1 }}
      className={`relative p-4 rounded-xl border transition-all ${
        theme === 'dark'
          ? unlocked
            ? 'bg-gradient-to-br from-emerald-900/20 to-green-900/20 border-emerald-500/30'
            : 'bg-gray-900/20 border-gray-700/30'
          : unlocked
          ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300'
          : 'bg-gray-50 border-gray-300'
      } ${!unlocked && 'opacity-50 grayscale'}`}
    >
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 ${
          unlocked ? `bg-gradient-to-br ${config.color}` : theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
        }`}
      >
        <Icon className={`w-6 h-6 ${unlocked ? 'text-white' : theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`} />
      </div>
      <p className={`text-xs text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{description}</p>
      {unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center"
        >
          <span className="text-white text-xs">✓</span>
        </motion.div>
      )}
    </motion.div>
  );
}
