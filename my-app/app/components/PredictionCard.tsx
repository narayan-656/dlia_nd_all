import { LucideIcon, CheckCircle2 } from 'lucide-react';

interface Prediction {
  type: string;
  confidence: number;
  imageUrl: string;
}

interface PredictionCardProps {
  title: string;
  subtitle: string;
  prediction: Prediction;
  icon: LucideIcon;
  gradient: string;
}

export default function PredictionCard({
  title,
  subtitle,
  prediction,
  icon: Icon,
  gradient
}: PredictionCardProps) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-slate-700 overflow-hidden hover:border-slate-600 transition-all duration-500 animate-fadeIn">
      <div className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className={`p-3 bg-gradient-to-br ${gradient} rounded-xl`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{title}</h3>
              <p className="text-slate-400">{subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full border border-emerald-500/30">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-400 font-medium">Complete</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            <div className="relative overflow-hidden rounded-2xl border border-slate-700 group-hover:border-slate-600 transition-all duration-300">
              <img
                src={prediction.imageUrl}
                alt="Analyzed medical image"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h4 className="text-lg font-semibold text-slate-300">Detected Type</h4>
                <span className={`text-3xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                  {prediction.type}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Confidence Score</span>
                  <span className="text-2xl font-bold text-white">
                    {prediction.confidence.toFixed(1)}%
                  </span>
                </div>

                <div className="relative h-4 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${gradient} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${prediction.confidence}%` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
                </div>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
}
