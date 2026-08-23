import { Link } from 'react-router-dom';
import { Code2, TrendingUp, PenTool, Film, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useSite } from '../../context/SiteContext';

export function ServicesPreview() {
  const { siteSettings } = useSite();

  const badge = siteSettings.servicesSectionBadge || 'WHAT WE DO';
  const title = siteSettings.servicesSectionTitle || 'Digital Solutions Designed Around Your Business';
  const subtitle =
    siteSettings.servicesSectionSubtitle ||
    'From websites and business dashboards to creative design and video production, we combine technology and creativity to deliver practical digital solutions.';

  const servicesData = [
    {
      id: 'web-dev',
      title: 'Web Development',
      description: 'Responsive, fast, and SEO-friendly websites that help your business grow online.',
      icon: Code2,
      iconBg: 'bg-blue-500',
      link: '/services#websites',
    },
    {
      id: 'dashboards',
      title: 'Dashboard Solutions',
      description: 'Power BI, Excel & custom dashboards that turn data into actionable insights.',
      icon: TrendingUp,
      iconBg: 'bg-teal-500',
      link: '/services#dashboards',
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      description: 'Eye-catching posters, social media designs and brand identities that stand out.',
      icon: PenTool,
      iconBg: 'bg-purple-600',
      link: '/services#design',
    },
    {
      id: 'video-editing',
      title: 'Video Editing',
      description: 'Engaging videos, reels, promos and motion graphics that tell your story.',
      icon: Film,
      iconBg: 'bg-rose-500',
      link: '/services#video',
    },
    {
      id: 'branding-solutions',
      title: 'Branding Solutions',
      description: 'Complete branding solutions to build a strong and memorable brand presence.',
      icon: Star,
      iconBg: 'bg-amber-500',
      link: '/services#branding',
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
            {badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
            {title}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 5 Clean Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {servicesData.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  {/* Circle Icon Badge */}
                  <div className="flex justify-center mb-5">
                    <div className={`w-14 h-14 rounded-full ${s.iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="text-center space-y-2">
                    <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-blue-600 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="mt-6 pt-4 text-center">
                  <Link
                    to={s.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors group-hover:translate-x-0.5"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
