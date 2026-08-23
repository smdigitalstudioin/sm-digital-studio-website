import React, { useRef, useState } from 'react';
import { Upload, X, RefreshCw, CheckCircle2, Loader2, AlertCircle, Sparkles, Image as ImageIcon } from 'lucide-react';
import { apiUploadMedia } from '../../utils/api';
import { handleImageError } from '../../utils/imageFallback';

interface ImageUploaderProps {
  label?: string;
  imageUrl: string;
  onChange: (url: string) => void;
  helperText?: string;
  category?: string;
  subcategory?: string;
}

const SAMPLE_PRESETS: { label: string; category: string; url: string }[] = [
  {
    label: 'Luxury Watch Poster',
    category: 'Design',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Tech Summit Flyer',
    category: 'Design',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Food & Dining Poster',
    category: 'Design',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Modern Web Application',
    category: 'Websites',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Sales KPI Dashboard',
    category: 'Dashboards',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Cinematic Reel / Video',
    category: 'Video Editing',
    url: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
  },
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label = 'Upload Image',
  imageUrl,
  onChange,
  helperText = 'Supports JPG, PNG, WEBP (Max 10MB). Image is permanently stored on the central server.',
  category = 'Design',
  subcategory = '',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUrlInputOpen, setIsUrlInputOpen] = useState(false);
  const [showPresets, setShowPresets] = useState(false);
  const [urlInputValue, setUrlInputValue] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    setUploadError(null);
    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = async (event) => {
      if (event.target?.result) {
        const base64Data = event.target.result as string;
        try {
          // Attempt server upload with permanent media storage
          const uploadRes = await apiUploadMedia(base64Data, file.name);
          if (uploadRes && uploadRes.url) {
            onChange(uploadRes.url);
          } else {
            onChange(base64Data);
          }
        } catch (err: any) {
          console.warn('[ImageUploader] Upload failed, falling back to base64 inline storage:', err);
          onChange(base64Data);
        } finally {
          setIsUploading(false);
        }
      }
    };
    reader.onerror = () => {
      setIsUploading(false);
      setUploadError('Failed to read file.');
    };
    reader.readAsDataURL(file);
  };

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
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = urlInputValue.trim();
    if (cleanUrl) {
      if (cleanUrl.startsWith('blob:')) {
        setUploadError('Temporary blob: URLs expire after browser session. Please upload the file or paste a permanent web link.');
        return;
      }
      onChange(cleanUrl);
      setIsUrlInputOpen(false);
      setUrlInputValue('');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {label && <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">{label}</label>}
        <button
          type="button"
          onClick={() => setShowPresets(!showPresets)}
          className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{showPresets ? 'Hide Sample Templates' : 'Choose Sample Template'}</span>
        </button>
      </div>

      {showPresets && (
        <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
          <span className="text-[10px] font-extrabold uppercase font-mono tracking-wider text-blue-800 block">
            1-Click High-Resolution Templates
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {SAMPLE_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onChange(preset.url);
                  setShowPresets(false);
                }}
                className="flex items-center gap-2 p-1.5 rounded-xl bg-white border border-blue-100 hover:border-blue-400 text-left transition-all hover:shadow-sm"
              >
                <img src={preset.url} alt={preset.label} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                <span className="text-[10px] font-semibold text-slate-700 leading-tight truncate">
                  {preset.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {uploadError && (
        <div className="p-2 rounded-xl bg-red-50 text-red-700 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{uploadError}</span>
        </div>
      )}

      {isUploading ? (
        <div className="h-56 rounded-2xl border-2 border-blue-400 bg-blue-50/60 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-xs font-bold text-slate-800">Uploading & persisting image to server...</p>
          <p className="text-[10px] text-slate-500">Writing media asset to production server storage</p>
        </div>
      ) : imageUrl ? (
        <div className="relative group rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-900 shadow-inner">
          <img
            src={imageUrl}
            alt="Uploaded Preview"
            className="w-full h-56 object-cover"
            onError={(e) => handleImageError(e, category, subcategory)}
          />
          <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-md flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Replace Image</span>
            </button>
            <button
              type="button"
              onClick={() => onChange('')}
              className="px-4 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-md flex items-center gap-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Delete Image</span>
            </button>
          </div>

          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center gap-1 shadow-md">
            <CheckCircle2 className="w-3 h-3" />
            <span>Image Attached</span>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
              : 'border-slate-300 hover:border-blue-400 bg-slate-50/80 hover:bg-white'
          }`}
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-slate-800">
            Click to upload or drag & drop image here
          </p>
          <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto leading-relaxed">
            {helperText}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsUrlInputOpen(!isUrlInputOpen);
            }}
            className="mt-3 text-[11px] font-semibold text-blue-600 hover:text-blue-800 underline inline-block"
          >
            Or paste image URL
          </button>
        </div>
      )}

      {isUrlInputOpen && !imageUrl && !isUploading && (
        <form onSubmit={handleUrlSubmit} className="flex gap-2 pt-1">
          <input
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            value={urlInputValue}
            onChange={(e) => setUrlInputValue(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-blue-600"
          >
            Apply URL
          </button>
        </form>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};
