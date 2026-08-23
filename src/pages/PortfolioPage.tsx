import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { ProjectItem } from '../types';
import {
  POSTER_CATEGORIES,
  WEBSITE_CATEGORIES,
  DASHBOARD_CATEGORIES,
  VIDEO_CATEGORIES,
} from '../constants/data';
import { Search, Eye, Filter, FolderKanban, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { handleImageError, resolveProjectImage } from '../utils/imageFallback';

interface PortfolioPageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function PortfolioPage({ onSelectProject }: PortfolioPageProps) {
  const { projects } = useSite();
  const [activeTab, setActiveTab] = useState<'All' | 'Websites' | 'Dashboards' | 'Design' | 'Video Editing'>('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');

  const publicProjects = projects.filter((p) => p.isPublished !== false);

  const filteredProjects = publicProjects.filter((proj) => {
    // Tab match
    if (activeTab !== 'All' && proj.category !== activeTab) return false;

    // Subcategory match
    if (selectedSubcategory !== 'All' && proj.subcategory !== selectedSubcategory) return false;

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = proj.title.toLowerCase().includes(q);
      const matchDesc = proj.shortDescription.toLowerCase().includes(q);
      const matchTag = proj.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTag) return false;
    }

    // Selected tag filter
    if (selectedTag && !proj.tags.includes(selectedTag)) return false;

    return true;
  });

  const getSubcategoriesForTab = () => {
    if (activeTab === 'Websites') return WEBSITE_CATEGORIES;
    if (activeTab === 'Design') return POSTER_CATEGORIES;
    if (activeTab === 'Dashboards') return DASHBOARD_CATEGORIES;
    if (activeTab === 'Video Editing') return VIDEO_CATEGORIES;
    return [];
  };

  const subcategories = getSubcategoriesForTab();
  const allTags = Array.from(new Set(publicProjects.flatMap((p) => p.tags)));

  const getEmptyStateMessage = () => {
    if (activeTab === 'Video Editing') return 'No video editing project added yet.';
    if (activeTab === 'Design') return 'No poster uploaded yet.';
    if (activeTab === 'Dashboards') return 'No dashboard uploaded yet.';
    if (activeTab === 'Websites') return 'No website project added yet.';
    return 'No projects added yet.';
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen text-slate-900">
      {/* Header Banner */}
      <section className="bg-[#FAFAFC] py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
            // PORTFOLIO & CASE STUDIES
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Work Showcase & Case Studies
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Explore our delivered responsive websites, interactive BI dashboards, high-impact marketing posters, and professional video edits.
          </p>
        </div>
      </section>

      {/* Filter Controls Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-5">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'Websites', 'Dashboards', 'Design', 'Video Editing'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setSelectedSubcategory('All');
                    setSelectedTag('');
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {tab === 'Design' ? 'Posters & Graphics' : tab}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects or tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Subcategory Pills */}
          {subcategories.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-bold shrink-0 uppercase tracking-wider text-[10px] font-mono">Category:</span>
              <button
                onClick={() => setSelectedSubcategory('All')}
                className={`px-3 py-1.5 rounded-lg shrink-0 text-xs font-bold transition-all cursor-pointer ${
                  selectedSubcategory === 'All'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All {activeTab}
              </button>
              {subcategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedSubcategory(cat === selectedSubcategory ? 'All' : cat)}
                  className={`px-3 py-1.5 rounded-lg shrink-0 text-xs font-bold transition-all cursor-pointer ${
                    selectedSubcategory === cat
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Tags cloud */}
          {allTags.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-2 border-t border-slate-100 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-500 font-semibold shrink-0 font-mono text-[10px]">Filter Tag:</span>
              <button
                onClick={() => setSelectedTag('')}
                className={`px-2.5 py-1 rounded-lg shrink-0 font-medium cursor-pointer ${
                  selectedTag === '' ? 'bg-blue-100 text-blue-800 font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Tags
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
                  className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all cursor-pointer ${
                    selectedTag === tag ? 'bg-blue-100 text-blue-800 font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200 space-y-4">
            <FolderKanban className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-xl font-bold font-heading text-slate-900">
              {getEmptyStateMessage()}
            </h3>
            <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed">
              No items match the selected filter. You can manage and publish items anytime from the Admin Content Management area.
            </p>
            {(searchQuery || selectedTag) && (
              <button
                onClick={() => {
                  setActiveTab('All');
                  setSearchQuery('');
                  setSelectedTag('');
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md mt-2 cursor-pointer"
              >
                Clear Search & Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                    <img
                      src={resolveProjectImage(project.image, project.category, project.subcategory, project.title)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => handleImageError(e, project.category, project.subcategory)}
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-xs">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-4 py-2 rounded-full bg-white text-slate-900 text-xs font-bold shadow-lg hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Case Study</span>
                      </button>
                    </div>

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-blue-700 text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                        {project.category}
                      </span>
                      {project.subcategory && (
                        <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                          {project.subcategory}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-3 text-left">
                    <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Case study summary */}
                    {project.requirement && (
                      <div className="text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-bold text-slate-700 block font-mono text-[10px] uppercase">Requirement:</span>
                        <p className="text-slate-600 line-clamp-2">{project.requirement}</p>
                      </div>
                    )}

                    {project.result && (
                      <div className="text-[11px] flex items-start gap-1.5 text-emerald-800 bg-emerald-50/60 p-2 rounded-xl border border-emerald-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2 font-medium">{project.result}</span>
                      </div>
                    )}

                    {/* Tools used */}
                    {project.toolsUsed && project.toolsUsed.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
                        {project.toolsUsed.map((tool, tidx) => (
                          <span key={tidx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-semibold">
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
