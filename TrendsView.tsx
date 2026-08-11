import React, { useEffect, useState } from 'react';
import { geminiService } from '../services/geminiService';
import { TrendingUp, Sparkles, RefreshCw, Flame, Lightbulb, ArrowRight } from 'lucide-react';

interface TrendsViewProps {
  onShowToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onUseTopic?: (topic: string) => void;
}

const TrendsView: React.FC<TrendsViewProps> = ({ onShowToast, onUseTopic }) => {
  const [trends, setTrends] = useState<{ title: string; trend: string; strategy: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTrends = async () => {
    setLoading(true);
    try {
      const data = await geminiService.getGlobalTrends();
      setTrends(data);
      if (onShowToast) onShowToast("Updated YouTube Search Trends", "info");
    } catch (e) {
      console.error(e);
      if (onShowToast) onShowToast("Failed to load trends", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrends();
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      
      {/* Header Banner */}
      <div className="p-6 bg-gradient-to-br from-zinc-900 to-black rounded-3xl border border-white/10 flex justify-between items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-red-500 uppercase tracking-wider">
            <Flame className="w-4 h-4 fill-red-500" /> YouTube Search Grounding
          </div>
          <h2 className="text-xl md:text-2xl font-black uppercase text-white mt-1">
            Trending Video Topics
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">Real-time viral topics and recommended thumbnail strategies.</p>
        </div>
        <button
          onClick={fetchTrends}
          disabled={loading}
          className="p-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-2xl border border-white/10 transition-colors active:scale-95"
          title="Refresh Trends"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin text-red-500' : ''}`} />
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-40 bg-[#161618] rounded-3xl border border-white/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trends.map((item, idx) => (
            <div key={idx} className="bg-[#161618] p-5 rounded-3xl border border-white/10 space-y-3 hover:border-red-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-[10px] font-bold text-zinc-500 uppercase">
                  <span className="px-2.5 py-0.5 bg-red-600/20 text-red-400 rounded-full">
                    Rank #{idx + 1}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <TrendingUp className="w-3 h-3" /> High CTR
                  </span>
                </div>
                <h3 className="text-base font-bold text-white uppercase mt-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {item.trend}
                </p>
              </div>

              <div className="p-3 bg-[#0a0a0c] rounded-2xl border border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-red-400 uppercase flex items-center gap-1">
                  <Lightbulb className="w-3 h-3" /> Thumbnail Visual Strategy
                </span>
                <p className="text-xs italic text-zinc-300">"{item.strategy}"</p>
              </div>

              {onUseTopic && (
                <button
                  onClick={() => onUseTopic(item.title)}
                  className="w-full py-2.5 bg-zinc-800 hover:bg-red-600 text-zinc-200 hover:text-white rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors active:scale-95"
                >
                  Create Thumbnail For Topic <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendsView;
