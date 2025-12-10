import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Share2, Trophy, Users, Medal, Crown, Zap, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface SocialFeaturesProps {
  totalEmissions: number;
  achievements: any[];
}

export function SocialFeatures({ totalEmissions, achievements }: SocialFeaturesProps) {
  const { theme } = useTheme();
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

  const leaderboardData = [
    { rank: 1, name: 'EcoWarrior_2024', emissions: 4.2, trend: 'up', badge: 'crown' },
    { rank: 2, name: 'GreenChampion', emissions: 5.8, trend: 'up', badge: 'gold' },
    { rank: 3, name: 'CarbonCutter', emissions: 6.5, trend: 'up', badge: 'silver' },
    { rank: 4, name: 'You', emissions: totalEmissions || 8.5, trend: 'up', badge: 'bronze', isUser: true },
    { rank: 5, name: 'EcoFriend', emissions: 9.2, trend: 'down', badge: 'none' },
    { rank: 6, name: 'PlanetSaver', emissions: 10.1, trend: 'up', badge: 'none' },
    { rank: 7, name: 'GreenLife', emissions: 11.3, trend: 'down', badge: 'none' },
  ];

  const handleShare = (platform: string) => {
    setSelectedPlatform(platform);
    
    const unlockedCount = achievements.filter(a => a.unlocked).length;
    const message = totalEmissions > 0
      ? `I just calculated my carbon footprint on CarbonCut! 🌍 My monthly emissions: ${totalEmissions.toFixed(1)} kg CO₂. Unlocked ${unlockedCount} eco-achievements! Join me in making a difference! #CarbonCut #ClimateAction`
      : `Join me on CarbonCut to track and reduce your carbon footprint! 🌱 Let's make a difference together! #CarbonCut #ClimateAction`;

    // Simulate sharing (in a real app, you'd integrate with social APIs)
    setTimeout(() => {
      toast.success(`Shared to ${platform}!`, {
        description: 'Your eco-achievement has been shared with your friends! 🎉',
      });
      setSelectedPlatform(null);
    }, 1000);

    // In a real implementation, you would use:
    // - Twitter: window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`)
    // - Facebook: window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)
    // - LinkedIn: window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`)
  };

  const getRankIcon = (badge: string) => {
    switch (badge) {
      case 'crown':
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 'gold':
        return <Medal className="w-5 h-5 text-yellow-500" />;
      case 'silver':
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 'bronze':
        return <Medal className="w-5 h-5 text-amber-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Share Your Achievement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20'
            : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
        }`}
      >
        <div className="flex items-center gap-2 mb-4">
          <Share2 className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Share Your Impact
          </h3>
        </div>

        <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Inspire others by sharing your eco-achievements on social media!
        </p>

        <div className="grid grid-cols-4 gap-3">
          {['Twitter', 'Facebook', 'LinkedIn', 'Instagram'].map((platform) => (
            <motion.button
              key={platform}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleShare(platform)}
              disabled={selectedPlatform === platform}
              className={`p-4 rounded-xl border transition-all ${
                selectedPlatform === platform
                  ? 'opacity-50 cursor-wait'
                  : theme === 'dark'
                    ? 'bg-gray-800 border-gray-700 hover:border-emerald-500/50'
                    : 'bg-white border-gray-200 hover:border-emerald-300'
              }`}
            >
              <div className="text-2xl mb-2">
                {platform === 'Twitter' && '𝕏'}
                {platform === 'Facebook' && '👥'}
                {platform === 'LinkedIn' && '💼'}
                {platform === 'Instagram' && '📷'}
              </div>
              <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {platform}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Global Leaderboard */}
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
            <Trophy className={`w-5 h-5 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Global Leaderboard
            </h3>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs ${
            theme === 'dark' ? 'bg-emerald-900/30 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
          }`}>
            This Month
          </div>
        </div>

        <div className="space-y-2">
          {leaderboardData.map((user, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-4 p-3 rounded-xl ${
                user.isUser
                  ? theme === 'dark'
                    ? 'bg-emerald-900/30 border-2 border-emerald-500/50'
                    : 'bg-emerald-50 border-2 border-emerald-300'
                  : theme === 'dark'
                    ? 'bg-gray-800/30'
                    : 'bg-gray-50'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                user.rank === 1
                  ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-white'
                  : user.rank === 2
                    ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-white'
                    : user.rank === 3
                      ? 'bg-gradient-to-br from-amber-600 to-amber-800 text-white'
                      : theme === 'dark'
                        ? 'bg-gray-700 text-gray-300'
                        : 'bg-gray-200 text-gray-700'
              }`}>
                {user.rank}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`font-medium truncate ${
                    user.isUser
                      ? theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                      : theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {user.name}
                  </p>
                  {getRankIcon(user.badge)}
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                  {user.emissions.toFixed(1)} kg CO₂/month
                </p>
              </div>

              <div className="flex items-center gap-2">
                {user.trend === 'up' ? (
                  <div className={`px-2 py-1 rounded-md ${
                    theme === 'dark' ? 'bg-green-900/30' : 'bg-green-100'
                  }`}>
                    <TrendingUp className="w-4 h-4 text-green-500 rotate-180" />
                  </div>
                ) : (
                  <div className={`px-2 py-1 rounded-md ${
                    theme === 'dark' ? 'bg-red-900/30' : 'bg-red-100'
                  }`}>
                    <TrendingUp className="w-4 h-4 text-red-500" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`mt-4 p-4 rounded-lg border ${
            theme === 'dark'
              ? 'bg-blue-900/20 border-blue-500/30'
              : 'bg-blue-50 border-blue-200'
          }`}
        >
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-700'}`}>
                Challenge Your Friends!
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-blue-300/70' : 'text-blue-600'}`}>
                Invite friends to compete and see who can reduce their carbon footprint the most!
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Community Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className={`p-4 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-emerald-900/20 to-green-900/20 border-emerald-500/20'
            : 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200'
        }`}>
          <Users className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            1,247
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Friends in Network
          </p>
        </div>

        <div className={`p-4 rounded-2xl border backdrop-blur-xl ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border-blue-500/20'
            : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
        }`}>
          <Trophy className={`w-8 h-8 mb-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
          <p className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            #324
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Global Rank
          </p>
        </div>
      </motion.div>
    </div>
  );
}
