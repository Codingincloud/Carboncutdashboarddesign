import { Leaf, BarChart3, Sparkles, ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'login' | 'register' | 'dashboard') => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: BarChart3,
      title: 'Real-Time Tracking',
      description: 'Monitor your daily carbon footprint across transport, food, and energy usage.',
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Insights',
      description: 'Get personalized recommendations to reduce your environmental impact.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Goals',
      description: 'Set and achieve carbon reduction targets with actionable steps.',
    },
  ];

  const benefits = [
    'Track emissions in real-time',
    'Get personalized AI recommendations',
    'Visualize your impact with charts',
    'Compare with global averages',
    'Achieve sustainability goals',
    'Join a community of eco-warriors',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f0a] via-[#0f1810] to-[#0a0f0a]">
      {/* Navigation */}
      <nav className="border-b border-[#1a3d1a] bg-[#0a0f0a]/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#34d399] to-[#10b981] rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-white">CarbonCut</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('login')}
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="px-6 py-2 bg-gradient-to-r from-[#34d399] to-[#10b981] text-white rounded-lg hover:shadow-lg hover:shadow-[#34d399]/50 transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiMxYTNkMWEiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4yIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        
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
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a3d1a]/50 border border-[#34d399]/30 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#34d399]" />
              <span className="text-sm text-[#34d399]">AI-Powered Carbon Footprint Analysis</span>
            </motion.div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
              Take Control of Your
              <br />
              <span className="bg-gradient-to-r from-[#34d399] to-[#10b981] bg-clip-text text-transparent">
                Carbon Footprint
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Track, analyze, and reduce your environmental impact with AI-powered insights. 
              Join thousands making a difference, one day at a time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => onNavigate('register')}
                className="group px-8 py-4 bg-gradient-to-r from-[#34d399] to-[#10b981] text-white rounded-xl hover:shadow-2xl hover:shadow-[#34d399]/50 transition-all flex items-center gap-2"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('login')}
                className="px-8 py-4 bg-[#1a3d1a]/50 border border-[#34d399]/30 text-white rounded-xl hover:bg-[#1a3d1a] transition-all"
              >
                View Demo
              </button>
            </div>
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
            <h2 className="text-3xl sm:text-4xl text-white mb-4">
              Powerful Features for a Greener Future
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Everything you need to understand and reduce your carbon footprint
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-[#1a3d1a]/50 to-[#0f1810] border border-[#34d399]/20 rounded-2xl p-8 hover:border-[#34d399]/50 transition-all hover:shadow-xl hover:shadow-[#34d399]/10"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#34d399] to-[#10b981] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#0a0f0a]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl text-white mb-6">
                Why Choose CarbonCut?
              </h2>
              <p className="text-gray-400 mb-8">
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
                    <div className="w-6 h-6 bg-[#34d399]/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-[#34d399]" />
                    </div>
                    <span className="text-gray-300">{benefit}</span>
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
              <div className="aspect-square bg-gradient-to-br from-[#1a3d1a] to-[#0f1810] rounded-3xl border border-[#34d399]/30 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl sm:text-8xl bg-gradient-to-r from-[#34d399] to-[#10b981] bg-clip-text text-transparent mb-4">
                    42%
                  </div>
                  <p className="text-xl text-gray-300">Average Reduction</p>
                  <p className="text-gray-500">in carbon emissions</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#34d399] rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#10b981] rounded-full blur-3xl opacity-30"></div>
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
            className="bg-gradient-to-br from-[#1a3d1a] to-[#0f1810] border border-[#34d399]/30 rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJkb3RzIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxjaXJjbGUgY3g9IjEiIGN5PSIxIiByPSIxIiBmaWxsPSIjMzRkMzk5IiBvcGFjaXR5PSIwLjIiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZG90cykiLz48L3N2Zz4=')] opacity-30"></div>
            
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl text-white mb-4">
                Ready to Make a Difference?
              </h2>
              <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                Start your journey towards a sustainable lifestyle today. Track, analyze, and reduce your carbon footprint.
              </p>
              <button
                onClick={() => onNavigate('register')}
                className="px-8 py-4 bg-gradient-to-r from-[#34d399] to-[#10b981] text-white rounded-xl hover:shadow-2xl hover:shadow-[#34d399]/50 transition-all"
              >
                Create Free Account
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a3d1a] bg-[#0a0f0a]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#34d399] to-[#10b981] rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-white">CarbonCut</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 CarbonCut. Making the world greener, one step at a time.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
