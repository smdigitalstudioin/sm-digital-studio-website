import React, { useState, useEffect } from 'react';
import { ProjectItem } from '../../types';
import { VIDEO_CATEGORIES } from '../../constants/data';
import { ImageUploader } from './ImageUploader';
import { X, Save, Trash2, Film, Video, Sparkles, Link as LinkIcon } from 'lucide-react';

interface VideoEditorModalProps {
  isOpen: boolean;
  videoProject?: ProjectItem | null;
  onClose: () => void;
  onSave: (videoData: Omit<ProjectItem, 'id'> & { id?: string }) => void;
  onDelete?: (id: string) => void;
}

export const VideoEditorModal: React.FC<VideoEditorModalProps> = ({
  isOpen,
  videoProject,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [subcategory, setSubcategory] = useState<string>(VIDEO_CATEGORIES[0]);
  const [shortDescription, setShortDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [image, setImage] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [toolsUsedText, setToolsUsedText] = useState('Premiere Pro, After Effects, DaVinci Resolve');
  const [featuresText, setFeaturesText] = useState('4K 60fps Ultra HD Delivery\nCustom Sound Design & Foley\nCinematic Color Grading\nDynamic Subtitles & Motion FX\nMulti-Format Export (16:9, 9:16, 1:1)');
  const [client, setClient] = useState('');
  const [year, setYear] = useState(new Date().getFullYear().toString());
  const [isFeatured, setIsFeatured] = useState(true);
  const [isPublished, setIsPublished] = useState(true);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (videoProject) {
      setTitle(videoProject.title || '');
      setSubcategory(videoProject.subcategory || VIDEO_CATEGORIES[0]);
      setShortDescription(videoProject.shortDescription || '');
      setLongDescription(videoProject.longDescription || '');
      setImage(videoProject.image || '');
      setLiveUrl(videoProject.liveUrl || '');
      setToolsUsedText(videoProject.toolsUsed?.join(', ') || 'Premiere Pro, After Effects, DaVinci Resolve');
      setFeaturesText(
        videoProject.features?.join('\n') ||
          '4K 60fps Ultra HD Delivery\nCustom Sound Design & Foley\nCinematic Color Grading\nDynamic Subtitles & Motion FX'
      );
      setClient(videoProject.client || '');
      setYear(videoProject.year || new Date().getFullYear().toString());
      setIsFeatured(videoProject.isFeatured ?? true);
      setIsPublished(videoProject.isPublished ?? true);
    } else {
      // Clean empty state for new video project
      setTitle('');
      setSubcategory(VIDEO_CATEGORIES[0]);
      setShortDescription('');
      setLongDescription('');
      setImage('');
      setLiveUrl('');
      setToolsUsedText('Premiere Pro, After Effects, DaVinci Resolve');
      setFeaturesText('4K 60fps Ultra HD Delivery\nCustom Sound Design & Foley\nCinematic Color Grading\nDynamic Subtitles & Motion FX');
      setClient('');
      setYear(new Date().getFullYear().toString());
      setIsFeatured(true);
      setIsPublished(true);
    }
  }, [videoProject, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Video Project Title is required.');
      return;
    }

    const toolsUsed = toolsUsedText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const features = featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    onSave({
      id: videoProject?.id,
      title: title.trim(),
      category: 'Video Editing',
      subcategory: subcategory.trim(),
      shortDescription: shortDescription.trim(),
      longDescription: longDescription.trim() || shortDescription.trim(),
      image,
      liveUrl: liveUrl.trim() || undefined,
      tags: ['Video Editing', subcategory, ...toolsUsed].filter(Boolean),
      toolsUsed,
      features,
      client: client.trim() || undefined,
      year: year.trim() || undefined,
      isFeatured,
      isPublished,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="px-8 py-6 bg-[#0F172A] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <span className="px-3 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-bold uppercase tracking-wider">
                Video & Motion Production
              </span>
              <h3 className="text-2xl font-bold font-heading mt-0.5">
                {videoProject ? 'Edit Video Project' : 'Add Video Editing Project'}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {/* Thumbnail / Poster Image Upload */}
          <ImageUploader
            label="Video Thumbnail / Poster Frame [UPLOAD]"
            imageUrl={image}
            onChange={(url) => setImage(url)}
            category="Video Editing"
            subcategory={subcategory}
            helperText="Upload a high-resolution video thumbnail, poster frame, or choose a sample template."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Video Project Title [TEXT] *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Hypercar Commercial 4K Brand Film"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Video Style / Subcategory [SELECT]
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {VIDEO_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Video Preview URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5 text-purple-600" />
              <span>Video Link / Player URL [URL]</span>
            </label>
            <input
              type="url"
              placeholder="https://youtube.com/watch?v=... or https://vimeo.com/... or Google Drive link"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p className="text-[11px] text-slate-400">
              Optional: Link to full video on YouTube, Vimeo, Instagram Reels, Google Drive or CDN.
            </p>
          </div>

          {/* Short Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Short Summary [TEXTAREA] (1-2 Sentences)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. High-energy cinematic 4K commercial edit with custom sound design, 3D typography, and color grading."
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Detailed Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Detailed Project Overview & Creative Brief
            </label>
            <textarea
              rows={3}
              placeholder="Explain the editing workflow, pacing techniques, sound design, and impact of the video..."
              value={longDescription}
              onChange={(e) => setLongDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Software & Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Editing Software Used (Comma separated)
              </label>
              <input
                type="text"
                placeholder="Premiere Pro, After Effects, DaVinci Resolve"
                value={toolsUsedText}
                onChange={(e) => setToolsUsedText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Client / Brand Name
              </label>
              <input
                type="text"
                placeholder="e.g. Apex Motorsports, Gymshark Creator"
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Key Deliverables / Features */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Deliverables & Video Highlights (1 per line)
            </label>
            <textarea
              rows={3}
              placeholder="4K 60fps Master Export&#10;Custom Sound Design & Audio Mixing&#10;Color Grading (Rec.709 & Log)&#10;Animated Lower Thirds & Captions"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Checkbox Options */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-800">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 border-slate-300"
              />
              <span>Feature on Homepage / Top Showcase</span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-800">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 border-slate-300"
              />
              <span>Published (Visible to Public Portfolio)</span>
            </label>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div>
              {videoProject?.id && onDelete && (
                <div>
                  {showDeleteConfirm ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-600 font-bold">Delete this video?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onDelete(videoProject.id);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                      >
                        Yes, Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(true)}
                      className="px-4 py-2 rounded-xl text-red-600 hover:bg-red-50 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Delete Video Project</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-lg shadow-purple-500/25 flex items-center gap-2 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Save Video Project</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
