import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProjectItem } from '../../types';
import { WEBSITE_CATEGORIES } from '../../constants/data';
import { ProjectEditorModal } from './ProjectEditorModal';
import { Plus, Edit2, Trash2, Eye, EyeOff, Globe, ExternalLink, Sparkles } from 'lucide-react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

export const WebsitesManager: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject } = useSite();
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<ProjectItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const allWebsites = projects.filter((p) => p.category === 'Websites');
  const websiteProjects =
    selectedSubcategory === 'All'
      ? allWebsites
      : allWebsites.filter((p) => p.subcategory === selectedSubcategory);

  const handleOpenAdd = () => {
    setEditingWebsite(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (site: ProjectItem) => {
    setEditingWebsite(site);
    setIsModalOpen(true);
  };

  const handleSave = (websiteData: Omit<ProjectItem, 'id'> & { id?: string }) => {
    if (websiteData.id) {
      updateProject(websiteData.id, websiteData);
    } else {
      addProject({
        ...websiteData,
        category: 'Websites',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            Web Engineering & Applications
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Websites & Web Apps Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Manage high-converting web apps, landing pages, client portfolios, and SaaS web interfaces.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Website</span>
        </button>
      </div>

      {/* Subcategory Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">
          Filter:
        </span>
        <button
          onClick={() => setSelectedSubcategory('All')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            selectedSubcategory === 'All'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All ({allWebsites.length})
        </button>

        {WEBSITE_CATEGORIES.map((cat) => {
          const count = allWebsites.filter((p) => p.subcategory === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedSubcategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedSubcategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {websiteProjects.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold font-heading text-slate-900">No websites found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {selectedSubcategory === 'All'
              ? 'No website projects currently in the catalog. Click below to add your first web project.'
              : `No website projects under the "${selectedSubcategory}" subcategory.`}
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-md inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add First Website</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {websiteProjects.map((project) => (
            <div
              key={project.id}
              className={`bg-white rounded-3xl border transition-all duration-200 overflow-hidden flex flex-col justify-between group ${
                project.isPublished === false
                  ? 'border-dashed border-amber-300 opacity-80'
                  : 'border-slate-200 hover:border-blue-400 hover:shadow-lg'
              }`}
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={resolveProjectImage(project.image, project.category, project.subcategory, project.title)}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => handleImageError(e, project.category, project.subcategory)}
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-blue-600/90 text-white text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-sm">
                      {project.subcategory || 'Web App'}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 backdrop-blur-sm">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3">
                    <button
                      onClick={() =>
                        updateProject(project.id, {
                          isPublished: project.isPublished === false ? true : false,
                        })
                      }
                      className={`p-2 rounded-xl backdrop-blur-md text-xs font-bold transition-all ${
                        project.isPublished === false
                          ? 'bg-amber-500/90 text-white hover:bg-amber-600'
                          : 'bg-black/50 text-white hover:bg-black/70'
                      }`}
                      title={project.isPublished === false ? 'Hidden from public' : 'Live on public site'}
                    >
                      {project.isPublished === false ? (
                        <EyeOff className="w-3.5 h-3.5" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="text-base font-bold font-heading text-slate-900 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                    >
                      <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenEdit(project)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm flex-1 justify-center"
                >
                  <Edit2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Edit</span>
                </button>

                {deleteConfirmId === project.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        deleteProject(project.id);
                        setDeleteConfirmId(null);
                      }}
                      className="px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-sm"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-2.5 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-300"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirmId(project.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete Website"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      <ProjectEditorModal
        isOpen={isModalOpen}
        defaultCategory="Websites"
        project={editingWebsite}
        onClose={() => {
          setIsModalOpen(false);
          setEditingWebsite(null);
        }}
        onSave={(data) => {
          handleSave(data);
          setIsModalOpen(false);
          setEditingWebsite(null);
        }}
      />
    </div>
  );
};
