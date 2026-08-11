import React, { useState, useRef } from 'react';
import { ThumbnailData, AspectRatio, ImageSize } from '../types';
import { Sparkles, Camera, ImagePlus, Sliders, Layers, Search, Brain, Trash2, Edit3, X, Check } from 'lucide-react';

interface ThumbnailFormProps {
  onGenerate: (data: ThumbnailData) => void;
  accentColor?: string;
  onShowToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

interface ManagedImage {
  id: string;
  source: string;
  processed: string;
}

const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onGenerate, accentColor = 'red', onShowToast }) => {
  const [title, setTitle] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [imageSize, setImageSize] = useState<ImageSize>('1K');
  const [useThinking, setUseThinking] = useState(false);
  const [useSearch, setUseSearch] = useState(false);
  
  // Multiple Image States
  const [images, setImages] = useState<ManagedImage[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Editor Sub-State
  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [grayscale, setGrayscale] = useState(0);
  const [blur, setBlur] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const editImageRef = useRef<HTMLImageElement>(null);

  const triggerHaptic = () => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(12); } catch (e) {}
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      files.forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          const newImage: ManagedImage = {
            id: Math.random().toString(36).substr(2, 9),
            source: result,
            processed: result
          };
          setImages(prev => [...prev, newImage].slice(0, 4));
        };
        reader.readAsDataURL(file);
      });
      triggerHaptic();
      if (onShowToast) onShowToast("Subject image added", "info");
    }
    e.target.value = '';
  };

  const openEditor = (index: number) => {
    triggerHaptic();
    setEditingIndex(index);
    setZoom(1); setBrightness(100); setContrast(100); setSaturation(100); setGrayscale(0); setBlur(0); setPosition({ x: 0, y: 0 });
  };

  const handleApplyEdits = () => {
    if (editingIndex === null || !canvasRef.current || !editImageRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = editImageRef.current;
    
    const renderSize = 1024;
    canvas.width = renderSize; 
    canvas.height = renderSize;
    
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) blur(${blur}px)`;
    ctx.fillStyle = '#000000'; 
    ctx.fillRect(0, 0, renderSize, renderSize);
    
    const imgRatio = img.naturalWidth / img.naturalHeight;
    let drawW, drawH;
    
    if (imgRatio > 1) {
      drawH = renderSize * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = renderSize * zoom;
      drawH = drawW / imgRatio;
    }

    const scaleFactor = renderSize / 400; 
    const x = (renderSize - drawW) / 2 + (position.x * scaleFactor);
    const y = (renderSize - drawH) / 2 + (position.y * scaleFactor);
    
    ctx.drawImage(img, x, y, drawW, drawH);
    
    const result = canvas.toDataURL('image/png', 0.9);
    
    const updatedImages = [...images];
    updatedImages[editingIndex].processed = result;
    setImages(updatedImages);
    setEditingIndex(null);
    triggerHaptic();
    if (onShowToast) onShowToast("Image adjustments applied", "success");
  };

  const removeImage = (id: string) => {
    triggerHaptic();
    setImages(images.filter(img => img.id !== id));
  };

  const onMouseDown = (e: any) => {
    setIsDragging(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setDragStart({ x: clientX - position.x, y: clientY - position.y });
  };

  const onMouseMove = (e: any) => {
    if (!isDragging) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setPosition({ x: clientX - dragStart.x, y: clientY - dragStart.y });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerHaptic();
    onGenerate({ 
      title, 
      imageFile: null, 
      base64Images: images.map(img => img.processed), 
      aspectRatio, 
      imageSize, 
      useThinking, 
      useSearch 
    });
  };

  const filterString = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) blur(${blur}px)`;

  // Dynamic Theme Styling
  const getAccentBg = () => {
    switch (accentColor) {
      case 'purple': return 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-900/40';
      case 'emerald': return 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/40';
      case 'sapphire': return 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-900/40';
      default: return 'bg-red-600 hover:bg-red-700 text-white shadow-red-900/40';
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-6">
        
        {/* Card 1: Video Concept Title */}
        <div className="p-6 bg-[#161618] rounded-3xl border border-white/10 shadow-xl space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-500" /> Video Title & Concept
          </label>
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., 'I Built a Secret Gaming Setup in My Room for $100!'"
            rows={3}
            className="w-full bg-[#0a0a0c] border border-white/10 rounded-2xl p-4 text-white placeholder-zinc-600 text-base font-bold focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Card 2: Canvas Aspect Ratio & Quality */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Aspect Ratio Picker */}
          <div className="p-5 bg-[#161618] rounded-3xl border border-white/10 space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-zinc-400" /> Aspect Ratio
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['16:9', '9:16', '1:1'] as AspectRatio[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { triggerHaptic(); setAspectRatio(r); }}
                  className={`p-3 rounded-2xl border transition-all flex flex-col items-center gap-1.5 ${
                    aspectRatio === r
                      ? 'bg-red-600/20 border-red-500 text-white'
                      : 'bg-[#0a0a0c] border-white/5 text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <div className={`border-2 border-current rounded-sm ${r === '16:9' ? 'w-5 h-3' : r === '9:16' ? 'w-2.5 h-5' : 'w-4 h-4'}`} />
                  <span className="text-[10px] font-bold uppercase">{r}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quality Picker */}
          <div className="p-5 bg-[#161618] rounded-3xl border border-white/10 space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-zinc-400" /> Resolution Quality
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { triggerHaptic(); setImageSize('1K'); }}
                className={`p-3.5 rounded-2xl border text-xs font-bold transition-all ${
                  imageSize === '1K'
                    ? 'bg-red-600/20 border-red-500 text-white'
                    : 'bg-[#0a0a0c] border-white/5 text-zinc-400'
                }`}
              >
                Standard (Fast)
              </button>
              <button
                type="button"
                onClick={() => { triggerHaptic(); setImageSize('2K'); }}
                className={`p-3.5 rounded-2xl border text-xs font-bold transition-all ${
                  imageSize === '2K'
                    ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-lg'
                    : 'bg-[#0a0a0c] border-white/5 text-zinc-400'
                }`}
              >
                Pro Quality (2K)
              </button>
            </div>
          </div>
        </div>

        {/* Card 3: Subjects Gallery & Native Camera Input */}
        <div className="p-6 bg-[#161618] rounded-3xl border border-white/10 space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <ImagePlus className="w-4 h-4 text-zinc-400" /> Add Subject Photos ({images.length}/4)
            </label>
            <span className="text-[10px] text-zinc-500">Attach person or object</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <div key={img.id} className="relative aspect-video rounded-2xl overflow-hidden border border-white/20 bg-black group shadow-md">
                <img src={img.processed} className="w-full h-full object-cover" alt="Subject" />
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditor(idx)}
                    className="p-1.5 bg-white text-black rounded-xl hover:scale-110 transition-transform"
                    title="Adjust image"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    className="p-1.5 bg-red-600 text-white rounded-xl hover:scale-110 transition-transform"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {images.length < 4 && (
              <div className="flex gap-2">
                {/* File Picker */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 aspect-video rounded-2xl border-2 border-dashed border-white/15 bg-[#0a0a0c] hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-white"
                >
                  <ImagePlus className="w-5 h-5 text-red-500" />
                  <span className="text-[9px] font-bold uppercase">Gallery</span>
                </button>

                {/* Android Camera Capture */}
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="flex-1 aspect-video rounded-2xl border-2 border-dashed border-white/15 bg-[#0a0a0c] hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-1 text-zinc-400 hover:text-white"
                >
                  <Camera className="w-5 h-5 text-emerald-400" />
                  <span className="text-[9px] font-bold uppercase">Camera</span>
                </button>
              </div>
            )}
          </div>

          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" multiple className="hidden" />
          <input type="file" ref={cameraInputRef} onChange={handleFileChange} accept="image/*" capture="environment" className="hidden" />
        </div>

        {/* Card 4: AI Grounding & Intelligence Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => { triggerHaptic(); setUseSearch(!useSearch); }}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
              useSearch ? 'bg-blue-600/20 border-blue-500 text-blue-300' : 'bg-[#161618] border-white/10 text-zinc-400'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <Search className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-xs font-bold uppercase">Google Trend Search</div>
                <div className="text-[10px] text-zinc-500">Live Web Grounding</div>
              </div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${useSearch ? 'bg-blue-600 border-blue-600' : 'border-zinc-600'}`}>
              {useSearch && <Check className="w-3 h-3 text-white" />}
            </div>
          </button>

          <button
            type="button"
            onClick={() => { triggerHaptic(); setUseThinking(!useThinking); }}
            className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
              useThinking ? 'bg-purple-600/20 border-purple-500 text-purple-300' : 'bg-[#161618] border-white/10 text-zinc-400'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <Brain className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-xs font-bold uppercase">AI Strategy Reasoning</div>
                <div className="text-[10px] text-zinc-500">CTR Thinking Engine</div>
              </div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${useThinking ? 'bg-purple-600 border-purple-600' : 'border-zinc-600'}`}>
              {useThinking && <Check className="w-3 h-3 text-white" />}
            </div>
          </button>
        </div>

        {/* Main CTA Button */}
        <button
          type="submit"
          className={`w-full py-4 rounded-3xl font-black text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl transition-all active:scale-95 ${getAccentBg()}`}
        >
          <Sparkles className="w-5 h-5" /> Generate AI Thumbnails
        </button>
      </form>

      {/* Editor Bottom Sheet Modal */}
      {editingIndex !== null && (
        <div className="fixed inset-0 z-[160] bg-black/90 backdrop-blur-md flex items-end justify-center p-0 sm:p-4">
          <div className="bg-[#161618] border-t sm:border border-white/10 w-full max-w-xl rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-300 flex flex-col max-h-[90vh]">
            
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-zinc-900">
              <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <Sliders className="w-4 h-4 text-red-500" /> Image Adjuster
              </h3>
              <button onClick={() => setEditingIndex(null)} className="p-1 text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow bg-black relative min-h-[260px] flex items-center justify-center overflow-hidden cursor-move"
                 onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={() => setIsDragging(false)} 
                 onTouchStart={onMouseDown} onTouchMove={onMouseMove} onTouchEnd={() => setIsDragging(false)}>
              
              <img ref={editImageRef} src={images[editingIndex].source} className="absolute pointer-events-none select-none origin-center"
                  style={{ 
                    transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px)) scale(${zoom})`, 
                    filter: filterString, 
                    left: '50%', 
                    top: '50%', 
                    maxWidth: '100%', 
                    maxHeight: '100%' 
                  }} alt="Subject Edit" />
            </div>

            <div className="p-5 space-y-4 bg-zinc-900 overflow-y-auto max-h-[40vh]">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-zinc-400">
                  <span>Zoom / Scale</span>
                  <span className="text-white">{Math.round(zoom * 100)}%</span>
                </div>
                <input type="range" min="0.5" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(parseFloat(e.target.value))} className="w-full accent-red-500" />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">Exposure</span>
                  <input type="range" min="50" max="200" value={brightness} onChange={(e) => setBrightness(parseInt(e.target.value))} className="w-full accent-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">Vibrance</span>
                  <input type="range" min="0" max="250" value={saturation} onChange={(e) => setSaturation(parseInt(e.target.value))} className="w-full accent-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">Contrast</span>
                  <input type="range" min="50" max="200" value={contrast} onChange={(e) => setContrast(parseInt(e.target.value))} className="w-full accent-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">Soft Focus</span>
                  <input type="range" min="0" max="10" step="0.5" value={blur} onChange={(e) => setBlur(parseFloat(e.target.value))} className="w-full accent-white" />
                </div>
              </div>

              <button onClick={handleApplyEdits} className="w-full py-3 bg-red-600 text-white rounded-2xl font-bold uppercase text-xs tracking-wider hover:bg-red-700 transition-colors">
                Apply Adjustments
              </button>
            </div>
            <canvas ref={canvasRef} className="hidden" />
          </div>
        </div>
      )}
    </>
  );
};

export default ThumbnailForm;
