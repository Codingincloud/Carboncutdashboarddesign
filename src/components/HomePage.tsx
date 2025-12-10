import { Leaf, BarChart3, Sparkles, ArrowRight, Check, Sun, Moon, Zap, Shield, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { AnimatedBackground } from './AnimatedBackground';
import { StatsCounter } from './StatsCounter';

interface HomePageProps {
  onNavigate: (page: 'home' | 'login' | 'register' | 'dashboard') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { theme, toggleTheme } = useTheme();

  const features = [
    {
      icon: BarChart3,
      title: 'Real-Time Tracking',
      description: 'Monitor your daily carbon footprint across transport, food, and energy usage with live analytics.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Insights',
      description: 'Get personalized recommendations powered by machine learning to reduce your environmental impact.',
      gradient: 'from-emerald-500 to-green-500',
    },
    {
      icon: Zap,
      title: 'Smart Actions',
      description: 'Receive actionable steps and track your progress towards carbon neutrality with gamification.',
      gradient: 'from-yellow-500 to-amber-500',
    },
    {
      icon: Shield,
      title: 'Impact Verification',
      description: 'Verify your carbon reduction with data-backed metrics and share your achievements.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Visualize your journey with detailed charts, trends, and comparative analytics.',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: Leaf,
      title: 'Community Impact',
      description: 'Join thousands making a difference and see collective global CO₂ reduction in real-time.',
      gradient: 'from-teal-500 to-cyan-500',
    },
  ];

  const benefits = [
    'Track emissions in real-time',
    'AI-powered recommendations',
    'Beautiful data visualization',
    'Compare with global averages',
    'Unlock achievements & badges',
    'Join eco-warrior community',
  ];

  const stats = [
    { label: 'Active Users', value: 24567, suffix: '+' },
    { label: 'CO₂ Saved', value: 156789, suffix: ' kg' },
    { label: 'Trees Planted Equiv.', value: 8432, suffix: '+' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'
    }`}>
      <AnimatedBackground />

      {/* Navigation */}
      <nav className={`border-b backdrop-blur-xl sticky top-0 z-50 transition-colors ${
        theme === 'dark'
          ? 'bg-gray-950/80 border-emerald-900/20'
          : 'bg-white/80 border-emerald-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/50"
              >
                <Leaf className="w-6 h-6 text-white" />
              </motion.div>
              <span className={`text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>CarbonCut</span>
            </div>
            
            <div className="flex items-center gap-4">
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
                onClick={() => onNavigate('login')}
                className={`px-4 py-2 transition-colors ${
                  theme === 'dark' ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Login
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('register')}
                className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
              >
                Get Started
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border ${
                theme === 'dark'
                  ? 'bg-emerald-900/20 border-emerald-500/30'
                  : 'bg-emerald-50 border-emerald-300'
              }`}
            >
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <span className="text-sm text-emerald-500">AI-Powered Carbon Footprint Analysis</span>
            </motion.div>
            
            <h1 className={`text-4xl sm:text-6xl lg:text-7xl mb-6 leading-tight ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              Take Control of Your
              <br />
              <span className="bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent">
                Carbon Footprint
              </span>
            </h1>
            
            <p className={`text-xl mb-10 max-w-2xl mx-auto ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Track, analyze, and reduce your environmental impact with AI-powered insights. 
              Join thousands making a difference, one day at a time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('register')}
                className="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all flex items-center gap-2"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('login')}
                className={`px-8 py-4 rounded-xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-gray-800/50 border-emerald-500/30 text-white hover:bg-gray-800'
                    : 'bg-white border-emerald-300 text-gray-900 hover:bg-gray-50'
                }`}
              >
                View Demo
              </motion.button>
            </div>

            {/* Live Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
            >
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className={`text-3xl sm:text-4xl mb-2 ${
                    theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'
                  }`}>
                    <StatsCounter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-3xl sm:text-4xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Powerful Features for a Greener Future
            </h2>
            <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
              Everything you need to understand and reduce your carbon footprint
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group relative rounded-2xl p-6 border backdrop-blur-xl transition-all ${
                  theme === 'dark'
                    ? 'bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-emerald-500/20 hover:border-emerald-500/50'
                    : 'bg-white border-gray-200 hover:border-emerald-300 hover:shadow-xl'
                }`}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className={`text-xl mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {feature.title}
                </h3>
                <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className={`py-20 ${theme === 'dark' ? 'bg-gray-950/50' : 'bg-gray-50/50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className={`text-3xl sm:text-4xl mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Why Choose CarbonCut?
              </h2>
              <p className={`mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Join the movement towards sustainable living with our comprehensive carbon tracking platform.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                    <span className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className={`aspect-square rounded-3xl border p-8 flex items-center justify-center ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-emerald-500/30'
                  : 'bg-gradient-to-br from-white to-gray-50 border-emerald-200'
              }`}>
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="text-6xl sm:text-8xl bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent mb-4"
                  >
                    42%
                  </motion.div>
                  <p className={`text-xl mb-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                    Average Reduction
                  </p>
                  <p className={theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}>
                    in carbon emissions
                  </p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-emerald-500 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-500 rounded-full blur-3xl opacity-30"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`rounded-3xl p-12 text-center relative overflow-hidden border ${
              theme === 'dark'
                ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-emerald-500/30'
                : 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200'
            }`}
          >
            <div className="relative z-10">
              <h2 className={`text-3xl sm:text-4xl mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Ready to Make a Difference?
              </h2>
              <p className={`mb-8 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                Start your journey towards a sustainable lifestyle today. Track, analyze, and reduce your carbon footprint.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('register')}
                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl hover:shadow-2xl hover:shadow-emerald-500/50 transition-all"
              >
                Create Free Account
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t ${
        theme === 'dark'
          ? 'bg-gray-950/80 border-emerald-900/20'
          : 'bg-white border-emerald-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-green-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>CarbonCut</span>
            </div>
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
              © 2025 CarbonCut. Making the world greener, one step at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
