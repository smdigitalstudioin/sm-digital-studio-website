import {
  MessageSquare,
  Compass,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  Search,
  CheckCircle2,
  FileCheck,
  Send,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useSite } from '../../context/SiteContext';

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Compass,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  Search,
  CheckCircle2,
  FileCheck,
  Send,
  Sparkles,
};

export function ProcessTimeline() {
  const { siteSettings, processSteps } = useSite();

  const badge = siteSettings.processHeroBadge || 'OUR PROCESS';
  const title = siteSettings.processHeroTitle || 'A Clear Process From Idea to Delivery';
  const subtitle =
    siteSettings.processHeroSubtitle ||
    'Structured 7-step workflow designed to keep every project transparent, efficient, and on track.';

  const defaultSteps = [
    {
      step: '01',
      title: 'Discover',
      description: 'Understanding requirements & business goals.',
      icon: MessageSquare,
      color: 'bg-blue-600',
    },
    {
      step: '02',
      title: 'Plan',
      description: 'Project architecture & structured scope.',
      icon: Compass,
      color: 'bg-indigo-600',
    },
    {
      step: '03',
      title: 'Design',
      description: 'Visual direction, mockups & brand identity.',
      icon: Palette,
      color: 'bg-purple-600',
    },
    {
      step: '04',
      title: 'Build',
      description: 'Clean development, dashboards & video edits.',
      icon: Code2,
      color: 'bg-sky-600',
    },
    {
      step: '05',
      title: 'Test',
      description: 'Quality checks, responsive audits & refinement.',
      icon: ShieldCheck,
      color: 'bg-teal-600',
    },
    {
      step: '06',
      title: 'Launch',
      description: 'Live deployment & agreed assets delivery.',
      icon: Rocket,
      color: 'bg-amber-500',
    },
    {
      step: '07',
      title: 'Support',
      description: 'Post-launch assistance & ongoing maintenance.',
      icon: Headphones,
      color: 'bg-emerald-600',
    },
  ];

  const colors = [
    'bg-blue-600',
    'bg-indigo-600',
    'bg-purple-600',
    'bg-sky-600',
    'bg-teal-600',
    'bg-amber-500',
    'bg-emerald-600',
  ];

  const displaySteps =
    processSteps && processSteps.length > 0
      ? processSteps.map((s, idx) => {
          const IconComp = (s.icon && ICON_MAP[s.icon]) || ICON_MAP[s.iconName || ''] || defaultSteps[idx % defaultSteps.length].icon;
          const num = s.stepNumber || String(idx + 1).padStart(2, '0');
          return {
            step: typeof num === 'number' ? String(num).padStart(2, '0') : String(num),
            title: s.title,
            description: s.shortDesc || s.fullDesc || '',
            icon: IconComp,
            color: colors[idx % colors.length],
          };
        })
      : defaultSteps;

  return (
    <section className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
            {badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-slate-600 text-sm">
            {subtitle}
          </p>
        </div>

        {/* Connected Process Steps */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden xl:block absolute top-7 left-8 right-8 h-0.5 border-t-2 border-dashed border-slate-200 z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6 relative z-10">
            {displaySteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col items-center text-center space-y-2.5 group p-4 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all"
                >
                  {/* Step Icon Circle */}
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.color} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Step Label */}
                  <span className="text-[10px] font-bold font-mono tracking-widest uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                    STEP {item.step}
                  </span>

                  {/* Title */}
                  <h3 className="text-sm font-bold font-heading text-slate-900">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[11px] text-slate-500 leading-snug">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
