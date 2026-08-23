import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import {
  Home,
  Save,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  BarChart3,
  Layers,
  Calculator,
  ShieldCheck,
  FolderKanban,
  Megaphone,
  ArrowRight,
  Sliders,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { StatItem } from '../../types';

export const HomeEditorManager: React.FC = () => {
  const { siteSettings, updateSiteSettings, stats, updateStats, resetToDefaults } = useSite();

  // Section Sub-tab
  const [activeSection, setActiveSection] = useState<
    'hero' | 'stats' | 'services' | 'estimator' | 'whyUs' | 'featured' | 'cta'
  >('hero');

  // Hero section form
  const [heroBadge, setHeroBadge] = useState(siteSettings.heroBadge || 'CREATIVE • TECHNOLOGY • ANALYTICS');
  const [heroTitle, setHeroTitle] = useState(
    siteSettings.heroTitle || 'Digital Experiences Built for Business Growth.'
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    siteSettings.heroSubtitle ||
      'We create modern websites, intelligent dashboards, impactful visual designs, and professional video content that help businesses build a stronger digital presence.'
  );
  const [heroPrimaryCtaText, setHeroPrimaryCtaText] = useState(
    siteSettings.heroPrimaryCtaText || 'Start a Project'
  );
  const [heroPrimaryCtaLink, setHeroPrimaryCtaLink] = useState(
    siteSettings.heroPrimaryCtaLink || '/request-quote'
  );
  const [heroSecondaryCtaText, setHeroSecondaryCtaText] = useState(
    siteSettings.heroSecondaryCtaText || 'View Our Work'
  );
  const [heroSecondaryCtaLink, setHeroSecondaryCtaLink] = useState(
    siteSettings.heroSecondaryCtaLink || '/portfolio'
  );

  // Stats Local State
  const [statsList, setStatsList] = useState<StatItem[]>(stats || []);

  // Services section form
  const [servicesSectionBadge, setServicesSectionBadge] = useState(
    siteSettings.servicesSectionBadge || 'WHAT WE DO'
  );
  const [servicesSectionTitle, setServicesSectionTitle] = useState(
    siteSettings.servicesSectionTitle || 'Digital Solutions Designed Around Your Business'
  );
  const [servicesSectionSubtitle, setServicesSectionSubtitle] = useState(
    siteSettings.servicesSectionSubtitle ||
      'From websites and business dashboards to creative design and video production, we combine technology and creativity to deliver practical digital solutions.'
  );

  // Estimator section form
  const [estimatorBadge, setEstimatorBadge] = useState(
    siteSettings.estimatorBadge || 'PROJECT ESTIMATOR'
  );
  const [estimatorTitle, setEstimatorTitle] = useState(
    siteSettings.estimatorTitle || 'Plan Your Project With Confidence'
  );
  const [estimatorSubtitle, setEstimatorSubtitle] = useState(
    siteSettings.estimatorSubtitle ||
      'Choose your service requirements and explore an estimated project cost before starting a conversation with our team.'
  );

  // Why Choose Us form
  const [whyChooseUsBadge, setWhyChooseUsBadge] = useState(
    siteSettings.whyChooseUsBadge || 'WHY SM DIGITAL STUDIO'
  );
  const [whyChooseUsTitle, setWhyChooseUsTitle] = useState(
    siteSettings.whyChooseUsTitle || 'Where Design Meets Technology'
  );
  const [whyChooseUsSubtitle, setWhyChooseUsSubtitle] = useState(
    siteSettings.whyChooseUsSubtitle ||
      'We bring creative thinking, modern technology, and practical business understanding together to create solutions that are useful, reliable, and built around your goals.'
  );

  // Featured Projects form
  const [featuredProjectsBadge, setFeaturedProjectsBadge] = useState(
    siteSettings.featuredProjectsBadge || siteSettings.portfolioSectionBadge || 'SELECTED WORK'
  );
  const [featuredProjectsTitle, setFeaturedProjectsTitle] = useState(
    siteSettings.featuredProjectsTitle || siteSettings.portfolioSectionTitle || "Ideas We've Turned Into Digital Experiences"
  );
  const [featuredProjectsSubtitle, setFeaturedProjectsSubtitle] = useState(
    siteSettings.featuredProjectsSubtitle || siteSettings.portfolioSectionSubtitle ||
      'Explore selected websites, dashboards, designs, and digital projects created by SM DIGITAL STUDIO.'
  );

  // CTA Banner form
  const [ctaBannerBadge, setCtaBannerBadge] = useState(
    siteSettings.ctaBannerBadge || "LET'S BUILD SOMETHING"
  );
  const [ctaBannerTitle, setCtaBannerTitle] = useState(
    siteSettings.ctaBannerTitle || "Have a Project in Mind? Let's Bring It to Life."
  );
  const [ctaBannerSubtitle, setCtaBannerSubtitle] = useState(
    siteSettings.ctaBannerSubtitle ||
      "Tell us what you're building, and we'll help you find the right digital solution for your goals, budget, and timeline."
  );
  const [ctaPrimaryText, setCtaPrimaryText] = useState(
    siteSettings.ctaPrimaryText || 'Start a Project'
  );
  const [ctaPrimaryLink, setCtaPrimaryLink] = useState(
    siteSettings.ctaPrimaryLink || '/request-quote'
  );
  const [ctaSecondaryText, setCtaSecondaryText] = useState(
    siteSettings.ctaSecondaryText || 'Explore Services'
  );
  const [ctaSecondaryLink, setCtaSecondaryLink] = useState(
    siteSettings.ctaSecondaryLink || '/services'
  );
  const [ctaTrustBadge1, setCtaTrustBadge1] = useState(
    siteSettings.ctaTrustBadge1 || 'Clear Communication'
  );
  const [ctaTrustBadge2, setCtaTrustBadge2] = useState(
    siteSettings.ctaTrustBadge2 || 'Quality-Focused Delivery'
  );
  const [ctaTrustBadge3, setCtaTrustBadge3] = useState(
    siteSettings.ctaTrustBadge3 || 'Post-Delivery Assistance'
  );

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setHeroBadge(siteSettings.heroBadge || 'CREATIVE • TECHNOLOGY • ANALYTICS');
    setHeroTitle(siteSettings.heroTitle || 'Digital Experiences Built for Business Growth.');
    setHeroSubtitle(
      siteSettings.heroSubtitle ||
        'We create modern websites, intelligent dashboards, impactful visual designs, and professional video content that help businesses build a stronger digital presence.'
    );
    setHeroPrimaryCtaText(siteSettings.heroPrimaryCtaText || 'Start a Project');
    setHeroPrimaryCtaLink(siteSettings.heroPrimaryCtaLink || '/request-quote');
    setHeroSecondaryCtaText(siteSettings.heroSecondaryCtaText || 'View Our Work');
    setHeroSecondaryCtaLink(siteSettings.heroSecondaryCtaLink || '/portfolio');

    setServicesSectionBadge(siteSettings.servicesSectionBadge || 'WHAT WE DO');
    setServicesSectionTitle(siteSettings.servicesSectionTitle || 'Digital Solutions Designed Around Your Business');
    setServicesSectionSubtitle(
      siteSettings.servicesSectionSubtitle ||
        'From websites and business dashboards to creative design and video production, we combine technology and creativity to deliver practical digital solutions.'
    );

    setEstimatorBadge(siteSettings.estimatorBadge || 'PROJECT ESTIMATOR');
    setEstimatorTitle(siteSettings.estimatorTitle || 'Plan Your Project With Confidence');
    setEstimatorSubtitle(
      siteSettings.estimatorSubtitle ||
        'Choose your service requirements and explore an estimated project cost before starting a conversation with our team.'
    );

    setWhyChooseUsBadge(siteSettings.whyChooseUsBadge || 'WHY SM DIGITAL STUDIO');
    setWhyChooseUsTitle(siteSettings.whyChooseUsTitle || 'Where Design Meets Technology');
    setWhyChooseUsSubtitle(
      siteSettings.whyChooseUsSubtitle ||
        'We bring creative thinking, modern technology, and practical business understanding together to create solutions that are useful, reliable, and built around your goals.'
    );

    setFeaturedProjectsBadge(siteSettings.featuredProjectsBadge || siteSettings.portfolioSectionBadge || 'SELECTED WORK');
    setFeaturedProjectsTitle(siteSettings.featuredProjectsTitle || siteSettings.portfolioSectionTitle || "Ideas We've Turned Into Digital Experiences");
    setFeaturedProjectsSubtitle(
      siteSettings.featuredProjectsSubtitle || siteSettings.portfolioSectionSubtitle ||
        'Explore selected websites, dashboards, designs, and digital projects created by SM DIGITAL STUDIO.'
    );

    setCtaBannerBadge(siteSettings.ctaBannerBadge || "LET'S BUILD SOMETHING");
    setCtaBannerTitle(siteSettings.ctaBannerTitle || "Have a Project in Mind? Let's Bring It to Life.");
    setCtaBannerSubtitle(
      siteSettings.ctaBannerSubtitle ||
        "Tell us what you're building, and we'll help you find the right digital solution for your goals, budget, and timeline."
    );
    setCtaPrimaryText(siteSettings.ctaPrimaryText || 'Start a Project');
    setCtaPrimaryLink(siteSettings.ctaPrimaryLink || '/request-quote');
    setCtaSecondaryText(siteSettings.ctaSecondaryText || 'Explore Services');
    setCtaSecondaryLink(siteSettings.ctaSecondaryLink || '/services');
    setCtaTrustBadge1(siteSettings.ctaTrustBadge1 || 'Clear Communication');
    setCtaTrustBadge2(siteSettings.ctaTrustBadge2 || 'Quality-Focused Delivery');
    setCtaTrustBadge3(siteSettings.ctaTrustBadge3 || 'Post-Delivery Assistance');
  }, [siteSettings]);

  useEffect(() => {
    if (stats && stats.length > 0) {
      setStatsList(stats);
    }
  }, [stats]);

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      heroBadge: heroBadge.trim(),
      heroTitle: heroTitle.trim(),
      heroSubtitle: heroSubtitle.trim(),
      heroPrimaryCtaText: heroPrimaryCtaText.trim(),
      heroPrimaryCtaLink: heroPrimaryCtaLink.trim(),
      heroSecondaryCtaText: heroSecondaryCtaText.trim(),
      heroSecondaryCtaLink: heroSecondaryCtaLink.trim(),
      servicesSectionBadge: servicesSectionBadge.trim(),
      servicesSectionTitle: servicesSectionTitle.trim(),
      servicesSectionSubtitle: servicesSectionSubtitle.trim(),
      estimatorBadge: estimatorBadge.trim(),
      estimatorTitle: estimatorTitle.trim(),
      estimatorSubtitle: estimatorSubtitle.trim(),
      whyChooseUsBadge: whyChooseUsBadge.trim(),
      whyChooseUsTitle: whyChooseUsTitle.trim(),
      whyChooseUsSubtitle: whyChooseUsSubtitle.trim(),
      featuredProjectsBadge: featuredProjectsBadge.trim(),
      featuredProjectsTitle: featuredProjectsTitle.trim(),
      featuredProjectsSubtitle: featuredProjectsSubtitle.trim(),
      ctaBannerBadge: ctaBannerBadge.trim(),
      ctaBannerTitle: ctaBannerTitle.trim(),
      ctaBannerSubtitle: ctaBannerSubtitle.trim(),
      ctaPrimaryText: ctaPrimaryText.trim(),
      ctaPrimaryLink: ctaPrimaryLink.trim(),
      ctaSecondaryText: ctaSecondaryText.trim(),
      ctaSecondaryLink: ctaSecondaryLink.trim(),
      ctaTrustBadge1: ctaTrustBadge1.trim(),
      ctaTrustBadge2: ctaTrustBadge2.trim(),
      ctaTrustBadge3: ctaTrustBadge3.trim(),
    });

    if (statsList.length > 0) {
      updateStats(statsList);
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleStatChange = (index: number, field: keyof StatItem, value: any) => {
    const updated = [...statsList];
    updated[index] = {
      ...updated[index],
      [field]: field === 'value' ? Number(value) || 0 : value,
    };
    setStatsList(updated);
  };

  const sections = [
    { id: 'hero', label: '1. Hero Banner', icon: Sparkles },
    { id: 'stats', label: '2. Stats Counter (5 Metrics)', icon: BarChart3 },
    { id: 'services', label: '3. Services Section', icon: Layers },
    { id: 'estimator', label: '4. Cost Estimator', icon: Calculator },
    { id: 'whyUs', label: '5. Why Choose Us', icon: ShieldCheck },
    { id: 'featured', label: '6. Featured Portfolio', icon: FolderKanban },
    { id: 'cta', label: '7. Bottom CTA Banner', icon: Megaphone },
  ];

  return (
    <form onSubmit={handleSaveAll} className="space-y-8">
      {/* Top Header Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              Page Layout CMS
            </span>
            <span className="text-xs font-bold text-slate-400">7 Editable Sections</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Homepage Visual Editor
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
            Customize all headlines, promotional copy, call-to-action buttons, metric counters, and trust badges on your main home landing page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <span>Preview Home Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Save className="w-4 h-4" />
            <span>Save All Home Changes</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>All Homepage changes and counter metrics saved successfully!</span>
        </div>
      )}

      {/* Section Switcher Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-1.5">
        {sections.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. HERO SECTION */}
      {activeSection === 'hero' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span>Hero Headline & CTA Buttons</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                The primary high-impact greeting shown at the top of the homepage.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Hero Pill Badge Text
                </label>
                <input
                  type="text"
                  value={heroBadge}
                  onChange={(e) => setHeroBadge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="DESIGN • DEVELOP • ELEVATE"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Main Headline Title
                </label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="We Create Digital Experiences That Make Brands Stand Out."
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Hero Subtitle Paragraph
                </label>
                <textarea
                  rows={3}
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="From creative posters and engaging videos to modern websites..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3">
                  <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">
                    Primary CTA Button
                  </span>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={heroPrimaryCtaText}
                      onChange={(e) => setHeroPrimaryCtaText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Link URL
                    </label>
                    <input
                      type="text"
                      value={heroPrimaryCtaLink}
                      onChange={(e) => setHeroPrimaryCtaLink(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Secondary CTA Button
                  </span>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={heroSecondaryCtaText}
                      onChange={(e) => setHeroSecondaryCtaText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Link URL
                    </label>
                    <input
                      type="text"
                      value={heroSecondaryCtaLink}
                      onChange={(e) => setHeroSecondaryCtaLink(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Hero Preview Mockup */}
          <div className="bg-[#0F172A] p-8 rounded-3xl border border-slate-800 text-white space-y-4 shadow-xl">
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 block">
              Live Hero Layout Preview
            </span>
            <div className="space-y-3 max-w-2xl">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold uppercase tracking-wider inline-block">
                {heroBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                {heroTitle}
              </h2>
              <p className="text-slate-300 text-xs leading-relaxed">{heroSubtitle}</p>
              <div className="flex items-center gap-3 pt-2">
                <span className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs shadow-md">
                  {heroPrimaryCtaText} →
                </span>
                <span className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 font-semibold text-xs border border-slate-700">
                  {heroSecondaryCtaText}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. STATS COUNTER */}
      {activeSection === 'stats' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <span>Homepage Performance Metrics (5 Cards)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                These dynamic counters animate when visitors scroll past the hero section.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const defaults = [
                  {
                    label: 'Poster Designs',
                    value: 50,
                    suffix: '+',
                    description: 'High-impact marketing graphics crafted for brands, campaigns, and social media.',
                  },
                  {
                    label: 'Excel & BI Dashboards',
                    value: 15,
                    suffix: '+',
                    description: 'Automated analytics dashboards designed for clearer, data-driven decisions.',
                  },
                  {
                    label: 'Websites Built',
                    value: 25,
                    suffix: '+',
                    description: 'Modern, responsive websites developed to strengthen your digital presence.',
                  },
                  {
                    label: 'Commitment to Quality',
                    value: 100,
                    suffix: '%',
                    description: 'Focused on reliable delivery, thoughtful design, and clean implementation.',
                  },
                  {
                    label: 'Daily Availability',
                    value: 12,
                    suffix: 'h',
                    description: 'Client communication and project support available from 10 AM to 10 PM.',
                  },
                ];
                setStatsList(defaults);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Reset 5 Stats</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {statsList.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-blue-600 font-mono">
                    Metric #{idx + 1}
                  </span>
                  <div className="text-lg font-extrabold font-heading text-slate-900">
                    {stat.value}
                    <span className="text-blue-600">{stat.suffix}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Numeric Value
                    </label>
                    <input
                      type="number"
                      value={stat.value}
                      onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 block mb-1">
                      Suffix (+, %, h)
                    </label>
                    <input
                      type="text"
                      value={stat.suffix}
                      onChange={(e) => handleStatChange(idx, 'suffix', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Label Title
                  </label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">
                    Short Description
                  </label>
                  <input
                    type="text"
                    value={stat.description}
                    onChange={(e) => handleStatChange(idx, 'description', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. SERVICES SECTION */}
      {activeSection === 'services' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600" />
              <span>Services Header Configuration</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize the section title and description that introduces your core service offerings.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Pill Badge
              </label>
              <input
                type="text"
                value={servicesSectionBadge}
                onChange={(e) => setServicesSectionBadge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Main Title
              </label>
              <input
                type="text"
                value={servicesSectionTitle}
                onChange={(e) => setServicesSectionTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Subtitle
              </label>
              <textarea
                rows={3}
                value={servicesSectionSubtitle}
                onChange={(e) => setServicesSectionSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. ESTIMATOR */}
      {activeSection === 'estimator' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600" />
              <span>Cost Estimator Header & Subtitle</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize the copy introducing the interactive pricing calculation widget on the homepage.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Estimator Pill Badge
              </label>
              <input
                type="text"
                value={estimatorBadge}
                onChange={(e) => setEstimatorBadge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Estimator Main Title
              </label>
              <input
                type="text"
                value={estimatorTitle}
                onChange={(e) => setEstimatorTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Estimator Subtitle
              </label>
              <textarea
                rows={3}
                value={estimatorSubtitle}
                onChange={(e) => setEstimatorSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 5. WHY CHOOSE US */}
      {activeSection === 'whyUs' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>Why Choose Us (Studio Value Proposition)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize the value proposition headlines communicating your engineering, speed, and creative advantages.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Pill Badge
              </label>
              <input
                type="text"
                value={whyChooseUsBadge}
                onChange={(e) => setWhyChooseUsBadge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Main Title
              </label>
              <input
                type="text"
                value={whyChooseUsTitle}
                onChange={(e) => setWhyChooseUsTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Section Subtitle Description
              </label>
              <textarea
                rows={3}
                value={whyChooseUsSubtitle}
                onChange={(e) => setWhyChooseUsSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 6. FEATURED PORTFOLIO */}
      {activeSection === 'featured' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-blue-600" />
              <span>Featured Portfolio Section Headers</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize the headlines above the featured case studies on the home page.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Pill Badge
              </label>
              <input
                type="text"
                value={featuredProjectsBadge}
                onChange={(e) => setFeaturedProjectsBadge(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Main Headline
              </label>
              <input
                type="text"
                value={featuredProjectsTitle}
                onChange={(e) => setFeaturedProjectsTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Subtitle Description
              </label>
              <textarea
                rows={3}
                value={featuredProjectsSubtitle}
                onChange={(e) => setFeaturedProjectsSubtitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 7. BOTTOM CTA BANNER */}
      {activeSection === 'cta' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-blue-600" />
                <span>Bottom CTA Conversion Banner</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                The high-conversion call-to-action banner displayed at the bottom of the home page.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Banner Pill Badge
                  </label>
                  <input
                    type="text"
                    value={ctaBannerBadge}
                    onChange={(e) => setCtaBannerBadge(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Main Banner Title
                  </label>
                  <input
                    type="text"
                    value={ctaBannerTitle}
                    onChange={(e) => setCtaBannerTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Banner Subtitle
                </label>
                <textarea
                  rows={2}
                  value={ctaBannerSubtitle}
                  onChange={(e) => setCtaBannerSubtitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-3">
                  <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">
                    Primary CTA Button
                  </span>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={ctaPrimaryText}
                      onChange={(e) => setCtaPrimaryText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Link
                    </label>
                    <input
                      type="text"
                      value={ctaPrimaryLink}
                      onChange={(e) => setCtaPrimaryLink(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Secondary CTA Button
                  </span>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={ctaSecondaryText}
                      onChange={(e) => setCtaSecondaryText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600 block mb-1">
                      Button Link
                    </label>
                    <input
                      type="text"
                      value={ctaSecondaryLink}
                      onChange={(e) => setCtaSecondaryLink(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="pt-3 space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  3 Trust Guarantee Badges (Bottom Line)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={ctaTrustBadge1}
                    onChange={(e) => setCtaTrustBadge1(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:bg-white"
                    placeholder="Fast 24h Initial Response"
                  />
                  <input
                    type="text"
                    value={ctaTrustBadge2}
                    onChange={(e) => setCtaTrustBadge2(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:bg-white"
                    placeholder="Zero Obligation Proposal"
                  />
                  <input
                    type="text"
                    value={ctaTrustBadge3}
                    onChange={(e) => setCtaTrustBadge3(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium focus:bg-white"
                    placeholder="100% Code & Asset Ownership"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Save Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-lg sticky bottom-4 z-30">
        <div className="text-xs text-slate-500 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>Save changes across all homepage tabs</span>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-105"
        >
          <Save className="w-4 h-4" />
          <span>Save Homepage Content</span>
        </button>
      </div>
    </form>
  );
};
