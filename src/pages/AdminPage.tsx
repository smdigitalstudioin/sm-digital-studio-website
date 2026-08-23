import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { loginAdmin, verifyAuth, clearAuthToken, getAuthToken } from '../utils/api';
import { DashboardOverview } from '../components/admin/DashboardOverview';
import { ProjectsManager } from '../components/admin/ProjectsManager';
import { PostersManager } from '../components/admin/PostersManager';
import { DashboardsManager } from '../components/admin/DashboardsManager';
import { ServicesManager } from '../components/admin/ServicesManager';
import { PricingManager } from '../components/admin/PricingManager';
import { FaqManager } from '../components/admin/FaqManager';
import { AboutManager } from '../components/admin/AboutManager';
import { ContactManager } from '../components/admin/ContactManager';
import { SiteSettingsManager } from '../components/admin/SiteSettingsManager';
import { TestimonialsManager } from '../components/admin/TestimonialsManager';
import { SecurityManager } from '../components/admin/SecurityManager';
import { ProcessManager } from '../components/admin/ProcessManager';
import { HomeEditorManager } from '../components/admin/HomeEditorManager';
import { BackupSyncManager } from '../components/admin/BackupSyncManager';
import { PosterEditorModal } from '../components/admin/PosterEditorModal';
import { DashboardEditorModal } from '../components/admin/DashboardEditorModal';
import { ProjectEditorModal } from '../components/admin/ProjectEditorModal';
import { VideoEditorModal } from '../components/admin/VideoEditorModal';
import { VideosManager } from '../components/admin/VideosManager';
import { WebsitesManager } from '../components/admin/WebsitesManager';
import { OrdersManager } from '../components/admin/OrdersManager';
import { InquiriesManager } from '../components/admin/InquiriesManager';
import { AuditTrailManager } from '../components/admin/AuditTrailManager';
import { CheckoutSettingsManager } from '../components/admin/CheckoutSettingsManager';

import {
  Lock,
  Unlock,
  KeyRound,
  LayoutDashboard,
  FolderKanban,
  Image as ImageIcon,
  Film,
  Globe,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Info,
  Mail,
  Sliders,
  Quote,
  ExternalLink,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Plus,
  Home,
  ListOrdered,
  Database,
  RefreshCw,
  Loader2,
  Server,
  ShoppingBag,
  Layers,
  History,
  CreditCard,
} from 'lucide-react';
import { AddOnsManager } from '../components/admin/AddOnsManager';

