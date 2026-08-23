import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, LayoutDashboard, Palette, Film, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export function ServicesPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'dashboard' | 'design' | 'video'>('all');

  const handleSelectService = (serviceName: string, category: string) => {
    navigate(`/checkout?category=${encodeURIComponent(category)}&plan=${encodeURIComponent(serviceName)}`);
  };

  const websiteTypes = [
    { title: 'Landing Page', desc: 'Single-page high-converting product launch or lead capture site.', tag: 'Conversion Focused' },
    { title: 'Business Website', desc: '5-10 page corporate site built with React, smooth transitions, and team showcase.', tag: 'Corporate Standard' },
    { title: 'Portfolio Website', desc: 'Sleek, interactive portfolio for agencies, architects, and creative professionals.', tag: 'Interactive Showcase' },
    { title: 'Restaurant Website', desc: 'Digital food menu, online table booking engine, and Google Maps integration.', tag: 'Table Reservations' },
    { title: 'Corporate Website', desc: 'Enterprise portal with secure client portal preview, career board, and news hub.', tag: 'Enterprise Grade' },
    { title: 'Education Website', desc: 'Student admissions portal, course catalogs, and interactive campus tour layout.', tag: 'Academic Hub' },
    { title: 'Real Estate Website', desc: 'Property search filters, interactive floorplan viewer, and agent contact leads.', tag: 'Property Listings' },
  ];

  const dashboardTypes = [
    { title: 'Excel Dashboard', desc: 'Automated Power Query formulas, macro buttons, and dynamic pivot visuals.', tag: 'Spreadsheet BI' },
    { title: 'Power BI Dashboard', desc: 'Enterprise DAX metrics, cloud gateway refresh, and multi-page interactive reports.', tag: 'Enterprise BI' },
    { title: 'Tableau Dashboard', desc: 'Complex statistical data modeling, parameter actions, and C-Suite story points.', tag: 'Visual Analytics' },
    { title: 'Automation & VBA', desc: 'One-click VBA macro buttons eliminating repetitive manual reporting tasks.', tag: 'Workflow Automation' },
    { title: 'Interactive Reports', desc: 'Executive KPI tracking with real-time variance flags and profit margin forecasts.', tag: 'Executive Insights' },
  ];

  const designTypes = [
    { title: 'Advertisement Posters', desc: 'Eye-catching commercial campaign visuals designed for digital ads & billboards.', tag: 'Commercial Ad' },
    { title: 'Business Posters', desc: 'Professional corporate flyers and announcement graphics for B2B branding.', tag: 'B2B Marketing' },
    { title: 'Social Media Design', desc: 'Cohesive Instagram posts, stories, LinkedIn banners, and thumbnail graphics.', tag: 'Omnichannel Kit' },
    { title: 'Corporate Posters', desc: 'Clean, authoritative posters for corporate summits, quarterly reports, and milestones.', tag: 'Corporate Visuals' },
    { title: 'Healthcare Posters', desc: 'Trustworthy medical infographic posters for clinics, hospitals, and wellness brands.', tag: 'Medical Infographics' },
    { title: 'Restaurant Posters', desc: 'Appetizing food photography compositions and seasonal promotional offers.', tag: 'Culinary Graphics' },
    { title: 'Event Posters', desc: 'Vibrant concert, tech fest, and cultural summit promotional campaign assets.', tag: 'Event Campaign' },
    { title: 'Real Estate Posters', desc: 'High-key penthouse listing print ads and architectural property flyers.', tag: 'Luxury Property' },
  ];

  const videoTypes = [
    { title: 'Instagram Reels & Shorts', desc: 'Viral 9:16 vertical video edits with animated subtitles, hook pacing, and trending music.', tag: 'Viral Reels' },
    { title: 'Commercial Brand Ads', desc: 'Cinematic 4K promo videos with Hollywood color grading, speed ramping, and sound design.', tag: 'Brand Commercial' },
    { title: 'YouTube Video Editing', desc: 'High-retention widescreen edits, jump cuts, kinetic title cards, and custom thumbnail design.', tag: 'YouTube Creator' },
    { title: 'Motion Graphics Explainer', desc: 'Sleek 2D vector animation, kinetic typography, and product feature UI walk-throughs.', tag: '2D Motion' },
    { title: 'Event Aftermovies', desc: 'High-energy recap videos capturing concerts, tech summits, and corporate galas.', tag: 'Event Recap' },
    { title: 'Podcast & Auto Subtitles', desc: 'Multi-cam podcast edits, audio levelling, short clip highlights, and automated captions.', tag: 'Podcast Suite' },
  ];

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen text-slate-900">
      {/* Hero Header */}
      <section className="bg-[#FAFAFC] py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
            END-TO-END CAPABILITIES
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Our Professional Services
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Discover our comprehensive service offerings across modern website development, automated business dashboards, poster design, and video editing.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Services
            </button>
            <button
              onClick={() => setActiveTab('web')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'web'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Website Development
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Dashboard Development
            </button>
            <button
              onClick={() => setActiveTab('design')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'design'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Poster Design
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Video Editing
            </button>
          </div>
        </div>
      </section>

      {/* Website Development Section */}
      {(activeTab === 'all' || activeTab === 'web') && (
        <section id="websites" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
              <Code2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">Website Development</h2>
              <p className="text-slate-500 text-xs sm:text-sm">High-speed React applications built for conversions, mobile devices, and Google SEO ranking.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websiteTypes.map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-mono font-bold uppercase">
                      {item.tag}
                    </span>
                    <Zap className="w-4 h-4 text-blue-500" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">CUSTOM BUILT</span>
                  <button
                    onClick={() => handleSelectService(item.title, 'Web Development')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dashboard Development Section */}
      {(activeTab === 'all' || activeTab === 'dashboard') && (
        <section id="dashboards" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100">
              <LayoutDashboard className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">Dashboard & Analytics Solutions</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Automated business intelligence, Power BI reports, dynamic Excel models, and workflow automation.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardTypes.map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-teal-300 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-[10px] font-mono font-bold uppercase">
                      {item.tag}
                    </span>
                    <Zap className="w-4 h-4 text-teal-500" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-teal-600 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">BI AUTOMATED</span>
                  <button
                    onClick={() => handleSelectService(item.title, 'Dashboards & BI')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Graphic & Poster Design Section */}
      {(activeTab === 'all' || activeTab === 'design') && (
        <section id="design" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100">
              <Palette className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">Graphic & Poster Design</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Commercial advertising flyers, corporate branding, social media packs, and event campaigns.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {designTypes.map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 text-[10px] font-mono font-bold uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-purple-600 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">PRINT & DIGITAL</span>
                  <button
                    onClick={() => handleSelectService(item.title, 'Poster Design')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Video Editing Section */}
      {(activeTab === 'all' || activeTab === 'video') && (
        <section id="video" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100">
              <Film className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">4K Video Editing & Reels</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Viral short-form Reels, commercial promo ads, YouTube editing, and dynamic motion graphics.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoTypes.map((item, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-rose-300 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-[10px] font-mono font-bold uppercase">
                      {item.tag}
                    </span>
                    <Zap className="w-4 h-4 text-rose-500" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-rose-600 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">4K RENDER</span>
                  <button
                    onClick={() => handleSelectService(item.title, 'Video Editing')}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Custom Requirement Banner -> Get a Quote */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#FAFAFC] rounded-3xl p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              Need a Custom Project or Mixed Deliverables?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Don&apos;t know exactly which predefined service fits, or want a custom multi-discipline bundle? Get an itemized quote tailored to your exact timeline and budget.
            </p>
          </div>

          <button
            onClick={() => navigate('/request-quote')}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-500/25 shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Production Delivery Guarantees */}
      <section className="py-16 bg-[#FAFAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <ShieldCheck className="w-8 h-8 text-blue-600 mx-auto" />
              <h4 className="text-sm font-bold font-heading text-slate-900">100% Guaranteed Delivery</h4>
              <p className="text-xs text-slate-500">On-time milestone deliveries or full priority revision guarantee.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="text-sm font-bold font-heading text-slate-900">Full Source Asset Rights</h4>
              <p className="text-xs text-slate-500">You own 100% of all code, Figma files, models, and project outputs.</p>
            </div>
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <Zap className="w-8 h-8 text-amber-500 mx-auto" />
              <h4 className="text-sm font-bold font-heading text-slate-900">High Speed Turnaround</h4>
              <p className="text-xs text-slate-500">Posters delivered in 24h, websites and dashboards within 3–7 business days.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
