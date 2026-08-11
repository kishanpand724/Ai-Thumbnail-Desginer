import React from 'react';
import { X, Smartphone, Sparkles, TrendingUp, Grid, Key, Download, HardDrive, ShieldCheck, Palette, ExternalLink, RefreshCw } from 'lucide-react';
import { AndroidNavTab } from './AndroidBottomNav';

interface AndroidDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: AndroidNavTab;
  onTabChange: (tab: AndroidNavTab) => void;
  isPhoneFrame: boolean;
  onTogglePhoneFrame: () => void;
  hasKey: boolean;
  onSelectKey: () => void;
  accentColor: string;
  onSelectAccent: (color: string) => void;
  storageSizeMB: string;
  onClearStorage: () => void;
}

const AndroidDrawer: React.FC<AndroidDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onTabChange,
  isPhoneFrame,
  onTogglePhoneFrame,
  hasKey,
  onSelectKey,
  accentColor,
  onSelectAccent,
  storageSizeMB,
  onClearStorage,
}) => {
  if (!isOpen) return null;

  const handleNav = (tab: AndroidNavTab) => {
    onTabChange(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="relative w-[85%] max-w-sm bg-[#161616] text-white h-full flex flex-col z-10 border-r border-white/10 shadow-2xl animate-in slide-in-from-left duration-300 overflow-y-auto">
        {/* Android Drawer Header */}
        <div className="p-6 bg-zinc-900 border-b border-white/10 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-red-500 flex items-center justify-center font-black text-xl italic text-white shadow-xl shadow-red-900/30">
                KP
              </div>
              <div>
                <h3 className="font-bold text-base text-white">AI Studio KP Pro</h3>
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Android Native v3.2
                </span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick API Key Pill */}
          <div className="p-3 bg-zinc-950/80 rounded-2xl border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Key className={`w-4 h-4 ${hasKey ? 'text-emerald-400' : 'text-red-400'}`} />
              <span className="text-zinc-300">{hasKey ? 'Personal Gemini Key' : 'Shared Key (Limited)'}</span>
            </div>
            <button
              onClick={() => { onSelectKey(); onClose(); }}
              className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors"
            >
              {hasKey ? 'Manage' : 'Link Key'}
            </button>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="p-4 flex-grow space-y-6">
          {/* Main Navigation */}
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">
              Studio Navigation
            </div>
            <button
              onClick={() => handleNav('generator')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === 'generator' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-5 h-5" /> Thumbnail Generator
            </button>
            <button
              onClick={() => handleNav('trends')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === 'trends' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <TrendingUp className="w-5 h-5" /> YouTube Trends Grounding
            </button>
            <button
              onClick={() => handleNav('gallery')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === 'gallery' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <Grid className="w-5 h-5" /> Saved Gallery Vault
            </button>
            <button
              onClick={() => handleNav('apk')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                activeTab === 'apk' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              <Smartphone className="w-5 h-5" /> Install APK & WebAPK
            </button>
          </div>

          <div className="h-px bg-white/10" />

          {/* Android App Preferences */}
          <div className="space-y-3">
            <div className="px-3 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Android Appearance
            </div>

            {/* Device View Mode Toggle */}
            <div className="flex items-center justify-between px-3 py-2 bg-zinc-900 rounded-2xl border border-white/5">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-4 h-4 text-zinc-400" />
                <span className="text-xs font-medium text-zinc-200">Phone Frame Shell</span>
              </div>
              <button
                onClick={onTogglePhoneFrame}
                className={`w-11 h-6 rounded-full transition-colors relative p-1 ${isPhoneFrame ? 'bg-red-600' : 'bg-zinc-700'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isPhoneFrame ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Accent Theme Selection */}
            <div className="p-3 bg-zinc-900 rounded-2xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
                <Palette className="w-4 h-4 text-purple-400" /> Material You Palette
              </div>
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[
                  { id: 'red', name: 'Red', color: 'bg-red-600' },
                  { id: 'purple', name: 'Purple', color: 'bg-purple-600' },
                  { id: 'emerald', name: 'Green', color: 'bg-emerald-600' },
                  { id: 'sapphire', name: 'Blue', color: 'bg-blue-600' },
                ].map(acc => (
                  <button
                    key={acc.id}
                    onClick={() => onSelectAccent(acc.id)}
                    className={`h-8 rounded-xl ${acc.color} flex items-center justify-center border-2 transition-transform active:scale-95 ${
                      accentColor === acc.id ? 'border-white scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-white/10" />

          {/* Storage Stats */}
          <div className="p-3 bg-zinc-900/90 rounded-2xl border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-zinc-400 font-medium flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 text-zinc-400" /> Vault Storage
              </span>
              <span className="font-mono text-zinc-200 font-bold">{storageSizeMB} MB</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-red-500 h-full rounded-full w-[25%]" />
            </div>
            <button
              onClick={() => { onClearStorage(); onClose(); }}
              className="w-full mt-2 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-[11px] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Clear Storage Cache
            </button>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-zinc-950 border-t border-white/10 text-center text-xs text-zinc-500">
          <p className="font-semibold text-zinc-400">Android APK Edition</p>
          <p className="text-[10px] opacity-70 mt-0.5">Powered by KP Studio & Gemini 3 Pro</p>
        </div>
      </div>
    </div>
  );
};

export default AndroidDrawer;