export const AdminPage: React.FC = () => {
  const { siteSettings, addProject, isSaving, lastSyncedAt, refreshFromDatabase } = useSite();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(getAuthToken());
  });

  const [isVerifying, setIsVerifying] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');

  // Modal triggers
  const [isAddPosterOpen, setIsAddPosterOpen] = useState(false);
  const [isAddVideoOpen, setIsAddVideoOpen] = useState(false);
  const [isAddDashboardOpen, setIsAddDashboardOpen] = useState(false);
  const [isAddWebsiteOpen, setIsAddWebsiteOpen] = useState(false);

  // Check auth validity on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (!token) {
        setIsAuthenticated(false);
        setIsVerifying(false);
        return;
      }
      const isValid = await verifyAuth();
      setIsAuthenticated(isValid);
      if (!isValid) {
        clearAuthToken();
      }
      setIsVerifying(false);
    };
    checkAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) {
      setPinError('Please enter the administrator passcode.');
      return;
    }

    setIsSubmitting(true);
    setPinError(null);

    const res = await loginAdmin(pinInput.trim());
    setIsSubmitting(false);

    if (res.success) {
      setIsAuthenticated(true);
      setPinError(null);
      setPinInput('');
    } else {
      setPinError(res.error || 'Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    clearAuthToken();
    setIsAuthenticated(false);
  };

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await refreshFromDatabase();
    setIsRefreshing(false);
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3 text-white">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">
            Verifying secure session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-800 space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-extrabold font-heading text-slate-900">
              {siteSettings.siteName}
            </h1>
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-extrabold uppercase tracking-widest inline-block">
              Centralized Production CMS
            </span>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Protected Administrator Portal. Changes made here persist to the production database and update for all visitors globally.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">
                Admin Passcode / PIN
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder="Enter admin passcode (e.g. admin123)"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(null);
                  }}
                  disabled={isSubmitting}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>
              {pinError && (
                <p className="text-xs text-red-600 font-semibold mt-1.5 flex items-center gap-1">
                  <span>{pinError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" />
                  <span>Unlock Production CMS</span>
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <Link
              to="/"
              className="text-xs font-bold text-slate-500 hover:text-blue-600 inline-flex items-center gap-1"
            >
              <span>Return to Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders & Lifecycle', icon: ShoppingBag },
    { id: 'audit', label: 'Audit Trail (PostgreSQL)', icon: History },
    { id: 'inquiries', label: 'Inquiries & Leads', icon: Mail },
    { id: 'home', label: 'Home Page Editor', icon: Home },
    { id: 'process', label: 'Process & Workflow', icon: ListOrdered },
    { id: 'projects', label: 'All Projects', icon: FolderKanban },
    { id: 'websites', label: 'Websites & Web Apps', icon: Globe },
    { id: 'posters', label: 'Posters (Design)', icon: ImageIcon },
    { id: 'videos', label: 'Video Editing', icon: Film },
    { id: 'dashboards', label: 'Dashboards (BI)', icon: LayoutDashboard },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'pricing', label: 'Pricing Plans (Step 1)', icon: CheckCircle2 },
    { id: 'addons', label: 'Add-Ons & Scope (Step 2)', icon: Layers },
    { id: 'checkout', label: 'Checkout Flow (5 Steps)', icon: CreditCard },
    { id: 'faq', label: 'FAQs', icon: HelpCircle },
    { id: 'about', label: 'About & Story', icon: Info },
    { id: 'contact', label: 'Contact & Socials', icon: Mail },
    { id: 'settings', label: 'Site Settings', icon: Sliders },
    { id: 'backup', label: 'Backup & Sync (JSON)', icon: Database },
    { id: 'testimonials', label: 'Testimonials', icon: Quote },
    { id: 'security', label: 'Change Password', icon: KeyRound },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-[#0F172A] text-white px-6 py-4 border-b border-slate-800 sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {siteSettings.logoUrl ? (
            <img
              src={siteSettings.logoUrl}
              alt={siteSettings.siteName}
              className="w-9 h-9 object-contain rounded-xl bg-slate-900 border border-slate-700/50 p-0.5 shrink-0"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-extrabold text-xs shadow-md shrink-0">
              {siteSettings.siteName ? siteSettings.siteName.slice(0, 2).toUpperCase() : 'SM'}
            </div>
          )}
          <div>
            <h1 className="text-sm font-bold font-heading text-white">{siteSettings.siteName}</h1>
            <div className="flex items-center gap-2 text-[10px] text-blue-400 font-semibold">
              <span className="flex items-center gap-1 text-emerald-400">
                <Server className="w-3 h-3" />
                <span>Central DB Connected</span>
              </span>
              {lastSyncedAt && (
                <span className="text-slate-400 hidden sm:inline">
                  • Synced: {lastSyncedAt}
                </span>
              )}
              {isSaving && (
                <span className="text-amber-400 animate-pulse flex items-center gap-1">
                  <Loader2 className="w-2.5 h-2.5 animate-spin" />
                  <span>Saving to DB...</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={handleManualRefresh}
            disabled={isRefreshing}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-all flex items-center gap-1.5"
            title="Refresh latest data from production database"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-400' : ''}`} />
            <span className="hidden md:inline">Sync DB</span>
          </button>

          <button
            onClick={() => setIsAddWebsiteOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5"
            title="Add New Website Project"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">+ Add Website</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className="px-3.5 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5"
            title="Change Admin Password"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Password</span>
          </button>

          <Link
            to="/"
            target="_blank"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <span>Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="px-3.5 py-2 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-3 space-y-2">
          <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-1">
            <div className="px-3 py-2 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              Management Sections
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-between group ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-blue-600'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 ${isActive ? 'text-white/80' : 'text-slate-300'}`} />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Tab Content Panel */}
        <main className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <DashboardOverview
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenAddPoster={() => setIsAddPosterOpen(true)}
              onOpenAddDashboard={() => setIsAddDashboardOpen(true)}
              onOpenAddWebsite={() => setIsAddWebsiteOpen(true)}
              onOpenAddVideo={() => setIsAddVideoOpen(true)}
            />
          )}

          {activeTab === 'orders' && <OrdersManager />}
          {activeTab === 'audit' && <AuditTrailManager />}
          {activeTab === 'inquiries' && <InquiriesManager />}
          {activeTab === 'home' && <HomeEditorManager />}
          {activeTab === 'process' && <ProcessManager />}
          {activeTab === 'projects' && <ProjectsManager />}
          {activeTab === 'websites' && <WebsitesManager />}
          {activeTab === 'posters' && <PostersManager />}
          {activeTab === 'videos' && <VideosManager />}
          {activeTab === 'dashboards' && <DashboardsManager />}
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'pricing' && <PricingManager />}
          {activeTab === 'addons' && <AddOnsManager />}
          {activeTab === 'checkout' && <CheckoutSettingsManager />}
          {activeTab === 'faq' && <FaqManager />}
          {activeTab === 'about' && <AboutManager />}
          {activeTab === 'contact' && <ContactManager />}
          {activeTab === 'settings' && <SiteSettingsManager />}
          {activeTab === 'backup' && <BackupSyncManager />}
          {activeTab === 'testimonials' && <TestimonialsManager />}
          {activeTab === 'security' && <SecurityManager />}
        </main>
      </div>

      {/* Global Quick Add Modals */}
      <PosterEditorModal
        isOpen={isAddPosterOpen}
        onClose={() => setIsAddPosterOpen(false)}
        onSave={(p) => {
          addProject(p);
          setIsAddPosterOpen(false);
        }}
      />

      <VideoEditorModal
        isOpen={isAddVideoOpen}
        onClose={() => setIsAddVideoOpen(false)}
        onSave={(v) => {
          addProject(v);
          setIsAddVideoOpen(false);
        }}
      />

      <DashboardEditorModal
        isOpen={isAddDashboardOpen}
        onClose={() => setIsAddDashboardOpen(false)}
        onSave={(d) => {
          addProject(d);
          setIsAddDashboardOpen(false);
        }}
      />

      <ProjectEditorModal
        isOpen={isAddWebsiteOpen}
        defaultCategory="Websites"
        onClose={() => setIsAddWebsiteOpen(false)}
        onSave={(w) => {
          addProject(w);
          setIsAddWebsiteOpen(false);
        }}
      />
    </div>
  );
};
