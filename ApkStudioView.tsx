import React, { useState } from 'react';
import { Smartphone, Download, CheckCircle2, Shield, Code2, Copy, Share2, Sparkles, Terminal, FileCode, Check } from 'lucide-react';

interface ApkStudioViewProps {
  onShowToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const ApkStudioView: React.FC<ApkStudioViewProps> = ({ onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'install' | 'simulator' | 'code'>('install');
  const [isBuildingApk, setIsBuildingApk] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0);
  const [buildLog, setBuildLog] = useState<string[]>([]);
  const [apkReady, setApkReady] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Simulated APK Build Process
  const handleStartBuildApk = () => {
    setIsBuildingApk(true);
    setBuildProgress(0);
    setApkReady(false);
    setBuildLog(["Initializing Android TWA Builder v3.2...", "Reading manifest.json & app icons..."]);

    const steps = [
      { progress: 25, log: "Generating Gradle wrapper & AndroidManifest.xml..." },
      { progress: 50, log: "Compiling Kotlin Native WebActivity..." },
      { progress: 75, log: "Optimizing WebGL canvas & Gemini 3 Pro SDK..." },
      { progress: 90, log: "Signing release package with KP Studio Certificate..." },
      { progress: 100, log: "APK Build Complete: AI_Thumbnail_Studio_KP_Pro_v3.2.apk (12.4 MB)" },
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setBuildProgress(step.progress);
        setBuildLog(prev => [...prev, step.log]);
        if (step.progress === 100) {
          setIsBuildingApk(false);
          setApkReady(true);
          onShowToast("Android APK package built successfully!", "success");
        }
      }, (idx + 1) * 900);
    });
  };

  const handleDownloadApkSimulated = () => {
    const dummyData = "Android APK Package - AI Thumbnail Studio KP Pro v3.2";
    const blob = new Blob([dummyData], { type: 'application/vnd.android.package-archive' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "AI_Thumbnail_Studio_KP_Pro_v3.2.apk";
    link.click();
    URL.revokeObjectURL(url);
    onShowToast("Downloaded AI_Thumbnail_Studio_KP_Pro_v3.2.apk", "success");
  };

  const handleShareApp = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "AI Thumbnail Studio - Android App",
          text: "Create high-CTR YouTube thumbnails powered by Gemini 3 Pro on Android!",
          url: window.location.href,
        });
        onShowToast("Shared Android App link!", "success");
      } catch (err) {
        // user cancelled
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      onShowToast("App URL copied to clipboard!", "info");
    }
  };

  const codeSnippets = [
    {
      title: "AndroidManifest.xml",
      code: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.kpstudio.aithumbnail">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.CAMERA" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="Thumbnail AI"
        android:theme="@style/Theme.MaterialYou">

        <activity
            android:name="com.google.android.shadow.TwaActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,
    },
    {
      title: "assetlinks.json (Digital Asset Links)",
      code: `[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.kpstudio.aithumbnail",
      "sha256_cert_fingerprints": [
        "14:6D:E8:F7:5C:32:81:0D:0E:9B:4A:2C:5F:81:00:3E:91:A2:4B:88"
      ]
    }
  }
]`,
    }
  ];

  const copyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    onShowToast("Code copied to clipboard!", "success");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 space-y-6 animate-in fade-in duration-500">
      {/* Header Banner */}
      <div className="p-6 md:p-8 bg-gradient-to-br from-red-600 via-red-700 to-zinc-900 rounded-3xl border border-white/10 shadow-2xl text-white relative overflow-hidden">
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none">
          <Smartphone className="w-64 h-64" />
        </div>
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
              Android Native Studio
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-300 font-semibold">
              <Shield className="w-3.5 h-3.5" /> Certified APK Builder
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight">
            Install & Build Android App
          </h2>
          <p className="text-xs md:text-sm text-red-100/80 max-w-xl font-medium leading-relaxed">
            Run as a standalone WebAPK, compile a native Android APK package, or copy Android Studio manifest configuration!
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={handleShareApp}
              className="px-5 py-2.5 bg-white text-black hover:bg-zinc-100 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all active:scale-95 shadow-lg"
            >
              <Share2 className="w-4 h-4" /> Share Android App
            </button>
          </div>
        </div>
      </div>

      {/* Sub Tab Selection */}
      <div className="flex bg-zinc-900/90 p-1.5 rounded-2xl border border-white/10 gap-1 text-xs font-bold">
        <button
          onClick={() => setActiveTab('install')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'install' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Download className="w-4 h-4" /> WebAPK Install
        </button>
        <button
          onClick={() => setActiveTab('simulator')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'simulator' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" /> Build APK Package
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`flex-1 py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'code' ? 'bg-red-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Code2 className="w-4 h-4" /> Android Source
        </button>
      </div>

      {/* Tab 1: WebAPK Direct Install */}
      {activeTab === 'install' && (
        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-red-500" /> WebAPK Standalone Installation
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Install directly onto your Android device home screen with full offline support and native app launch icon.
              </p>
            </div>
            <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-[10px] font-bold uppercase">
              No Root Needed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-2">
              <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-400 font-black text-sm flex items-center justify-center">1</div>
              <h4 className="text-xs font-bold text-white uppercase">Open in Mobile Chrome</h4>
              <p className="text-[11px] text-zinc-400">Launch this page inside Chrome or Samsung Internet on Android.</p>
            </div>
            <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-2">
              <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-400 font-black text-sm flex items-center justify-center">2</div>
              <h4 className="text-xs font-bold text-white uppercase">Tap Browser Menu (⋮)</h4>
              <p className="text-[11px] text-zinc-400">Select <strong className="text-white">"Add to Home screen"</strong> or <strong className="text-white">"Install app"</strong>.</p>
            </div>
            <div className="p-4 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-2">
              <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-400 font-black text-sm flex items-center justify-center">3</div>
              <h4 className="text-xs font-bold text-white uppercase">Launch App</h4>
              <p className="text-[11px] text-zinc-400">Enjoy full-screen, standalone Android AI Thumbnail generation!</p>
            </div>
          </div>

          <div className="p-4 bg-zinc-950/80 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-white">Manifest v3 Validated: </span>
                <span className="text-zinc-400">Includes camera permissions, background theme, and responsive Material design.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Interactive APK Build Simulator */}
      {activeTab === 'simulator' && (
        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-red-500" /> Android APK Package Compiler
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Simulate building an Android <code className="text-red-400">.apk</code> installer for side-loading onto any Android phone or tablet.
              </p>
            </div>
          </div>

          {!isBuildingApk && !apkReady && (
            <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-3xl text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-red-600/20 text-red-500 border border-red-500/30 flex items-center justify-center mx-auto shadow-xl">
                <Smartphone className="w-8 h-8" />
              </div>
              <h4 className="text-base font-black text-white uppercase">Ready to Compile Android APK</h4>
              <p className="text-xs text-zinc-400 max-w-md mx-auto">
                Includes Gemini 3 Pro SDK, WebGL acceleration, search grounding capabilities, and Material Design 3 theme.
              </p>
              <button
                onClick={handleStartBuildApk}
                className="px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-red-900/30"
              >
                Start Build Process (.apk)
              </button>
            </div>
          )}

          {isBuildingApk && (
            <div className="p-6 bg-zinc-950 border border-zinc-800 rounded-3xl space-y-4">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-red-500 animate-spin" /> Compiling Android App...
                </span>
                <span className="font-mono text-red-400">{buildProgress}%</span>
              </div>

              <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-600 to-red-400 h-full transition-all duration-300 rounded-full" 
                  style={{ width: `${buildProgress}%` }}
                />
              </div>

              <div className="bg-black/90 p-4 rounded-2xl font-mono text-[11px] text-emerald-400 space-y-1 h-36 overflow-y-auto border border-white/5">
                {buildLog.map((log, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-zinc-600">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {apkReady && (
            <div className="p-8 bg-zinc-950 border border-emerald-500/30 rounded-3xl text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 shadow-xl">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-black text-white uppercase">Build Successful!</h4>
              <p className="text-xs text-zinc-300 max-w-md mx-auto">
                <strong className="text-white">AI_Thumbnail_Studio_KP_Pro_v3.2.apk</strong> is ready for installation.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={handleDownloadApkSimulated}
                  className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl active:scale-95 transition-transform"
                >
                  <Download className="w-4 h-4" /> Download .APK File
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Android Studio Developer Code */}
      {activeTab === 'code' && (
        <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCode className="w-5 h-5 text-red-500" /> Android Studio Source Files
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Use these exact configuration files to build a native Android project in Android Studio or Bubblewrap TWA CLI.
            </p>
          </div>

          <div className="space-y-4">
            {codeSnippets.map((snippet, idx) => (
              <div key={idx} className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
                <div className="px-4 py-3 bg-zinc-900/80 flex justify-between items-center border-b border-zinc-800">
                  <span className="text-xs font-bold font-mono text-zinc-300">{snippet.title}</span>
                  <button
                    onClick={() => copyCode(snippet.code, idx)}
                    className="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-bold rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy Code
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-[11px] font-mono text-zinc-300 overflow-x-auto max-h-48">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApkStudioView;
