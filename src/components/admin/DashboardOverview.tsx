import React from 'react';
import { useSite } from '../../context/SiteContext';
import {
  FolderKanban,
  Image as ImageIcon,
  LayoutDashboard,
  Globe,
  Plus,
  Eye,
  CheckCircle2,
  Clock,
  Sparkles,
  Layers,
  Film,
  Home,
  ListOrdered,
  Database,
} from 'lucide-react';

interface DashboardOverviewProps {
  onNavigateTab: (tab: string) => void;
  onOpenAddPoster: () => void;
  onOpenAddDashboard: () => void;
  onOpenAddWebsite: () => void;
  onOpenAddVideo: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onNavigateTab,
  onOpenAddPoster,
  onOpenAddDashboard,
  onOpenAddWebsite,
  onOpenAddVideo,
}) => {
  const { projects, services, pricing, faqs } = useSite();

  const websiteProjects = projects.filter((p) => p.category === 'Websites');
  const dashboardProjects = projects.filter((p) => p.category === 'Dashboards');
  const posterProjects = projects.filter((p) => p.category === 'Design');
  const videoProjects = projects.filter((p) => p.category === 'Video Editing');
  const publishedProjects = projects.filter((p) => p.isPublished !== false);

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-[#0F172A] text-white p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl z-10">
          <span className="px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
            Content Management Hub
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
            SM DIGITAL STUDIO Admin Console
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Manage all website text, upload posters, videos & dashboards, update pricing packages, and publish custom client portfolio projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 z-10 shrink-0">
          <button
            onClick={onOpenAddPoster}
            className="px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Poster</span>
          </button>
          <button
            onClick={onOpenAddDashboard}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Dashboard</span>
          </button>
          <button
            onClick={onOpenAddVideo}
            className="px-3.5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/20 flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Video Editing</span>
          </button>
          <button
            onClick={onOpenAddWebsite}
            className="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Website</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          onClick={() => onNavigateTab('projects')}
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
              <FolderKanban className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Items
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-heading text-slate-900">
              {projects.length}
            </span>
            <p className="text-xs text-slate-500 mt-1">
              {publishedProjects.length} Published Publicly
            </p>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('posters')}
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
              <ImageIcon className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Posters
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-heading text-slate-900">
              {posterProjects.length}
            </span>
            <p className="text-xs text-slate-500 mt-1">Marketing & Event Designs</p>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('videos')}
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 group-hover:scale-110 transition-transform">
              <Film className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Video Editing
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-heading text-slate-900">
              {videoProjects.length}
            </span>
            <p className="text-xs text-slate-500 mt-1">Reels & Commercial Edits</p>
          </div>
        </div>

        <div
          onClick={() => onNavigateTab('dashboards')}
          className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Dashboards
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold font-heading text-slate-900">
              {dashboardProjects.length}
            </span>
            <p className="text-xs text-slate-500 mt-1">Excel & Power BI Portals</p>
          </div>
        </div>
      </div>

      {/* Quick Navigation Sections */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-xl font-bold font-heading text-slate-900 flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-600" />
          <span>Content Section Quick Access</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {[
            { id: 'home', label: 'Home Page Editor', count: '7 sections', icon: Home },
            { id: 'process', label: 'Process Steps', count: '6 steps', icon: ListOrdered },
            { id: 'projects', label: 'All Projects', count: `${projects.length} items`, icon: FolderKanban },
            { id: 'posters', label: 'Posters', count: `${posterProjects.length} designs`, icon: ImageIcon },
            { id: 'videos', label: 'Videos', count: `${videoProjects.length} edits`, icon: Film },
            { id: 'dashboards', label: 'Dashboards', count: `${dashboardProjects.length} reports`, icon: LayoutDashboard },
            { id: 'services', label: 'Services', count: `${services.length} services`, icon: Sparkles },
            { id: 'pricing', label: 'Pricing Plans', count: `${pricing.length} tiers`, icon: CheckCircle2 },
            { id: 'faq', label: 'FAQs', count: `${faqs.length} answers`, icon: Clock },
            { id: 'backup', label: 'Backup & Sync', count: '1-Click JSON', icon: Database },
          ].map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                onClick={() => onNavigateTab(sec.id)}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition-all text-left space-y-2 group"
              >
                <Icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
                <div>
                  <div className="text-xs font-bold text-slate-900">{sec.label}</div>
                  <div className="text-[11px] font-semibold text-slate-500">{sec.count} items</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity List */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-heading text-slate-900">
            Recent Portfolio Entries
          </h3>
          <button
            onClick={() => onNavigateTab('projects')}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <span>View All</span>
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-xs">
            No projects added yet. Click &quot;Add Poster&quot;, &quot;Add Dashboard&quot;, or &quot;Add Website&quot; above.
          </div>
        ) : (
          <div className="space-y-3">
            {projects.slice(0, 5).map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden shrink-0">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">
                        No Img
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{proj.title}</h4>
                    <p className="text-[11px] text-slate-500 truncate">{proj.shortDescription || 'No description'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold">
                    {proj.category}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      proj.isPublished !== false
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {proj.isPublished !== false ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
