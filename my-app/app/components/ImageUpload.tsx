import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImageUpload: (file: File) => void;
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="py-8">
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative overflow-hidden cursor-pointer
          border-2 border-dashed rounded-3xl
          transition-all duration-300 ease-out
          ${isDragging
            ? 'border-cyan-500 bg-cyan-500/10 scale-105'
            : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800/50 hover:border-slate-600'
          }
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-emerald-500/5"></div>

        <div className="relative px-8 py-20 text-center space-y-6">
          <div className="flex justify-center">
            <div className={`
              p-6 rounded-2xl transition-all duration-300
              ${isDragging
                ? 'bg-gradient-to-br from-cyan-500 to-emerald-500 scale-110'
                : 'bg-gradient-to-br from-slate-700 to-slate-800'
              }
            `}>
              {isDragging ? (
                <ImageIcon className="w-12 h-12 text-white" />
              ) : (
                <Upload className="w-12 h-12 text-slate-300" />
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">
              {isDragging ? 'Drop your image here' : 'Upload Medical Image'}
            </h3>
            <p className="text-slate-400 max-w-md mx-auto">
              {isDragging
                ? 'Release to start AI analysis'
                : 'Drag and drop your image here, or click to browse'
              }
            </p>
          </div>

          

          <div className="pt-4">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50">
              Select Image
            </button>
          </div>

          <p className="text-xs text-slate-500 pt-4">
            Supports: JPG, PNG, JPEG • Max size: 10MB
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
}
