import React, { useState, useEffect } from 'react';
import { Menu, Smartphone, Key, Wifi, Battery, Sparkles, SlidersHorizontal, Check } from 'lucide-react';

interface AndroidTopBarProps {
  onOpenDrawer: () => void;
  isPhoneFrame: boolean;
  onTogglePhoneFrame: () => void;
  hasKey: boolean;
  onSelectKey: () => void;
  accentColor: string;
  onSelectAccent: (color: string) => void;
}

const ACCENT_COLORS = [
  { id: 'red', name: 'Pixel Red', class: 'bg-red-600', text: 'text-red-500', border: 'border-red-600' },
  { id: 'purple', name: 'Monet Purple', class: 'bg-purple-600', text: 'text-purple-500', border: 'border-purple-600' },
  { id: 'emerald', name: 'Emerald', class: 'bg-emerald-600', text: 'text-emerald-500', border: 'border-emerald-600' },
  { id: 'sapphire', name: 'Sapphire', class: 'bg-blue-600', text: 'text-blue-500', border: 'border-blue-600' },
];

const AndroidTopBar: React.FC<AndroidTopBarProps> = ({
  onOpenDrawer,
  isPhoneFrame,
  onTogglePhoneFrame,
  hasKey,
  onSelectKey,
  accentColor,
  onSelectAccent,
}) => {
  const [time, setTime] = useState('');
  const [showAccentMenu, setShowAccentMenu] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  const activeAccent = ACCENT_COLORS.find(c => c.id === accentColor) || ACCENT_COLORS[0];

  return (
    <div className="w-full bg-[#121212] border-b border-white/10 select-none z-50 sticky top-0">
      {/* Android Native Status Bar */}
      <div className="px-5 py-1.5 flex justify-between items-center text-[11px] text-zinc-400 font-medium tracking-wide bg-black/60 backdrop-blur-md">
        <span className="font-semibold text-white">{time || '09:41'}</span>
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold tracking-widest text-emerald-400">5G</span>
          <Wifi className="w-3.5 h-3.5 text-zinc-300" />
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-zinc-300">98%</span>
            <Battery className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
          </div>
        </div>
      </div>

      {/* Material Design 3 Top App Bar */}
      <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#121212]/90 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDrawer}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-300 active:scale-95 transition-transform"
            title="Open Android Drawer"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-xl ${activeAccent.class} flex items-center justify-center text-white font-black text-sm italic shadow-lg shadow-black/50`}>
              KP
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm tracking-tight text-white leading-none">Thumbnail AI</span>
                <span className="px-1.5 py-0.5 rounded-full bg-zinc-800 text-[9px] font-bold text-zinc-300 uppercase tracking-wider border border-white/10">
                  Android 15
                </span>
              </div>
              <span className="text-[10px] text-zinc-400 font-medium tracking-wide">Studio Edition</span>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Frame Toggle Button */}
          <button
            onClick={onTogglePhoneFrame}
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isPhoneFrame
                ? 'bg-zinc-800 border-white/20 text-white shadow-inner'
                : 'bg-zinc-900/80 border-white/10 text-zinc-400 hover:text-white'
            }`}
            title={isPhoneFrame ? "Switch to Full View" : "View inside Phone Frame"}
          >
            <Smartphone className={`w-4 h-4 ${isPhoneFrame ? activeAccent.text : ''}`} />
            <span className="hidden sm:inline text-[11px]">{isPhoneFrame ? 'Phone View' : 'Full Screen'}</span>
          </button>

          {/* Accent Color Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowAccentMenu(!showAccentMenu)}
              className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white transition-colors"
              title="Material You Accent Color"
            >
              <div className={`w-4 h-4 rounded-full ${activeAccent.class}`} />
            </button>

            {showAccentMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  Material You Theme
                </div>
                {ACCENT_COLORS.map(color => (
                  <button
                    key={color.id}
                    onClick={() => {
                      onSelectAccent(color.id);
                      setShowAccentMenu(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left hover:bg-zinc-800 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded-full ${color.class}`} />
                      <span className="font-medium text-zinc-200">{color.name}</span>
                    </div>
                    {accentColor === color.id && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Key Status */}
          <button
            onClick={onSelectKey}
            className={`px-3 py-1.5 rounded-full border flex items-center gap-1.5 text-[10px] font-bold tracking-wider transition-all ${
              hasKey
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                : 'bg-red-500/10 border-red-500/40 text-red-400 animate-pulse'
            }`}
          >
            <Key className="w-3 h-3" />
            <span className="hidden md:inline">{hasKey ? 'Key Active' : 'Link Key'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AndroidTopBar;
