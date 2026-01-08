
import React, { useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface FileUploaderProps {
  onImageSelect: (base64: string) => void;
  image: string | null;
  onClear: () => void;
  isProcessing: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onImageSelect, image, onClear, isProcessing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="w-full">
      {!image ? (
        <div
          onClick={triggerUpload}
          className="border-2 border-dashed border-slate-300 rounded-2xl p-12 flex flex-col items-center justify-center bg-white hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
        >
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">Upload Image</h3>
          <p className="text-slate-500 text-center max-w-xs mt-2">
            Click to browse or drag and drop your image (PNG, JPG, BMP) containing table data.
          </p>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
          <img src={image} alt="Preview" className="w-full max-h-[400px] object-contain bg-slate-100" />
          <button
            onClick={onClear}
            disabled={isProcessing}
            className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
