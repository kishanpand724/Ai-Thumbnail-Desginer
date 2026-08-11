import React from 'react';

interface AndroidDeviceFrameProps {
  children: React.ReactNode;
  enabled: boolean;
}

const AndroidDeviceFrame: React.FC<AndroidDeviceFrameProps> = ({ children, enabled }) => {
  if (!enabled) {
    return <div className="min-h-screen bg-[#000000] text-white flex flex-col">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] py-6 px-2 sm:px-4 flex items-center justify-center selection:bg-red-500/30">
      {/* Phone Hardware Shell */}
      <div className="relative w-full max-w-[440px] h-[880px] max-h-[92vh] bg-[#1a1a1e] rounded-[52px] p-3 shadow-[0_25px_70px_rgba(0,0,0,0.95)] border-4 border-[#2d2d35] flex flex-col transition-all duration-300">
        
        {/* Physical Buttons Simulation */}
        <div className="absolute -left-2.5 top-28 w-1.5 h-12 bg-zinc-700 rounded-l-sm" /> {/* Volume Up */}
        <div className="absolute -left-2.5 top-44 w-1.5 h-12 bg-zinc-700 rounded-l-sm" /> {/* Volume Down */}
        <div className="absolute -right-2.5 top-36 w-1.5 h-16 bg-red-600 rounded-r-sm" /> {/* Power Button */}

        {/* OLED Screen Area */}
        <div className="relative w-full h-full bg-[#000000] rounded-[42px] overflow-hidden flex flex-col border border-white/10 shadow-inner">
          
          {/* Punch Hole Camera Notch */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-[100] w-4 h-4 bg-black rounded-full ring-2 ring-zinc-800/80 flex items-center justify-center pointer-events-none">
            <div className="w-1.5 h-1.5 bg-[#0d1f2d] rounded-full" />
          </div>

          {/* Screen Content Container */}
          <div className="flex-grow flex flex-col h-full overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AndroidDeviceFrame;
