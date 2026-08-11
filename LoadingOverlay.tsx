
import React, { useState, useEffect } from 'react';

interface LoadingOverlayProps {
  message?: string | null;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const defaultMessages = [
    "Analyzing your headshot...",
    "Scanning title sentiment...",
    "Applying cinematic lighting...",
    "Generating bold 3D typography...",
    "Blending highlights and shadows...",
    "Finalizing high-CTR design..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % defaultMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center text-center px-6">
      <div className="relative mb-12">
        <div className="w-32 h-32 border-4 border-zinc-800 border-t-red-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-red-600 rounded-2xl animate-pulse flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.5)]">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
      </div>
      
      <h3 className="text-3xl font-black tracking-tight mb-2 uppercase">
        {message ? "Updating Design" : "Crafting Masterpiece"}
      </h3>
      <p className="text-red-500 font-bold uppercase tracking-[0.2em] text-sm animate-pulse">
        {message || defaultMessages[messageIndex]}
      </p>
      
      <div className="mt-12 max-w-sm text-zinc-500 text-sm italic">
        "Top YouTubers spend up to 10 hours on a single thumbnail. We're doing it in seconds."
      </div>
    </div>
  );
};

export default LoadingOverlay;
