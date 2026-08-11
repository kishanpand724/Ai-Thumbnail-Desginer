import React, { useState, useEffect } from 'react';
import { ThumbnailData, GenerationResult } from './types';
import { geminiService } from './services/geminiService';
import { storageService } from './services/storageService';
import AndroidDeviceFrame from './components/AndroidDeviceFrame';
import AndroidTopBar from './components/AndroidTopBar';
import AndroidBottomNav, { AndroidNavTab } from './components/AndroidBottomNav';
import AndroidDrawer from './components/AndroidDrawer';
import AndroidToast, { ToastMessage } from './components/AndroidToast';
import ThumbnailForm from './components/ThumbnailForm';
import ThumbnailResult from './components/ThumbnailResult';
import LoadingOverlay from './components/LoadingOverlay';
import TrendsView from './components/TrendsView';
import GalleryView from './components/GalleryView';
import ApkStudioView from './components/ApkStudioView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AndroidNavTab>('generator');
  const [isPhoneFrame, setIsPhoneFrame] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [accentColor, setAccentColor] = useState<string>('red');
  const [hasKey, setHasKey] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [quotaError, setQuotaError] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [lastData, setLastData] = useState<ThumbnailData | null>(null);
  
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [storageSizeMB, setStorageSizeMB] = useState('0.0');

  // Check selected key status
  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
    window.addEventListener('focus', checkKey);
    return () => window.removeEventListener('focus', checkKey);
  }, []);

  // Calculate vault storage size
  const updateStorageSize = async () => {
    try {
      const items = await storageService.getAllThumbnails();
      let totalBytes = 0;
      items.forEach(url => { totalBytes += url.length; });
      setStorageSizeMB((totalBytes / (1024 * 1024)).toFixed(1));
    } catch (e) {
      setStorageSizeMB('0.0');
    }
  };

  useEffect(() => {
    updateStorageSize();
  }, [result]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    setToast({ id: Math.random().toString(), message, type });
  };

  const handleGenerate = async (data: ThumbnailData) => {
    if (!data.title.trim()) {
      setError("Please enter a video title.");
      showToast("Please enter a video title.", "error");
      return;
    }

    setLoading(true);
    setError(null);
    setQuotaError(false);
    setLastData(data);

    try {
      let currentTitle = data.title;
      let trendAnalysis = "";
      let trendSources: any[] = [];

      if (data.useSearch) {
        setLoadingMessage("Grounding with Google Search Trends...");
        const trendData = await geminiService.analyzeTrends(data.title);
        currentTitle = trendData.suggestedTitle;
        trendAnalysis = trendData.analysis;
        trendSources = trendData.sources;
      }

      setLoadingMessage("Generating AI Thumbnails with Gemini 3 Pro...");
      
      const isPro = data.imageSize === '2K' || data.imageSize === '4K';

      const [url1, url2] = await Promise.all([
        geminiService.generateThumbnail(currentTitle, data.base64Images, 'A', data.aspectRatio, data.imageSize, data.useThinking, isPro),
        geminiService.generateThumbnail(currentTitle, data.base64Images, 'B', data.aspectRatio, data.imageSize, data.useThinking, isPro)
      ]);

      const newResult = {
        imageUrls: [url1, url2],
        timestamp: Date.now(),
        aspectRatio: data.aspectRatio,
        analysis: trendAnalysis,
        sources: trendSources
      };
      
      setResult(newResult);
      await storageService.saveThumbnails([url1, url2]);
      updateStorageSize();
      showToast("Generated 2 AI Thumbnail Variations!", "success");
    } catch (err: any) {
      console.error(err);
      const isQuota = err.message?.toLowerCase().includes('quota') || 
                      err.message?.toLowerCase().includes('exhausted') || 
                      err.message?.toLowerCase().includes('429');
      
      if (isQuota) {
        setQuotaError(true);
        setError("API Limit Reached. The shared key is exhausted.");
        showToast("Shared key quota limit reached. Please link your key.", "error");
      } else {
        setError(err.message || "An unexpected error occurred. Please try again.");
        showToast("Generation error occurred.", "error");
      }
    } finally {
      setLoading(false);
      setLoadingMessage(null);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setError(null);
      setQuotaError(false);
      setHasKey(true);
      showToast("Key dialog opened", "info");
      if (lastData) handleGenerate(lastData);
    }
  };

  const handleRefine = async (imageUrl: string, instruction: string, index: number) => {
    if (!result) return;
    setLoading(true);
    setLoadingMessage("Refining thumbnail with AI...");
    setError(null);

    try {
      const refinedUrl = await geminiService.refineThumbnail(imageUrl, instruction, result.aspectRatio);
      const newUrls = [...result.imageUrls];
      newUrls[index] = refinedUrl;
      setResult({ ...result, imageUrls: newUrls, timestamp: Date.now() });
      await storageService.saveThumbnails([refinedUrl]);
      updateStorageSize();
      showToast("Refined thumbnail design!", "success");
    } catch (err: any) {
      setError("Customization failed. Limits might be reached.");
      showToast("Customization failed.", "error");
    } finally {
      setLoading(false);
      setLoadingMessage(null);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'trends':
        return (
          <TrendsView 
            onShowToast={showToast} 
            onUseTopic={(topic) => {
              setActiveTab('generator');
              setResult(null);
              showToast(`Selected topic: "${topic}"`, "info");
            }} 
          />
        );
      case 'gallery':
        return (
          <GalleryView 
            onShowToast={showToast} 
            onStorageChange={updateStorageSize} 
          />
        );
      case 'apk':
        return (
          <ApkStudioView 
            onShowToast={showToast} 
          />
        );
      default:
        if (result) {
          return (
            <ThumbnailResult 
              result={result} 
              onReset={() => { setResult(null); setError(null); }} 
              onRegenerate={() => lastData && handleGenerate(lastData)}
              onRefine={handleRefine}
              onShowToast={showToast}
            />
          );
        }
        return (
          <div className="w-full">
            <div className="text-center mb-8 px-2">
              <span className="px-3 py-1 rounded-full bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-bold uppercase tracking-widest inline-block mb-3">
                Android Native AI Studio
              </span>
              <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
                AI <span className="text-red-600">THUMBNAIL</span> MAKER
              </h1>
              <p className="text-xs md:text-sm text-zinc-400 max-w-lg mx-auto mt-2 font-medium">
                Generate high-CTR YouTube thumbnails using Gemini 3 Pro image models and search grounding.
              </p>
            </div>

            <ThumbnailForm 
              onGenerate={handleGenerate} 
              accentColor={accentColor} 
              onShowToast={showToast} 
            />

            {error && (
              <div className="mt-6 p-6 bg-red-950/40 border border-red-500/40 rounded-3xl text-center space-y-3">
                <h4 className="text-sm font-bold text-red-300 uppercase">Service Interruption</h4>
                <p className="text-xs text-zinc-300 max-w-md mx-auto">
                  {quotaError ? "Shared quota exhausted for this minute. Wait 60s or link your personal key for unlimited access." : error}
                </p>
                <div className="flex justify-center gap-3 pt-1">
                  {lastData && (
                    <button onClick={() => handleGenerate(lastData)} className="px-4 py-2 bg-white text-black rounded-xl font-bold text-xs uppercase">
                      Retry Now
                    </button>
                  )}
                  <button onClick={handleSelectKey} className="px-4 py-2 bg-red-600 text-white rounded-xl font-bold text-xs uppercase">
                    Link My Key
                  </button>
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <AndroidDeviceFrame enabled={isPhoneFrame}>
      {/* Top Bar */}
      <AndroidTopBar
        onOpenDrawer={() => setIsDrawerOpen(true)}
        isPhoneFrame={isPhoneFrame}
        onTogglePhoneFrame={() => setIsPhoneFrame(!isPhoneFrame)}
        hasKey={hasKey}
        onSelectKey={handleSelectKey}
        accentColor={accentColor}
        onSelectAccent={setAccentColor}
      />

      {/* Main Content Viewport */}
      <main className="flex-grow p-4 md:p-6 overflow-y-auto">
        {renderTabContent()}
      </main>

      {/* Navigation Bar */}
      <AndroidBottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        accentColor={accentColor}
      />

      {/* Side Drawer */}
      <AndroidDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isPhoneFrame={isPhoneFrame}
        onTogglePhoneFrame={() => setIsPhoneFrame(!isPhoneFrame)}
        hasKey={hasKey}
        onSelectKey={handleSelectKey}
        accentColor={accentColor}
        onSelectAccent={setAccentColor}
        storageSizeMB={storageSizeMB}
        onClearStorage={async () => {
          await storageService.clearAll();
          updateStorageSize();
          setResult(null);
          showToast("Vault storage cleared", "info");
        }}
      />

      {/* Toast System */}
      <AndroidToast toast={toast} onDismiss={() => setToast(null)} />

      {/* Loading Overlay */}
      {loading && <LoadingOverlay message={loadingMessage} />}
    </AndroidDeviceFrame>
  );
};

export default App;
