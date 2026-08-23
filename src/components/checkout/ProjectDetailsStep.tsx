import React from 'react';
import { ArrowRight, UploadCloud, RefreshCw, AlertCircle, FileCheck, Trash2 } from 'lucide-react';
import { ServiceCategory } from '../../types';

interface ProjectDetailsStepProps {
  selectedCategory: ServiceCategory | 'Custom';
  setSelectedCategory: (cat: ServiceCategory) => void;
  selectedTier: string;
  setSelectedTier: (tier: string) => void;
  serviceTitle: string;
  setServiceTitle: (title: string) => void;
  requirements: {
    projectTitle: string;
    details: string;
    referenceUrls: string;
    expectedDeliveryDate: string;
    colorPreferences: string;
    timeline: string;
    attachedFiles: { name: string; url: string; size?: string }[];
  };
  setRequirements: React.Dispatch<React.SetStateAction<any>>;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isUploadingFile: boolean;
  uploadError: string | null;
  onBack: () => void;
  onNext: () => void;
  stepNumber?: string;
  stepLabel?: string;
  stepTitle?: string;
  stepSubtitle?: string;
}

export const ProjectDetailsStep: React.FC<ProjectDetailsStepProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedTier,
  setSelectedTier,
  serviceTitle,
  setServiceTitle,
  requirements,
  setRequirements,
  handleFileUpload,
  isUploadingFile,
  uploadError,
  onBack,
  onNext,
  stepNumber = '4',
  stepLabel = 'Details',
  stepTitle = 'Project Details & Creative Brief',
  stepSubtitle = 'Specify your deliverables, goals, reference links, and upload project assets.',
}) => {
  const isFormValid = requirements.details.trim() !== '';

  return (
    <div className="bg-[#0B1224]/90 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-6">
      <div className="space-y-1">
        <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
          // STEP {stepNumber} OF 5 • {stepLabel.toUpperCase()}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
          {stepTitle}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm">
          {stepSubtitle}
        </p>
      </div>

      <div className="space-y-4">
        {/* Service and Tier Confirmation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#050B18] border border-slate-800">
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
              Selected Service *
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                const cat = e.target.value as ServiceCategory;
                setSelectedCategory(cat);
                if (cat === 'Websites') setServiceTitle('Full-Stack Custom Web Application');
                else if (cat === 'Dashboards') setServiceTitle('Executive Business Intelligence Dashboard');
                else if (cat === 'Design') setServiceTitle('Commercial Brand Poster & Identity Suite');
                else if (cat === 'Video Editing') setServiceTitle('Commercial 4K Video Editing & Motion FX');
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500 font-semibold"
            >
              <option value="Websites">Website (Business & Web App)</option>
              <option value="Dashboards">Dashboard (Analytics & BI)</option>
              <option value="Design">Poster / Graphic Design</option>
              <option value="Video Editing">Video Editing (Reels & Commercials)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-mono text-slate-400 uppercase font-semibold">
              Select Package Tier
            </label>
            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500 font-semibold"
            >
              <option value="Basic">Basic Tier</option>
              <option value="Standard">Standard Tier (Recommended)</option>
              <option value="Premium">Premium Tier (Enterprise)</option>
              <option value="Custom">Custom Scope</option>
            </select>
          </div>
        </div>

        {/* Project Headline */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
            Project Title / Working Headline
          </label>
          <input
            type="text"
            placeholder="e.g. Modern E-Commerce Store / High-Energy Brand Reel"
            value={requirements.projectTitle}
            onChange={(e) => setRequirements({ ...requirements, projectTitle: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Project Requirements * */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>Project Requirements & Key Objectives *</span>
            <span className="text-[10px] text-amber-400">Required</span>
          </label>
          <textarea
            rows={4}
            required
            placeholder="Describe the target audience, preferred style, required pages/sections, integrations, or specific video duration..."
            value={requirements.details}
            onChange={(e) => setRequirements({ ...requirements, details: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Reference URL & Expected Delivery Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
              Reference / Inspiration URL
            </label>
            <input
              type="text"
              placeholder="e.g. https://dribbble.com/..., competitor link"
              value={requirements.referenceUrls}
              onChange={(e) => setRequirements({ ...requirements, referenceUrls: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
              Expected Delivery Date
            </label>
            <input
              type="date"
              value={requirements.expectedDeliveryDate || ''}
              onChange={(e) => setRequirements({ ...requirements, expectedDeliveryDate: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {/* Brand Color Preferences */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
            Brand Color Preferences / Hex Codes
          </label>
          <input
            type="text"
            placeholder="e.g. Dark Navy #050B18, Electric Cyan #38BDF8, Amber Gold"
            value={requirements.colorPreferences}
            onChange={(e) => setRequirements({ ...requirements, colorPreferences: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* File / Asset Upload */}
        <div className="space-y-2">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
            File / Asset Upload (Brand Assets, Logos, Briefs, Footage)
          </label>
          <div className="border-2 border-dashed border-slate-800 hover:border-sky-500/50 rounded-2xl p-6 text-center bg-slate-900/40 transition-colors relative">
            <input
              type="file"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                {isUploadingFile ? <RefreshCw className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
              </div>
              <p className="text-xs font-bold text-white">
                {isUploadingFile ? 'Uploading asset securely...' : 'Click or Drag & Drop Assets to Upload'}
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                ZIP, PDF, PNG, JPG, MP4, Figma exports up to 15MB
              </p>
            </div>
          </div>

          {uploadError && (
            <p className="text-xs text-rose-400 font-mono flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              {uploadError}
            </p>
          )}

          {/* Uploaded Files List */}
          {requirements.attachedFiles.length > 0 && (
            <div className="space-y-1.5 pt-2">
              {requirements.attachedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs"
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-white truncate">{file.name}</span>
                    {file.size && <span className="text-slate-500 font-mono">({file.size})</span>}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRequirements((prev: any) => ({
                        ...prev,
                        attachedFiles: prev.attachedFiles.filter((_: any, i: number) => i !== idx),
                      }))
                    }
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800 cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          disabled={!isFormValid}
          onClick={onNext}
          className="flex-grow py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-sky-500/25 transition-all cursor-pointer"
        >
          <span>Proceed to Payment Structure & Gateway</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
