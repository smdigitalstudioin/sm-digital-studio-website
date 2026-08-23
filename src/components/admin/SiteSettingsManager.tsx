import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import { ImageUploader } from './ImageUploader';
import { Save, CheckCircle2, RotateCcw, AlertTriangle, Sliders } from 'lucide-react';

export const SiteSettingsManager: React.FC = () => {
  const { siteSettings, updateSiteSettings, resetToDefaults } = useSite();

  const [siteName, setSiteName] = useState(siteSettings.siteName || '');
  const [tagline, setTagline] = useState(siteSettings.tagline || '');
  const [logoUrl, setLogoUrl] = useState(siteSettings.logoUrl || '');
  const [heroBadge, setHeroBadge] = useState(siteSettings.heroBadge || '');
  const [heroTitle, setHeroTitle] = useState(siteSettings.heroTitle || '');
  const [heroSubtitle, setHeroSubtitle] = useState(siteSettings.heroSubtitle || '');
  const [heroPrimaryCtaText, setHeroPrimaryCtaText] = useState(siteSettings.heroPrimaryCtaText || '');
  const [heroPrimaryCtaLink, setHeroPrimaryCtaLink] = useState(siteSettings.heroPrimaryCtaLink || '');
  const [heroSecondaryCtaText, setHeroSecondaryCtaText] = useState(siteSettings.heroSecondaryCtaText || '');
  const [heroSecondaryCtaLink, setHeroSecondaryCtaLink] = useState(siteSettings.heroSecondaryCtaLink || '');

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setSiteName(siteSettings.siteName || '');
    setTagline(siteSettings.tagline || '');
    setLogoUrl(siteSettings.logoUrl || '');
    setHeroBadge(siteSettings.heroBadge || '');
    setHeroTitle(siteSettings.heroTitle || '');
    setHeroSubtitle(siteSettings.heroSubtitle || '');
    setHeroPrimaryCtaText(siteSettings.heroPrimaryCtaText || '');
    setHeroPrimaryCtaLink(siteSettings.heroPrimaryCtaLink || '');
    setHeroSecondaryCtaText(siteSettings.heroSecondaryCtaText || '');
    setHeroSecondaryCtaLink(siteSettings.heroSecondaryCtaLink || '');
  }, [siteSettings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      siteName: siteName.trim(),
      tagline: tagline.trim(),
      logoUrl: logoUrl.trim(),
      heroBadge: heroBadge.trim(),
      heroTitle: heroTitle.trim(),
      heroSubtitle: heroSubtitle.trim(),
      heroPrimaryCtaText: heroPrimaryCtaText.trim(),
      heroPrimaryCtaLink: heroPrimaryCtaLink.trim(),
      heroSecondaryCtaText: heroSecondaryCtaText.trim(),
      heroSecondaryCtaLink: heroSecondaryCtaLink.trim(),
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleReset = () => {
    if (
      confirm(
        'Are you sure you want to reset all content to the original verified default data? This will clear custom edits saved in localStorage.'
      )
    ) {
      resetToDefaults();
      alert('Content restored to verified default seed state.');
      window.location.reload();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            Global Site Branding
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Site Settings & Hero Configuration
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Edit site branding name, tagline, homepage hero headers, and primary CTA buttons.
          </p>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Global site settings saved successfully!</span>
        </div>
      )}

      {/* Identity */}
      <div className="bg-white p-8 rounded-3xl border-2 border-blue-500/30 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                COMPANY LOGO & NAME EDITOR
              </h3>
              <p className="text-xs text-slate-500">
                Change your studio logo, main agency title, and header sub-tagline.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Logo & Name</span>
            </button>
          </div>
        </div>

        {/* Live Header Preview Box */}
        <div className="p-5 rounded-2xl bg-[#0F172A] border border-slate-800 text-white space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
            Live Header Preview
          </span>
          <div className="flex items-center gap-3 py-2 px-3 bg-slate-900/60 rounded-xl border border-slate-800/80 w-max max-w-full">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={siteName || 'Logo'}
                className="w-10 h-10 object-contain rounded-lg bg-slate-950 p-0.5 border border-slate-700/60 shadow-sm shrink-0"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="w-10 h-10 bg-[#2563EB] rounded-lg flex items-center justify-center text-white font-extrabold text-lg shadow-md shrink-0">
                {siteName ? siteName.slice(0, 2).toUpperCase() : 'SM'}
              </div>
            )}
            <div className="flex flex-col min-w-0">
              <span className="text-xl font-extrabold tracking-tighter text-white truncate">
                {(siteName || 'SM DIGITAL STUDIO').split(' ')[0]}
                {(siteName || 'SM DIGITAL STUDIO').split(' ').length > 1 && (
                  <span className="text-[#2563EB] ml-1.5">
                    {(siteName || 'SM DIGITAL STUDIO').split(' ').slice(1).join(' ')}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase -mt-0.5 truncate">
                {tagline || 'DESIGN • DEVELOP • ELEVATE'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Company / Agency Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. SM DIGITAL STUDIO"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-[11px] text-slate-400">
              Appears in header, footer, page titles, and admin portal.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Tagline / Subtext *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. DESIGN • DEVELOP • ELEVATE"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-[11px] text-slate-400">
              Header subtitle text under the main company name.
            </p>
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Company Logo Image
            </label>
            {logoUrl && (
              <button
                type="button"
                onClick={() => setLogoUrl('')}
                className="text-xs font-bold text-red-600 hover:text-red-700 underline"
              >
                Clear Logo (Use Default Badge)
              </button>
            )}
          </div>

          <ImageUploader
            label="Upload Custom Logo"
            imageUrl={logoUrl}
            onChange={(url) => setLogoUrl(url)}
            helperText="Upload transparent PNG, SVG, or WEBP logo image. Replaces the default blue 'SM' badge."
          />
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-lg font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
          Homepage Hero Content
        </h3>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Hero Badge / Eyebrow Text [TEXT]
          </label>
          <input
            type="text"
            value={heroBadge}
            onChange={(e) => setHeroBadge(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Hero Title [TEXT] *
          </label>
          <input
            type="text"
            required
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Hero Subtitle [TEXTAREA]
          </label>
          <textarea
            rows={2}
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Primary Button Text
            </label>
            <input
              type="text"
              value={heroPrimaryCtaText}
              onChange={(e) => setHeroPrimaryCtaText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Primary Button Link
            </label>
            <input
              type="text"
              value={heroPrimaryCtaLink}
              onChange={(e) => setHeroPrimaryCtaLink(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Secondary Button Text
            </label>
            <input
              type="text"
              value={heroSecondaryCtaText}
              onChange={(e) => setHeroSecondaryCtaText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Secondary Button Link
            </label>
            <input
              type="text"
              value={heroSecondaryCtaLink}
              onChange={(e) => setHeroSecondaryCtaLink(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="p-8 rounded-3xl bg-red-50/50 border border-red-200 space-y-4">
        <div className="flex items-center gap-2 text-red-800 font-bold font-heading text-base">
          <AlertTriangle className="w-5 h-5 text-red-600" />
          <span>Restore Seed Data</span>
        </div>
        <p className="text-xs text-red-700 max-w-2xl leading-relaxed">
          Need to reset all agency content back to original verified data? This action clears all locally stored modifications and restores default site state.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset All Content to Verified Defaults</span>
        </button>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Site Settings</span>
        </button>
      </div>
    </form>
  );
};
