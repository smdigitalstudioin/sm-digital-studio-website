import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProjectItem } from '../../types';
import { VIDEO_CATEGORIES } from '../../constants/data';
import { VideoEditorModal } from './VideoEditorModal';
import { Plus, Edit2, Trash2, Eye, EyeOff, Film, Sparkles, ExternalLink } from 'lucide-react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

export const VideosManager: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useSite();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<ProjectItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const allVideos = projects.filter((p) => p.category === 'Video Editing');
  const videoProjects =
    selectedSubcategory === 'All'
      ? allVideos
      : allVideos.filter((p) => p.subcategory === selectedSubcategory);

  const handleOpenAdd = () => {
    setEditingVideo(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (video: ProjectItem) => {
    setEditingVideo(video);
    setIsModalOpen(true);
  };

  const handleSave = (videoData: Omit<ProjectItem, 'id'> & { id?: string }) => {
    if (videoData.id) {
      updateProject(videoData.id, videoData);
    } else {
      addProject(videoData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">
            Video Production & Motion
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Video Editing Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage commercial brand videos, Instagram Reels / TikTok edits, cinematic cuts, and logo reveals.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Video Editing</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedSubcategory('All')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            selectedSubcategory === 'All'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Videos ({allVideos.length})
        </button>
        {VIDEO_CATEGORIES.map((cat) => {
          const count = allVideos.filter((p) => p.subcategory === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedSubcategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedSubcategory === cat
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat} {count > 0 && <span className="opacity-75">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Video Projects Grid */}
      {videoProjects.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
            <Film className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-heading text-slate-800">
            No video editing projects added yet.
          </h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
            Upload your commercial video edits, reels, motion graphics showreels, or promo campaigns to showcase them on the public site.
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-all"
          >
            + Add Your First Video Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videoProjects.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail Preview */}
                <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={resolveProjectImage(video.image, video.category, video.subcategory, video.title)}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => handleImageError(e, video.category, video.subcategory)}
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold">
                      {video.subcategory || 'Video Edit'}
                    </span>
                    {video.isFeatured && (
                      <span className="px-2.5 py-1 rounded-full bg-purple-600 text-white text-[10px] font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Featured
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        video.isPublished !== false
                          ? 'bg-emerald-500 text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      {video.isPublished !== false ? 'Published' : 'Draft'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{video.client || 'Agency Client'}</span>
                    <span>{video.year || '2026'}</span>
                  </div>

                  <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-purple-600 transition-colors">
                    {video.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {video.shortDescription || 'No description provided.'}
                  </p>

                  {video.toolsUsed && video.toolsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {video.toolsUsed.slice(0, 3).map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 text-[10px] font-semibold"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}

                  {video.liveUrl && (
                    <a
                      href={video.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-purple-600 hover:text-purple-700 font-semibold flex items-center gap-1 pt-1"
                    >
                      <span>Watch Video URL</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => updateProject(video.id, { isPublished: !video.isPublished })}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title={video.isPublished ? 'Unpublish video' : 'Publish video'}
                >
                  {video.isPublished ? (
                    <>
                      <EyeOff className="w-4 h-4 text-slate-500" />
                      <span className="text-[11px]">Unpublish</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 text-emerald-600" />
                      <span className="text-[11px] text-emerald-600">Publish</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(video)}
                    className="px-3.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  {deleteConfirmId === video.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          deleteProject(video.id);
                          setDeleteConfirmId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-2 py-1.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(video.id)}
                      className="p-2 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                      title="Delete Video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Video Modal */}
      <VideoEditorModal
        isOpen={isModalOpen}
        videoProject={editingVideo}
        onClose={() => {
          setIsModalOpen(false);
          setEditingVideo(null);
        }}
        onSave={handleSave}
        onDelete={(id) => {
          deleteProject(id);
          setIsModalOpen(false);
          setEditingVideo(null);
        }}
      />
    </div>
  );
};
