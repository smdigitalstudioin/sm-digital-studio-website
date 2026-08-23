import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProjectItem } from '../../types';
import { POSTER_CATEGORIES } from '../../constants/data';
import { PosterEditorModal } from './PosterEditorModal';
import { Plus, Edit2, Trash2, Eye, EyeOff, Image as ImageIcon, Sparkles } from 'lucide-react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

export const PostersManager: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useSite();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPoster, setEditingPoster] = useState<ProjectItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const allPosters = projects.filter((p) => p.category === 'Design');
  const posters =
    selectedSubcategory === 'All'
      ? allPosters
      : allPosters.filter((p) => p.subcategory === selectedSubcategory);

  const handleOpenAdd = () => {
    setEditingPoster(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (poster: ProjectItem) => {
    setEditingPoster(poster);
    setIsModalOpen(true);
  };

  const handleSave = (posterData: Omit<ProjectItem, 'id'> & { id?: string }) => {
    if (posterData.id) {
      updateProject(posterData.id, posterData);
    } else {
      addProject(posterData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            Graphic & Brand Design
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Poster Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Upload marketing posters, event graphics, festival flyers, and personal branding designs.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Poster</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedSubcategory('All')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
            selectedSubcategory === 'All'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Posters ({allPosters.length})
        </button>
        {POSTER_CATEGORIES.map((cat) => {
          const count = allPosters.filter((p) => p.subcategory === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedSubcategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedSubcategory === cat
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat} {count > 0 && <span className="opacity-75">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Posters Grid / List */}
      {posters.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto">
            <ImageIcon className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold font-heading text-slate-800">
            No poster uploaded yet.
          </h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
            Upload your promotional poster artwork, event campaign graphics, or branding assets to showcase them in the public portfolio.
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md"
          >
            + Upload Your First Poster
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posters.map((poster) => (
            <div
              key={poster.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Poster Image Preview */}
                <div className="relative h-64 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={resolveProjectImage(poster.image, poster.category, poster.subcategory, poster.title)}
                    alt={poster.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => handleImageError(e, poster.category, poster.subcategory)}
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold">
                      {poster.subcategory || 'Poster'}
                    </span>
                    {poster.isFeatured && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() =>
                      updateProject(poster.id, { isPublished: !(poster.isPublished ?? true) })
                    }
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-bold shadow-md backdrop-blur-md flex items-center gap-1.5 ${
                      poster.isPublished !== false
                        ? 'bg-emerald-600/90 text-white'
                        : 'bg-slate-800/90 text-slate-300'
                    }`}
                  >
                    {poster.isPublished !== false ? (
                      <>
                        <Eye className="w-3 h-3" />
                        <span>Published</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3 h-3" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold font-heading text-slate-900 line-clamp-1">
                    {poster.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {poster.shortDescription || 'No description provided.'}
                  </p>
                  {poster.client && (
                    <div className="text-[11px] font-medium text-slate-400 pt-1">
                      Client: <span className="text-slate-700 font-semibold">{poster.client}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenEdit(poster)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Poster</span>
                </button>

                {deleteConfirmId === poster.id ? (
                  <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded-xl">
                    <span className="text-[10px] font-bold text-red-700">Delete?</span>
                    <button
                      onClick={() => {
                        deleteProject(poster.id);
                        setDeleteConfirmId(null);
                      }}
                      className="px-2 py-0.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold"
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-2 py-0.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold"
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(poster.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete Poster"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Poster Editor Modal */}
      <PosterEditorModal
        isOpen={isModalOpen}
        poster={editingPoster}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteProject}
      />
    </div>
  );
};
