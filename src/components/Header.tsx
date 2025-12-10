import { Settings, User } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-[#2a2a2a] border-b border-[#3a3a3a]">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h1 className="text-[#2d7a3e]">CarbonCut</h1>
          
          <div className="flex items-center gap-3">
            <button 
              className="p-2 hover:bg-[#3a3a3a] rounded-lg transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 text-gray-300" />
            </button>
            <button 
              className="p-2 hover:bg-[#3a3a3a] rounded-lg transition-colors"
              aria-label="User profile"
            >
              <User className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
