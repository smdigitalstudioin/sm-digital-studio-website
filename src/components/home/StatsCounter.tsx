import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Palette, BarChart3, Globe, CheckCircle2, Clock } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const { stats } = useSite();

  const defaultMetrics = [
    {
      value: '50+',
      label: 'Poster Designs',
      subtitle: 'High-impact marketing graphics crafted for brands, campaigns, and social media.',
      icon: Palette,
    },
    {
      value: '15+',
      label: 'Excel & BI Dashboards',
      subtitle: 'Automated analytics dashboards designed for clearer, data-driven decisions.',
      icon: BarChart3,
    },
    {
      value: '25+',
      label: 'Websites Built',
      subtitle: 'Modern, responsive websites developed to strengthen your digital presence.',
      icon: Globe,
    },
    {
      value: '100%',
      label: 'Commitment to Quality',
      subtitle: 'Focused on reliable delivery, thoughtful design, and clean implementation.',
      icon: CheckCircle2,
    },
    {
      value: '12h',
      label: 'Daily Availability',
      subtitle: 'Client communication and project support available from 10 AM to 10 PM.',
      icon: Clock,
    },
  ];

  const iconList = [Palette, BarChart3, Globe, CheckCircle2, Clock];

  const displayMetrics =
    stats && stats.length > 0
      ? stats.map((s, idx) => ({
          value: `${s.value}${s.suffix || ''}`,
          label: s.label,
          subtitle: s.description || '',
          icon: iconList[idx % iconList.length],
        }))
      : defaultMetrics;

  return (
    <section ref={ref} className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="bg-[#0B132B] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-800 relative overflow-hidden"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-6 relative z-10">
            {displayMetrics.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 group justify-start"
                >
                  <div className="w-11 h-11 rounded-2xl bg-blue-950/70 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0 shadow-lg shadow-sky-500/10 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-2xl sm:text-3xl font-black font-heading text-white tracking-tight">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-200 font-bold mt-0.5">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-slate-400 font-sans leading-tight mt-0.5 hidden sm:block">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
