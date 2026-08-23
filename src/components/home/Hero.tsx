import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { ArrowRight, MessageSquare, Sparkles, Code2, LayoutDashboard, Palette, Film, CheckCircle2, QrCode } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  const { siteSettings } = useSite();

  const heroBadge = siteSettings.heroBadge || 'CREATIVE • TECHNOLOGY • ANALYTICS';
  const heroTitle = siteSettings.heroTitle || 'Build. Design. Analyze.';
  const heroSubtitle =
    siteSettings.heroSubtitle ||
    'Digital solutions built for businesses that want to look better, work smarter, and grow faster.';
  const heroPrimaryCtaText = siteSettings.heroPrimaryCtaText || 'Get a Quote';
  const heroPrimaryCtaLink = siteSettings.heroPrimaryCtaLink || '/request-quote';
  const heroSecondaryCtaText = siteSettings.heroSecondaryCtaText || 'Explore Our Work';
  const heroSecondaryCtaLink = siteSettings.heroSecondaryCtaLink || '/portfolio';

  const whatsappNumber = '916385205126';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi SM DIGITAL STUDIO, I'm interested in discussing a project. Let's talk about my requirements."
  )}`;

  return (
    <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 bg-[#FAFAFC] overflow-hidden">
      {/* Soft Ambient Glows */}
      <div className="absolute top-12 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-200/40 via-purple-200/30 to-indigo-200/20 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-40 left-[-100px] w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines, Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
                {heroBadge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-slate-900 tracking-tight leading-[1.1]">
              {heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
              {heroSubtitle}
            </p>

            {/* Quick Pricing Highlights Banner */}
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-xl text-slate-700 font-semibold shadow-xs">
                Websites from <strong>₹3,999</strong>
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-xl text-slate-700 font-semibold shadow-xs">
                Dashboards from <strong>₹1,999</strong>
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-xl text-slate-700 font-semibold shadow-xs">
                Posters from <strong>₹299</strong>
              </span>
              <span className="px-3 py-1 bg-white border border-slate-200 rounded-xl text-slate-700 font-semibold shadow-xs">
                Reels from <strong>₹499</strong>
              </span>
            </div>

            {/* Direct Action CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to={heroPrimaryCtaLink}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-sm shadow-lg shadow-blue-500/25 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] group"
              >
                <span>{heroPrimaryCtaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to={heroSecondaryCtaLink}
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-xs flex items-center gap-2 transition-all hover:scale-[1.02]"
              >
                <span>{heroSecondaryCtaText}</span>
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-md flex items-center gap-2 transition-all hover:scale-[1.02]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Assurance Badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1 font-mono">
              <span className="flex items-center gap-1 text-emerald-700 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Transparent ₹ Rates
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-blue-700 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Direct UPI / QR Pay
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-700 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-600" /> Reply in &lt;24 Hours
              </span>
            </div>
          </motion.div>

          {/* Right Column: Multi-Service Visual Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto">
              {/* 1. Websites */}
              <Link
                to="/services#websites"
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group block text-left"
              >
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Code2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 font-heading">Websites</h3>
                <p className="text-[11px] text-slate-500 mt-1">React, Vite, Fast & Responsive</p>
                <span className="text-[10px] font-mono font-bold text-blue-600 mt-2 block">
                  From ₹3,999 →
                </span>
              </Link>

              {/* 2. Dashboards */}
              <Link
                to="/services#dashboards"
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group block text-left"
              >
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 font-heading">Dashboards</h3>
                <p className="text-[11px] text-slate-500 mt-1">Excel VBA & Power BI</p>
                <span className="text-[10px] font-mono font-bold text-indigo-600 mt-2 block">
                  From ₹1,999 →
                </span>
              </Link>

              {/* 3. Graphic Design */}
              <Link
                to="/services#design"
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group block text-left"
              >
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Palette className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 font-heading">Poster Design</h3>
                <p className="text-[11px] text-slate-500 mt-1">High-Impact Brand Graphics</p>
                <span className="text-[10px] font-mono font-bold text-amber-600 mt-2 block">
                  From ₹299 →
                </span>
              </Link>

              {/* 4. Video Editing */}
              <Link
                to="/services#video"
                className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group block text-left"
              >
                <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Film className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 font-heading">Video Editing</h3>
                <p className="text-[11px] text-slate-500 mt-1">Viral Reels & Commercials</p>
                <span className="text-[10px] font-mono font-bold text-rose-600 mt-2 block">
                  From ₹499 →
                </span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Real Production Tech Stack Bar (Replaces fake client logos) */}
        <div className="mt-16 pt-10 border-t border-slate-200/80">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-left mb-4 font-mono">
            // Core Production Technologies & Tools
          </p>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-bold text-slate-600">
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-blue-500" /> React 19 & Vite
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-cyan-500" /> Tailwind CSS
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Power BI & DAX
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Microsoft Excel & VBA
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-indigo-500" /> DaVinci Resolve & Premiere Pro
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-pink-500" /> Figma & Photoshop
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
