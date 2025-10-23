import { Sparkles, Brain, Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <div className="container mx-auto px-6 py-16 text-center">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-full border border-slate-700 mb-4">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-slate-300">ML-Powered Analysis</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Upload Your Image
          </span>
          <br />
          <span className="text-white">
            Discover What It Reveals
          </span>
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Upload a medical image and let our state-of-the-art ML models identify the cancer type
          and provide detailed classification with confidence scores.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-3 p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
              <Brain className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="font-semibold text-white">Multi-Stage Detection</h3>
            <p className="text-sm text-slate-400 text-center">
              Two-tier classification for accurate results
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300">
            <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
              <Shield className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="font-semibold text-white">4 Cancer Types</h3>
            <p className="text-sm text-slate-400 text-center">
              Skin, Lung, Blood Cells, and Brain cancer detection
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-teal-500/50 transition-all duration-300">
            <div className="p-3 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-xl">
              <Zap className="w-6 h-6 text-teal-400" />
            </div>
            <h3 className="font-semibold text-white">Instant Analysis</h3>
            <p className="text-sm text-slate-400 text-center">
              Get results in seconds with confidence scores
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
