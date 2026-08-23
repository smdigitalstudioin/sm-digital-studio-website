import { useSite } from '../context/SiteContext';
import {
  MessageSquare,
  Compass,
  Palette,
  Code2,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Zap,
  Sliders,
  Layers,
  Search,
  FileText,
  Clock,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function ProcessPage() {
  const { processSteps, siteSettings } = useSite();

  const activeSteps = processSteps.filter((s) => s.isPublished !== false);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-sky-400" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-indigo-400" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-amber-400" />;
      case 'Code2':
        return <Code2 className="w-6 h-6 text-sky-400" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-emerald-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-amber-400" />;
      case 'Headphones':
        return <Headphones className="w-6 h-6 text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'Sliders':
        return <Sliders className="w-6 h-6 text-purple-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-sky-400" />;
      case 'Search':
        return <Search className="w-6 h-6 text-cyan-400" />;
      case 'FileText':
        return <FileText className="w-6 h-6 text-slate-400" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-emerald-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-400" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
    }
  };

  const heroBadge = siteSettings.processHeroBadge || 'OUR WORKFLOW';
  const heroTitle =
    siteSettings.processHeroTitle || 'A Clear Process From Idea to Delivery';
  const heroSubtitle =
    siteSettings.processHeroSubtitle ||
    'From the first requirement discussion to final delivery and post-launch support, we follow a structured and transparent workflow designed to keep every project clear, collaborative, and on track.';
  const ctaText = siteSettings.processCtaText || 'Start Your Project';
  const ctaLink = siteSettings.processCtaLink || '/request-quote';

  return (
    <div className="pt-24 pb-20 bg-[#030712] text-white">
      {/* Hero */}
      <section className="bg-[#050B18] text-white py-20 relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900/90 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/30 font-mono">
            // {heroBadge}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-white">
            {heroTitle}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {heroSubtitle}
          </p>
        </div>
      </section>

      {/* Timeline Steps */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {activeSteps.length === 0 ? (
          <div className="text-center py-16 bg-[#0B1224]/90 rounded-3xl border border-slate-800/90 p-8 shadow-xl">
            <p className="text-slate-400 text-sm">No active process steps found.</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-10 space-y-12">
            {activeSteps.map((step, idx) => (
              <motion.div
                key={step.stepNumber || idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Timeline badge node */}
                <div className="absolute -left-5 top-1.5 w-10 h-10 rounded-full bg-slate-950 text-white border-2 border-sky-500/50 flex items-center justify-center text-xs font-black font-mono shadow-lg shadow-sky-500/20 group-hover:border-amber-400 group-hover:scale-110 transition-all">
                  {step.stepNumber || idx + 1}
                </div>

                <div className="bg-[#0B1224]/90 rounded-3xl p-6 sm:p-8 border border-slate-800/90 shadow-2xl hover:border-sky-500/40 transition-all duration-300 space-y-4 backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                        {getStepIcon(step.icon)}
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                          {step.subtitle}
                        </span>
                        <h2 className="text-2xl font-bold font-heading text-white">
                          Step {step.stepNumber || idx + 1}: {step.title}
                        </h2>
                      </div>
                    </div>

                    {step.duration && (
                      <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold shrink-0 self-start sm:self-center">
                        Duration: {step.duration}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Key Deliverables */}
                  {step.deliverables && step.deliverables.length > 0 && (
                    <div className="pt-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        Phase Deliverables:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {step.deliverables.map((deliv, didx) => (
                          <span
                            key={didx}
                            className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            {deliv}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            to={ctaLink}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-amber-500 hover:from-sky-400 hover:to-amber-400 text-white font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-sky-500/25 inline-flex items-center gap-2 transition-all hover:scale-105"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
