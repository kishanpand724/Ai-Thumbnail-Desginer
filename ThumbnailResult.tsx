import React, { useState } from 'react';
import { GenerationResult } from '../types';
import { Download, Share2, Sparkles, RefreshCw, PlusCircle, Sliders, ExternalLink, Search, X } from 'lucide-react';

interface ThumbnailResultProps {
  result: GenerationResult;
  onReset: () => void;
  onRegenerate: () => void;
  onRefine: (imageUrl: string, instruction: string, index: number) => void;
  onShowToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const ThumbnailResult: React.FC<ThumbnailResultProps> = ({
  result,
  onReset,
  onRegenerate,
  onRefine,
  onShowToast,
}) => {
  const [customizingIndex, setCustomizingIndex] = useState<number | null>(null);
  const [customInstruction, setCustomInstruction] = useState('');

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(15); } catch (e) {}
    }
  };

  const downloadImage = (url: string, index: number) => {
    triggerHaptic();
    const link = document.createElement('a');
    link.href = url;
    link.download = `ai-thumbnail-${index + 1}-${Date.now()}.png`;
    link.click();
    if (onShowToast) onShowToast("Saved thumbnail to Phone Storage!", "success");
  };

  const shareImage = async (url: string, index: number) => {
    triggerHaptic();
    if (navigator.share) {
      try {
        // Fetch base64 data to blob for sharing
        const res = await fetch(url);
        const blob = await res.blob();
        const file = new File([blob], `thumbnail-${index + 1}.png`, { type: 'image/png' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "AI Generated YouTube Thumbnail",
            text: "Check out this AI YouTube Thumbnail generated with Gemini 3 Pro!",
            files: [file],
          });
        } else {
          await navigator.share({
            title: "AI YouTube Thumbnail",
            url: window.location.href,
          });
        }
        if (onShowToast) onShowToast("Shared thumbnail successfully!", "success");
      } catch (err) {
        // cancelled share
      }
    } else {
      navigator.clipboard.writeText(url);
      if (onShowToast) onShowToast("Image data copied to clipboard!", "info");
    }
  };

  const handleApplyCustomization = () => {
    if (customizingIndex !== null && customInstruction.trim()) {
      triggerHaptic();
      onRefine(result.imageUrls[customizingIndex], customInstruction, customizingIndex);
      setCustomizingIndex(null);
      setCustomInstruction('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Grounding Search Analysis Card */}
      {result.analysis && (
        <div className="p-6 bg-blue-950/40 border border-blue-500/30 rounded-3xl space-y-3">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
            <Search className="w-4 h-4" /> YouTube Search Grounding Analysis
          </div>
          <div className="text-xs text-zinc-300 leading-relaxed max-h-32 overflow-y-auto">
            {result.analysis}
          </div>
          {result.sources && result.sources.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {result.sources.map((s, i) => (
                <a
                  key={i}
                  href={s.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-blue-900/40 text-[10px] font-bold text-blue-300 rounded-full border border-blue-500/30 flex items-center gap-1 hover:underline"
                >
                  <ExternalLink className="w-3 h-3" /> {s.title}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Action Toolbar */}
      <div className="flex justify-between items-center bg-[#161618] p-4 rounded-3xl border border-white/10">
        <div>
          <h2 className="text-base font-black uppercase text-white tracking-tight">Generated AI Variations</h2>
          <span className="text-[10px] text-zinc-400 font-bold uppercase">{result.aspectRatio} Ratio</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { triggerHaptic(); onRegenerate(); }}
            className="px-3.5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry
          </button>
          <button
            onClick={() => { triggerHaptic(); onReset(); }}
            className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-lg"
          >
            <PlusCircle className="w-3.5 h-3.5" /> New Project
          </button>
        </div>
      </div>

      {/* Generated Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {result.imageUrls.map((url, idx) => (
          <div key={idx} className="bg-[#161618] rounded-3xl border border-white/10 p-4 space-y-3 shadow-xl">
            <div className="flex justify-between items-center text-xs font-bold text-zinc-400 uppercase">
              <span>Variation {idx === 0 ? 'A' : 'B'}</span>
              <span className="px-2 py-0.5 bg-red-600/20 text-red-400 rounded-full text-[9px]">
                Gemini 3 Pro
              </span>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black group shadow-2xl">
              <img src={url} alt={`Variation ${idx}`} className="w-full object-cover" />
            </div>

            {/* Android Mobile Actions */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <button
                onClick={() => { triggerHaptic(); setCustomizingIndex(idx); }}
                className="py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
              >
                <Sliders className="w-3.5 h-3.5 text-purple-400" /> Refine
              </button>
              <button
                onClick={() => shareImage(url, idx)}
                className="py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-blue-400" /> Share
              </button>
              <button
                onClick={() => downloadImage(url, idx)}
                className="py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-colors shadow-md"
              >
                <Download className="w-3.5 h-3.5" /> Save
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Customize Bottom Sheet Modal */}
      {customizingIndex !== null && (
        <div className="fixed inset-0 z-[160] bg-black/90 backdrop-blur-md flex items-end justify-center p-0 sm:p-4">
          <div className="bg-[#161618] border-t sm:border border-white/10 w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 space-y-4 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" /> Refine AI Design
              </h3>
              <button onClick={() => setCustomizingIndex(null)} className="p-1 text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={result.imageUrls[customizingIndex]}
              className="w-full rounded-2xl border border-white/10 max-h-48 object-cover"
              alt="Target Variation"
            />

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase">AI Instruction Prompt</label>
              <textarea
                value={customInstruction}
                onChange={(e) => setCustomInstruction(e.target.value)}
                placeholder="e.g. 'Add a bright yellow neon glow around the text', 'Make background dark futuristic city'..."
                rows={3}
                className="w-full bg-[#0a0a0c] border border-white/10 rounded-2xl p-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              onClick={handleApplyCustomization}
              disabled={!customInstruction.trim()}
              className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white rounded-2xl font-bold uppercase text-xs tracking-wider transition-all"
            >
              Apply AI Refinements
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThumbnailResult;
