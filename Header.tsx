
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  activeView: 'generator' | 'trends' | 'gallery';
  onViewChange: (view: 'generator' | 'trends' | 'gallery') => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onViewChange }) => {
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
    // Re-check periodically or on focus
    window.addEventListener('focus', checkKey);
    return () => window.removeEventListener('focus', checkKey);
  }, []);

  const handleNavClick = (view: 'generator' | 'trends' | 'gallery') => {
    onViewChange(view);
  };

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  return (
    <header className="sticky top-0 z-[60] backdrop-blur-xl bg-[#0f0f0f]/90 border-b border-white/5 px-4 md:px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Branding Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => handleNavClick('generator')}
        >
          <div className="relative flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-black text-lg md:text-xl italic tracking-tighter">KP</span>
            </div>
          </div>
          <div className="flex flex-col justify-center leading-tight">
            <span className="text-base md:text-xl font-black tracking-tight uppercase">AI THUMBNAILS</span>
            <span className="text-[7px] md:text-[8px] text-zinc-500 font-bold tracking-[0.3em] uppercase opacity-70">Studio • By KP</span>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
          <button 
            onClick={() => handleNavClick('generator')} 
            className={`transition-colors py-2 px-1 ${activeView === 'generator' ? 'text-red-600 border-b-2 border-red-600' : 'text-zinc-500 hover:text-white'}`}>
            Generator
          </button>
          <button 
            onClick={() => handleNavClick('trends')} 
            className={`transition-colors py-2 px-1 ${activeView === 'trends' ? 'text-red-600 border-b-2 border-red-600' : 'text-zinc-500 hover:text-white'}`}>
            Trends
          </button>
          <button 
            onClick={() => handleNavClick('gallery')} 
            className={`transition-colors py-2 px-1 ${activeView === 'gallery' ? 'text-red-600 border-b-2 border-red-600' : 'text-zinc-500 hover:text-white'}`}>
            Gallery
          </button>
          
          <div className="h-4 w-px bg-zinc-800"></div>

          {/* API Key Status / Pro Link */}
          <button 
            onClick={handleSelectKey}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${hasKey ? 'border-green-500/30 bg-green-500/5 text-green-500' : 'border-red-600/50 bg-red-600/10 text-red-500 hover:bg-red-600/20'}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${hasKey ? 'bg-green-500 animate-pulse' : 'bg-red-600'}`}></div>
            <span className="text-[9px] font-black uppercase tracking-widest">
              {hasKey ? 'Personal Key Active' : 'Link Personal Key (Fix Limits)'}
            </span>
          </button>
        </nav>

        {/* Mobile View Branding Only */}
        <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={handleSelectKey}
              className={`p-2 rounded-lg border ${hasKey ? 'border-green-500/30 text-green-500' : 'border-red-600/50 text-red-500'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
