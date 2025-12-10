import { motion } from 'motion/react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';
import { TrendingDown, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface HistoryChartProps {
  currentEmissions: number;
}

export function HistoryChart({ currentEmissions }: HistoryChartProps) {
  const { theme } = useTheme();
  const [chartType, setChartType] = useState<'line' | 'area' | 'bar'>('area');
  const [emissionHistory] = useLocalStorage<Array<{date: string, emissions: number}>>('carboncut-history', []);

  // Generate chart data from real history or mock data
  const generateHistoricalData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // If we have real history data, use it
    if (emissionHistory.length > 0) {
      const chartData = emissionHistory.map(entry => {
        const date = new Date(entry.date);
        const monthName = months[date.getMonth()];
        const day = date.getDate();
        
        return {
          month: `${monthName} ${day}`,
          emissions: Number(entry.emissions.toFixed(2)),
          target: 10,
          saved: Math.max(0, 15 - entry.emissions).toFixed(2),
        };
      }).slice(-30); // Last 30 entries
      
      return chartData;
    }
    
    // Otherwise use mock data
    const data = [];
    for (let i = 0; i < 12; i++) {
      const baseValue = 15 + Math.random() * 5;
      const trend = (12 - i) * 0.5; // Decreasing trend
      const emissions = Math.max(5, baseValue - trend + (Math.random() * 2 - 1));
      
      data.push({
        month: months[i],
        emissions: Number(emissions.toFixed(2)),
        target: 10,
        saved: Math.max(0, 15 - emissions).toFixed(2),
      });
    }
    
    // Add current month if available
    if (currentEmissions > 0) {
      data.push({
        month: 'Current',
        emissions: Number(currentEmissions.toFixed(2)),
        target: 10,
        saved: Math.max(0, 15 - currentEmissions).toFixed(2),
      });
    }
    
    return data;
  };

  const data = generateHistoricalData();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`p-3 rounded-lg shadow-lg border ${
          theme === 'dark' 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}>
          <p className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {payload[0].payload.month}
          </p>
          <p className="text-emerald-500 text-sm">
            Emissions: {payload[0].value} kg CO₂
          </p>
          {payload[1] && (
            <p className="text-blue-500 text-sm">
              Target: {payload[1].value} kg CO₂
            </p>
          )}
          {payload[2] && (
            <p className="text-green-500 text-sm">
              Saved: {payload[2].value} kg CO₂
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 30, left: 0, bottom: 0 },
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} 
            />
            <XAxis 
              dataKey="month" 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="emissions" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="target" 
              stroke="#3b82f6" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        );
      
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} 
            />
            <XAxis 
              dataKey="month" 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="emissions" fill="#10b981" radius={[8, 8, 0, 0]} />
            <Bar dataKey="target" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        );
      
      default: // area
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} 
            />
            <XAxis 
              dataKey="month" 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
              style={{ fontSize: '12px' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="target" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorTarget)"
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="emissions" 
              stroke="#10b981" 
              fillOpacity={1} 
              fill="url(#colorEmissions)"
              strokeWidth={3}
            />
          </AreaChart>
        );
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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingDown className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            Emissions History
          </h3>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setChartType('area')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              chartType === 'area'
                ? 'bg-emerald-500 text-white'
                : theme === 'dark'
                  ? 'bg-gray-800 text-gray-400 hover:text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            Area
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              chartType === 'line'
                ? 'bg-emerald-500 text-white'
                : theme === 'dark'
                  ? 'bg-gray-800 text-gray-400 hover:text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            Line
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-3 py-1 rounded-lg text-sm transition-all ${
              chartType === 'bar'
                ? 'bg-emerald-500 text-white'
                : theme === 'dark'
                  ? 'bg-gray-800 text-gray-400 hover:text-white'
                  : 'bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            Bar
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className={`p-3 rounded-lg ${
          theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            12-Month Average
          </p>
          <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
            {(data.slice(0, -1).reduce((sum, d) => sum + d.emissions, 0) / 12).toFixed(2)} kg
          </p>
        </div>
        
        <div className={`p-3 rounded-lg ${
          theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Total Reduced
          </p>
          <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
            {data.slice(0, -1).reduce((sum, d) => sum + Number(d.saved), 0).toFixed(2)} kg
          </p>
        </div>
        
        <div className={`p-3 rounded-lg ${
          theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
          <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Trend
          </p>
          <p className={`text-lg font-semibold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
            ↓ 24%
          </p>
        </div>
      </div>
    </motion.div>
  );
}
