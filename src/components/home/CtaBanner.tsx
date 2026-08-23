import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { ArrowRight, Sparkles, MessageSquare, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function CtaBanner() {
  const { siteSettings } = useSite();

  const badge = siteSettings.ctaBannerBadge || "LET'S BUILD SOMETHING";
  const title = siteSettings.ctaBannerTitle || "Have a Project in Mind? Let's Bring It to Life.";
  const subtitle =
    siteSettings.ctaBannerSubtitle ||
    "Tell us what you're building, and we'll help you find the right digital solution for your goals, budget, and timeline.";
  const primaryText = siteSettings.ctaPrimaryText || 'Get a Quote';
  const primaryLink = siteSettings.ctaPrimaryLink || '/request-quote';
  const secondaryText = siteSettings.ctaSecondaryText || 'Explore Our Work';
  const secondaryLink = siteSettings.ctaSecondaryLink || '/portfolio';
  const trustBadge1 = siteSettings.ctaTrustBadge1 || 'Clear Communication';
  const trustBadge2 = siteSettings.ctaTrustBadge2 || 'Quality-Focused Delivery';
  const trustBadge3 = siteSettings.ctaTrustBadge3 || 'Post-Delivery Assistance';

  return (
    <section className="py-24 bg-[#0B0F19] text-white relative overflow-hidden border-t border-slate-800">
      {/* Background glow effects (Cyan Left, Gold Right) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-400">{badge}</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight max-w-3xl mx-auto leading-tight">
          {title}
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              to={primaryLink}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-amber-500 hover:from-sky-400 hover:to-amber-400 text-white font-extrabold text-base shadow-xl shadow-sky-500/20 flex items-center gap-3 group transition-all"
            >
              <span>{primaryText}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </motion.div>

          <Link
            to={secondaryLink}
            className="px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-amber-400 font-bold text-base border border-slate-700 hover:border-amber-500/50 transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-5 h-5 text-sky-400" />
            <span>{secondaryText}</span>
          </Link>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-semibold">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-400" /> {trustBadge1}
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" /> {trustBadge2}
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> {trustBadge3}
          </span>
        </div>

      </div>
    </section>
  );
}
