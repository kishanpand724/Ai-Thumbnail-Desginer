import React from 'react';
import { Sparkles, TrendingUp, Grid, Smartphone } from 'lucide-react';

export type AndroidNavTab = 'generator' | 'trends' | 'gallery' | 'apk';

interface AndroidBottomNavProps {
  activeTab: AndroidNavTab;
  onTabChange: (tab: AndroidNavTab) => void;
  accentColor: string;
}

const AndroidBottomNav: React.FC<AndroidBottomNavProps> = ({
  activeTab,
  onTabChange,
  accentColor,
}) => {
  const getPillColor = () => {
    switch (accentColor) {
      case 'purple': return 'bg-purple-600/25 text-purple-400 border border-purple-500/30';
      case 'emerald': return 'bg-emerald-600/25 text-emerald-400 border border-emerald-500/30';
      case 'sapphire': return 'bg-blue-600/25 text-blue-400 border border-blue-500/30';
      default: return 'bg-red-600/25 text-red-400 border border-red-500/30';
    }
  };

  const handleTap = (tab: AndroidNavTab) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(15);
      } catch (e) {
        // Safe fallback
      }
    }
    onTabChange(tab);
  };

  const navItems = [
    { id: 'generator' as AndroidNavTab, label: 'Generator', icon: Sparkles },
    { id: 'trends' as AndroidNavTab, label: 'Trends', icon: TrendingUp },
    { id: 'gallery' as AndroidNavTab, label: 'Vault', icon: Grid },
    { id: 'apk' as AndroidNavTab, label: 'APK Studio', icon: Smartphone },
  ];

  return (
    <div className="sticky bottom-0 z-50 w-full bg-[#121212]/95 backdrop-blur-2xl border-t border-white/10 pb-safe pt-2">
      <div className="max-w-md mx-auto px-4 flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTap(item.id)}
              className="flex flex-col items-center gap-1 group py-1 px-3 relative transition-all active:scale-95"
            >
              <div
                className={`px-5 py-1.5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive ? getPillColor() : 'text-zinc-400 group-hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
              </div>
              <span
                className={`text-[10px] font-bold tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Android 15 Gesture Bar */}
      <div className="pt-2 pb-1.5 flex justify-center">
        <div className="w-32 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
};

export default AndroidBottomNav;
