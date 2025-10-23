"use client";
import { useState } from 'react';
import { Brain, Activity, Sparkles, ChevronRight } from 'lucide-react';
import ImageUpload from './ImageUpload';
import PredictionCard from './PredictionCard';
import Hero from './Hero';
import axios from 'axios';

interface Prediction {
  type: string;
  confidence: number;
  imageUrl: string;
}

export default function App() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [mainPrediction, setMainPrediction] = useState<Prediction | null>(null);
  const [specificPrediction, setSpecificPrediction] = useState<Prediction | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  
const handleImageUpload = async (file: File) => {
  const imageUrl = URL.createObjectURL(file);
  setUploadedImage(imageUrl);
  setMainPrediction(null);
  setSpecificPrediction(null);
  setIsProcessing(true);

  const formData = new FormData();
  formData.append("image", file);

  try {
    const { data } = await axios.post("http://127.0.0.1:5000/predict", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (data.error) throw new Error(data.error);

    setTimeout(() => {
      setMainPrediction({
        type: data.detected_organ,
        confidence: data.organ_confidence,
        imageUrl,
      });

      setSpecificPrediction({
        type: data.final_prediction,
        confidence: data.final_confidence,
        imageUrl,
      });

      setIsProcessing(false);
    }, 3000);
    } catch (err) {
      console.error("Prediction error:", err);
      alert("Prediction failed. Please check Flask server logs.");
      setIsProcessing(false);
    }
  };

    const handleReset = () => {
      setUploadedImage(null);
      setMainPrediction(null);
      setSpecificPrediction(null);
      setIsProcessing(false);
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent"></div>

      <div className="relative">
        <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              MedScan
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Activity className="w-4 h-4" />
            <span>ML-Powered Detection</span>
          </div>
        </nav>

        {!uploadedImage && <Hero />}

        <div className="container mx-auto px-6 pb-20">
          {!uploadedImage ? (
            <div className="max-w-2xl mx-auto">
              <ImageUpload onImageUpload={handleImageUpload} />
            </div>
          ) : (
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Analysis Results</h2>
                  <p className="text-slate-400">ML-powered cancer type detection and classification</p>
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                >
                  Upload New Image
                </button>
              </div>

              {isProcessing && (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin"></div>
                    <Sparkles className="w-8 h-8 text-cyan-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <p className="text-lg text-slate-300">Analyzing image...</p>
                </div>
              )}

              {mainPrediction && (
                <div className="space-y-8">
                  <PredictionCard
                    title="Primary Classification"
                    subtitle="Detected Organ"
                    prediction={mainPrediction}
                    icon={Brain}
                    gradient="from-cyan-500 to-blue-500"
                  />

                  {specificPrediction && (
                    <>
                      <div className="flex items-center justify-center">
                        <div className="flex items-center gap-2 text-slate-500">
                          <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-slate-700"></div>
                          <ChevronRight className="w-5 h-5" />
                          <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-slate-700"></div>
                        </div>
                      </div>

                      <PredictionCard
                        title="Specialized Classification"
                        subtitle="Specific Cancer Subtype"
                        prediction={specificPrediction}
                        icon={Activity}
                        gradient="from-emerald-500 to-teal-500"
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
