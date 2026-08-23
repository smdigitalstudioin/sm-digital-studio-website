import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProjectItem, ServiceCategory } from '../../types';
import { ProjectEditorModal } from './ProjectEditorModal';
import { PosterEditorModal } from './PosterEditorModal';
import { DashboardEditorModal } from './DashboardEditorModal';
import { VideoEditorModal } from './VideoEditorModal';
import { Plus, Search, Edit2, Trash2, Eye, EyeOff, Sparkles, FolderKanban, Film } from 'lucide-react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

export const ProjectsManager: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useSite();
  const [filterCategory, setFilterCategory] = useState<'All' | ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeModalType, setActiveModalType] = useState<'generic' | 'poster' | 'dashboard' | 'video' | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (filterCategory !== 'All' && p.category !== filterCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchDesc = p.shortDescription.toLowerCase().includes(q);
      const matchSub = p.subcategory?.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchSub) return false;
    }
    return true;
  });

  const handleOpenAdd = (type: 'generic' | 'poster' | 'dashboard' | 'video' = 'generic') => {
    setEditingProject(null);
    setActiveModalType(type);
  };

  const handleOpenEdit = (project: ProjectItem) => {
    setEditingProject(project);
    if (project.category === 'Design') {
      setActiveModalType('poster');
    } else if (project.category === 'Dashboards') {
      setActiveModalType('dashboard');
    } else if (project.category === 'Video Editing') {
      setActiveModalType('video');
    } else {
      setActiveModalType('generic');
    }
  };

  const handleSave = (projectData: Omit<ProjectItem, 'id'> & { id?: string }) => {
    if (projectData.id) {
      updateProject(projectData.id, projectData);
    } else {
      addProject(projectData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
              Portfolio & Work Repository
            </span>
            <h2 className="text-2xl font-extrabold font-heading text-slate-900">
              All Projects ({projects.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleOpenAdd('generic')}
              className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>+ Website</span>
            </button>
            <button
              onClick={() => handleOpenAdd('poster')}
              className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>+ Poster</span>
            </button>
            <button
              onClick={() => handleOpenAdd('video')}
              className="px-3.5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/20 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>+ Video Editing</span>
            </button>
            <button
              onClick={() => handleOpenAdd('dashboard')}
              className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>+ Dashboard</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-100">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'Websites', 'Dashboards', 'Design', 'Video Editing'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterCategory === cat
                    ? 'bg-[#0F172A] text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat === 'Design' ? 'Posters & Design' : cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Projects List / Table */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-4">
          <FolderKanban className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold font-heading text-slate-800">No projects added yet.</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto">
            You have no projects matching this category. Click one of the buttons above to add your own real project.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Project / Artwork</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Featured</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProjects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-900 overflow-hidden shrink-0 border border-slate-200">
                          <img
                            src={resolveProjectImage(proj.image, proj.category, proj.subcategory, proj.title)}
                            alt={proj.title}
                            className="w-full h-full object-cover"
                            onError={(e) => handleImageError(e, proj.category, proj.subcategory)}
                          />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm">{proj.title}</div>
                          <div className="text-slate-500 text-[11px] line-clamp-1 max-w-sm">
                            {proj.shortDescription || 'No description'}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full bg-slate-100 font-bold text-slate-700">
                        {proj.category}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          updateProject(proj.id, { isFeatured: !proj.isFeatured })
                        }
                        className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-colors ${
                          proj.isFeatured
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>{proj.isFeatured ? 'Featured' : 'Standard'}</span>
                      </button>
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() =>
                          updateProject(proj.id, { isPublished: !(proj.isPublished ?? true) })
                        }
                        className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 transition-colors ${
                          proj.isPublished !== false
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {proj.isPublished !== false ? (
                          <>
                            <Eye className="w-3 h-3" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3 h-3" />
                            <span>Unpublished</span>
                          </>
                        )}
                      </button>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(proj)}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        {deleteConfirmId === proj.id ? (
                          <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded-xl">
                            <span className="text-[10px] font-bold text-red-700">Delete?</span>
                            <button
                              onClick={() => {
                                deleteProject(proj.id);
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
                            onClick={() => setDeleteConfirmId(proj.id)}
                            className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Render correct modal based on activeModalType */}
      {activeModalType === 'poster' && (
        <PosterEditorModal
          isOpen={true}
          poster={editingProject}
          onClose={() => setActiveModalType(null)}
          onSave={handleSave}
          onDelete={deleteProject}
        />
      )}

      {activeModalType === 'video' && (
        <VideoEditorModal
          isOpen={true}
          videoProject={editingProject}
          onClose={() => setActiveModalType(null)}
          onSave={handleSave}
          onDelete={deleteProject}
        />
      )}

      {activeModalType === 'dashboard' && (
        <DashboardEditorModal
          isOpen={true}
          dashboard={editingProject}
          onClose={() => setActiveModalType(null)}
          onSave={handleSave}
          onDelete={deleteProject}
        />
      )}

      {activeModalType === 'generic' && (
        <ProjectEditorModal
          isOpen={true}
          project={editingProject}
          defaultCategory={filterCategory === 'All' ? 'Websites' : filterCategory}
          onClose={() => setActiveModalType(null)}
          onSave={handleSave}
          onDelete={deleteProject}
        />
      )}
    </div>
  );
};
