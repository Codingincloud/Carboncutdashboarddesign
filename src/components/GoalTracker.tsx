import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Target, TrendingUp, Calendar, Award, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Progress } from './ui/progress';

interface GoalTrackerProps {
  currentEmissions: number;
}

export function GoalTracker({ currentEmissions }: GoalTrackerProps) {
  const { theme } = useTheme();
  const [monthlyGoal, setMonthlyGoal] = useState(10);
  const [yearlyGoal, setYearlyGoal] = useState(120);
  const [showGoalSetter, setShowGoalSetter] = useState(false);

  // Calculate progress
  const monthlyProgress = currentEmissions > 0 
    ? Math.min(100, ((monthlyGoal - currentEmissions) / monthlyGoal) * 100)
    : 0;
  
  const estimatedYearly = currentEmissions * 12;
  const yearlyProgress = estimatedYearly > 0
    ? Math.min(100, ((yearlyGoal - estimatedYearly) / yearlyGoal) * 100)
    : 0;

  const milestones = [
    { label: 'First Step', target: 15, achieved: currentEmissions <= 15 && currentEmissions > 0 },
    { label: 'Good Progress', target: 12, achieved: currentEmissions <= 12 && currentEmissions > 0 },
    { label: 'Almost There', target: 10, achieved: currentEmissions <= 10 && currentEmissions > 0 },
    { label: 'Excellent!', target: 8, achieved: currentEmissions <= 8 && currentEmissions > 0 },
    { label: 'Carbon Hero', target: 5, achieved: currentEmissions <= 5 && currentEmissions > 0 },
  ];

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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Target className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Your Goals
          </h3>
        </div>
        
        <button
          onClick={() => setShowGoalSetter(!showGoalSetter)}
          className={`px-3 py-1 rounded-lg text-sm transition-all ${
            theme === 'dark'
              ? 'bg-gray-800 text-gray-400 hover:text-white'
              : 'bg-gray-100 text-gray-600 hover:text-gray-900'
          }`}
        >
          {showGoalSetter ? 'Hide' : 'Edit Goals'}
        </button>
      </div>

      {showGoalSetter && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-6 space-y-4"
        >
          <div>
            <label className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Monthly Target (kg CO₂)
            </label>
            <input
              type="number"
              value={monthlyGoal}
              onChange={(e) => setMonthlyGoal(Number(e.target.value))}
              className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              min="1"
              max="50"
            />
          </div>
          
          <div>
            <label className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Yearly Target (kg CO₂)
            </label>
            <input
              type="number"
              value={yearlyGoal}
              onChange={(e) => setYearlyGoal(Number(e.target.value))}
              className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-gray-800 border-gray-700 text-white'
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
              min="12"
              max="600"
            />
          </div>
        </motion.div>
      )}

      {/* Monthly Goal */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Calendar className={`w-4 h-4 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Monthly Goal
            </span>
          </div>
          <span className={`text-sm font-semibold ${
            monthlyProgress >= 0 
              ? theme === 'dark' ? 'text-green-400' : 'text-green-600'
              : theme === 'dark' ? 'text-red-400' : 'text-red-600'
          }`}>
            {currentEmissions > 0 ? `${currentEmissions.toFixed(1)} / ${monthlyGoal} kg` : 'No data yet'}
          </span>
        </div>
        <Progress 
          value={Math.max(0, monthlyProgress)} 
          className="h-2"
        />
        {currentEmissions > 0 && (
          <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            {monthlyProgress >= 0 
              ? `On track! ${Math.abs(monthlyProgress).toFixed(0)}% below target`
              : `${Math.abs(monthlyProgress).toFixed(0)}% over target`
            }
          </p>
        )}
      </div>

      {/* Yearly Projection */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className={`w-4 h-4 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Yearly Projection
            </span>
          </div>
          <span className={`text-sm font-semibold ${
            yearlyProgress >= 0
              ? theme === 'dark' ? 'text-green-400' : 'text-green-600'
              : theme === 'dark' ? 'text-red-400' : 'text-red-600'
          }`}>
            {currentEmissions > 0 ? `${estimatedYearly.toFixed(0)} / ${yearlyGoal} kg` : 'No data yet'}
          </span>
        </div>
        <Progress 
          value={Math.max(0, yearlyProgress)} 
          className="h-2"
        />
        {currentEmissions > 0 && (
          <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
            Based on current month's emissions
          </p>
        )}
      </div>

      {/* Milestones */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Award className={`w-4 h-4 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
          <h4 className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Milestones
          </h4>
        </div>
        
        <div className="space-y-2">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center justify-between p-3 rounded-lg ${
                milestone.achieved
                  ? theme === 'dark'
                    ? 'bg-emerald-900/30 border border-emerald-500/30'
                    : 'bg-emerald-50 border border-emerald-200'
                  : theme === 'dark'
                    ? 'bg-gray-800/30'
                    : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                {milestone.achieved ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    theme === 'dark' ? 'border-gray-600' : 'border-gray-300'
                  }`} />
                )}
                <div>
                  <p className={`text-sm font-medium ${
                    milestone.achieved
                      ? theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                      : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {milestone.label}
                  </p>
                </div>
              </div>
              <span className={`text-xs ${
                milestone.achieved
                  ? theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'
                  : theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
              }`}>
                ≤ {milestone.target} kg
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
