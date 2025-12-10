import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { ShoppingCart, TreePine, Leaf, Wind, DollarSign, CheckCircle, Star } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

interface CarbonOffsetMarketplaceProps {
  totalEmissions: number;
}

export function CarbonOffsetMarketplace({ totalEmissions }: CarbonOffsetMarketplaceProps) {
  const { theme } = useTheme();
  const [cart, setCart] = useState<string[]>([]);

  const offsetProjects = [
    {
      id: 'trees-1',
      title: 'Plant Native Trees',
      description: 'Plant native trees in deforested areas. Each tree absorbs ~22kg CO₂ annually.',
      icon: TreePine,
      price: 5,
      unit: 'per tree',
      offset: 22,
      rating: 4.8,
      certified: true,
      location: 'Amazon Rainforest',
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      id: 'solar-1',
      title: 'Solar Energy Project',
      description: 'Support solar panel installation in rural communities.',
      icon: Wind,
      price: 25,
      unit: '100 kg CO₂',
      offset: 100,
      rating: 4.9,
      certified: true,
      location: 'India',
      gradient: 'from-yellow-500 to-amber-600',
    },
    {
      id: 'ocean-1',
      title: 'Ocean Cleanup Initiative',
      description: 'Fund ocean plastic removal and marine ecosystem restoration.',
      icon: Leaf,
      price: 15,
      unit: '50 kg CO₂',
      offset: 50,
      rating: 4.7,
      certified: true,
      location: 'Pacific Ocean',
      gradient: 'from-blue-500 to-cyan-600',
    },
    {
      id: 'wind-1',
      title: 'Wind Farm Development',
      description: 'Invest in wind energy infrastructure to replace fossil fuels.',
      icon: Wind,
      price: 30,
      unit: '150 kg CO₂',
      offset: 150,
      rating: 4.9,
      certified: true,
      location: 'Texas, USA',
      gradient: 'from-purple-500 to-indigo-600',
    },
  ];

  const handleAddToCart = (projectId: string, projectTitle: string) => {
    setCart([...cart, projectId]);
    toast.success('Added to cart!', {
      description: `${projectTitle} has been added to your offset portfolio.`,
    });
  };

  const handlePurchase = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty', {
        description: 'Please add offset projects to your cart first.',
      });
      return;
    }

    toast.success('Purchase successful! 🎉', {
      description: `You've offset your carbon footprint and made a real impact!`,
    });
    setCart([]);
  };

  const totalCartPrice = cart.reduce((sum, id) => {
    const project = offsetProjects.find(p => p.id === id);
    return sum + (project?.price || 0);
  }, 0);

  const totalOffsetAmount = cart.reduce((sum, id) => {
    const project = offsetProjects.find(p => p.id === id);
    return sum + (project?.offset || 0);
  }, 0);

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
          <ShoppingCart className={`w-5 h-5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
          <div>
            <h3 className={`text-lg font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Carbon Offset Marketplace
            </h3>
            <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Support verified projects to offset your emissions
            </p>
          </div>
        </div>
        
        {cart.length > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="relative"
          >
            <ShoppingCart className={`w-6 h-6 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          </motion.div>
        )}
      </div>

      {/* Your Footprint Summary */}
      {totalEmissions > 0 && (
        <div className={`mb-6 p-4 rounded-xl border ${
          theme === 'dark'
            ? 'bg-blue-900/20 border-blue-500/30'
            : 'bg-blue-50 border-blue-200'
        }`}>
          <p className={`text-sm mb-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-700'}`}>
            Your Monthly Footprint: <span className="font-bold">{totalEmissions.toFixed(1)} kg CO₂</span>
          </p>
          <p className={`text-xs ${theme === 'dark' ? 'text-blue-300/70' : 'text-blue-600'}`}>
            Offset your entire footprint for just ${(totalEmissions * 0.2).toFixed(2)}/month
          </p>
        </div>
      )}

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {offsetProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className={`p-4 rounded-xl border transition-all ${
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700 hover:border-emerald-500/50'
                : 'bg-white border-gray-200 hover:border-emerald-300'
            }`}
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}>
                <project.icon className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {project.title}
                  </h4>
                  {project.certified && (
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  )}
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.location}
                </p>
              </div>
            </div>

            <p className={`text-xs mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {project.description}
            </p>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.rating}
                </span>
              </div>
              <span className={`text-xs ${theme === 'dark' ? 'text-gray-600' : 'text-gray-400'}`}>•</span>
              <span className={`text-xs ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                Offsets {project.offset} kg CO₂
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  ${project.price}
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                  {project.unit}
                </p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleAddToCart(project.id, project.title)}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg text-sm font-medium"
              >
                Add to Cart
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Summary */}
      {cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-emerald-900/20 border-emerald-500/30'
              : 'bg-emerald-50 border-emerald-200'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className={`text-sm font-semibold ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'}`}>
                Cart Summary
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-emerald-300/70' : 'text-emerald-600'}`}>
                {cart.length} {cart.length === 1 ? 'project' : 'projects'} selected
              </p>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                ${totalCartPrice}
              </p>
              <p className={`text-xs ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                Offsets {totalOffsetAmount} kg CO₂
              </p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePurchase}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg font-medium flex items-center justify-center gap-2"
          >
            <DollarSign className="w-5 h-5" />
            Complete Purchase
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
