import { useSite } from '../../context/SiteContext';
import {
  Palette,
  Smartphone,
  BarChart3,
  Zap,
  DollarSign,
  MessageSquare,
  Headphones,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export function WhyChooseUs() {
  const { siteSettings } = useSite();

  const badge = siteSettings.whyChooseUsBadge || 'WHY SM DIGITAL STUDIO';
  const title =
    siteSettings.whyChooseUsTitle || 'Where Design Meets Technology';
  const subtitle =
    siteSettings.whyChooseUsSubtitle ||
    'We bring creative thinking, modern technology, and practical business understanding together to create solutions that are useful, reliable, and built around your goals.';

  const pillars = [
    {
      title: 'Professional Design',
      desc: 'Bespoke layouts, refined color palettes, and typographic harmony crafted specifically for your brand identity.',
      icon: <Palette className="w-5 h-5 text-sky-400" />,
      tag: 'Pixel-Perfect',
    },
    {
      title: 'Responsive Websites',
      desc: 'Fluid mobile and desktop performance built on React 19 and Tailwind CSS with comprehensive performance reviews.',
      icon: <Smartphone className="w-5 h-5 text-amber-400" />,
      tag: 'Performance Review',
    },
    {
      title: 'Interactive Dashboards',
      desc: 'Transform raw data into automated, visual intelligence in Excel, Power BI, and modern analytics tools.',
      icon: <BarChart3 className="w-5 h-5 text-sky-400" />,
      tag: 'Automated BI',
    },
    {
      title: 'Fast Turnaround Delivery',
      desc: 'Streamlined agile workflow ensuring on-time project completion without compromising on testing or quality.',
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      tag: 'On-Time Handover',
    },
    {
      title: 'Affordable Transparent Pricing',
      desc: 'Flexible pricing packages tailored for businesses and growing brands with zero surprise maintenance costs.',
      icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
      tag: 'No Hidden Fees',
    },
    {
      title: 'Reliable Communication',
      desc: 'Direct WhatsApp and Email milestone updates throughout every phase of design, development, and delivery.',
      icon: <MessageSquare className="w-5 h-5 text-sky-400" />,
      tag: 'Clear Updates',
    },
    {
      title: 'Post-Delivery Assistance',
      desc: 'Post-launch maintenance, guidance, and technical assistance after delivery based on your agreed package.',
      icon: <Headphones className="w-5 h-5 text-amber-400" />,
      tag: 'After Delivery',
    },
  ];

  return (
    <section className="py-24 bg-[#030712] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-sky-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-400">
              {badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
            {title}
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-[#0B1224]/90 border border-slate-800/90 hover:border-sky-500/40 hover:bg-[#0F182E] hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 group flex flex-col justify-between backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/70 group-hover:scale-110 group-hover:border-sky-500/40 transition-all duration-300 shadow-inner">
                    {pillar.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-slate-400 text-[10px] font-mono font-bold uppercase tracking-wide">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="text-base font-bold font-heading text-white mb-2 group-hover:text-sky-300 transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>Verified Quality Standard</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
