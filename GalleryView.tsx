import React, { useEffect, useState } from 'react';
import { storageService } from '../services/storageService';
import { Grid, Download, Share2, Trash2, HardDrive, Sparkles, Image as ImageIcon } from 'lucide-react';

interface GalleryViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onStorageChange?: () => void;
}

const GalleryView: React.FC<GalleryViewProps> = ({ onShowToast, onStorageChange }) => {
  const [history, setHistory] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const items = await storageService.getAllThumbnails();
      setHistory(items);
    } catch (e) {
      console.error("Failed to load history", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const clearHistory = async () => {
    if (confirm("Clear local gallery history from your device?")) {
      await storageService.clearAll();
      setHistory([]);
      if (onShowToast) onShowToast("Gallery history cleared", "info");
      if (onStorageChange) onStorageChange();
    }
  };

  const shareImage = async (url: string, index: number) => {
    if (navigator.share) {
      try {
        const res = await fetch(url);
        const blob = await res.blob();
        const file = new File([blob], `gallery-thumbnail-${index + 1}.png`, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: "AI YouTube Thumbnail", files: [file] });
        } else {
          await navigator.share({ title: "AI YouTube Thumbnail", url: window.location.href });
        }
      } catch (e) {
        // cancelled
      }
    } else {
      navigator.clipboard.writeText(url);
      if (onShowToast) onShowToast("Copied image data", "info");
    }
  };

  const downloadImage = (url: string, index: number) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `vault-thumbnail-${index + 1}-${Date.now()}.png`;
    link.click();
    if (onShowToast) onShowToast("Downloaded PNG to Phone", "success");
  };

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto py-20 text-center">
        <div className="w-10 h-10 border-4 border-zinc-800 border-t-red-600 rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Banner */}
      <div className="p-6 bg-[#161618] rounded-3xl border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-wider">
            <HardDrive className="w-4 h-4" /> IndexedDB Vault
          </div>
          <h2 className="text-xl md:text-2xl font-black uppercase text-white mt-1">
            Saved Thumbnails ({history.length})
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">Stored offline on device with unlimited capacity.</p>
        </div>

        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="px-4 py-2.5 bg-zinc-900 hover:bg-red-600 text-zinc-400 hover:text-white rounded-2xl text-xs font-bold uppercase tracking-wider border border-white/10 flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Clear Gallery
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="p-12 bg-[#161618] rounded-3xl border border-white/10 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center mx-auto text-zinc-600">
            <ImageIcon className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-white uppercase">Vault is Empty</h3>
          <p className="text-xs text-zinc-400 max-w-xs mx-auto">
            Your generated thumbnails will automatically be saved here on your Android device.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {history.map((url, idx) => (
            <div key={idx} className="bg-[#161618] rounded-3xl border border-white/10 overflow-hidden space-y-2 p-3 group shadow-lg">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
                <img src={url} className="w-full h-full object-cover" alt="Vault Thumbnail" loading="lazy" />
              </div>
              <div className="flex justify-between items-center px-1 pt-1">
                <span className="text-[10px] font-bold text-zinc-500 uppercase">
                  Item #{history.length - idx}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => shareImage(url, idx)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl transition-colors"
                    title="Share"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => downloadImage(url, idx)}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors shadow-md"
                    title="Download"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryView;
