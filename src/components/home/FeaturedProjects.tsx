import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ProjectItem } from '../../types';
import { useSite } from '../../context/SiteContext';
import { ChevronLeft, ChevronRight, ArrowRight, Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { projects, siteSettings } = useSite();

  const badge = siteSettings.featuredProjectsBadge || siteSettings.portfolioSectionBadge || 'SELECTED WORK';
  const title =
    siteSettings.featuredProjectsTitle || siteSettings.portfolioSectionTitle || "Ideas We've Turned Into Digital Experiences";
  const subtitle =
    siteSettings.featuredProjectsSubtitle || siteSettings.portfolioSectionSubtitle ||
    'Explore selected websites, dashboards, designs, and digital projects created by SM DIGITAL STUDIO.';

  const featuredList = projects.filter((p) => p.isPublished !== false).slice(0, 6);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-[#FAFAFC] relative overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Title & View All */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-1.5 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 font-mono">
              // {badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 tracking-tight">
              {title}
            </h2>
            <p className="text-slate-500 text-sm">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/portfolio"
              className="px-4 py-2 rounded-full border border-slate-300 hover:border-blue-500 bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <span>View All Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Horizontal Slider Area with Left & Right Arrow Buttons */}
        <div className="relative group">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Previous Projects"
            className="absolute left-[-16px] sm:left-[-20px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:text-blue-600 hover:border-blue-400 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Next Projects"
            className="absolute right-[-16px] sm:right-[-20px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 hover:text-blue-600 hover:border-blue-400 flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-6 overflow-x-auto no-scrollbar scroll-smooth py-2 px-1"
          >
            {featuredList.map((project, idx) => (
              <div
                key={project.id || idx}
                className="w-[320px] sm:w-[360px] shrink-0 bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image cover */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={resolveProjectImage(project.image, project.category, project.subcategory, project.title)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => handleImageError(e, project.category, project.subcategory)}
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-blue-700 text-[10px] font-mono font-bold uppercase shadow-xs">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Case Study Details */}
                  <div className="p-5 space-y-3 text-left">
                    <h3 className="text-base font-extrabold text-slate-900 font-heading line-clamp-1">
                      {project.title}
                    </h3>

                    {project.requirement && (
                      <div className="text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-1">
                        <span className="font-bold text-slate-700 block font-mono text-[10px] uppercase">Client Requirement:</span>
                        <p className="text-slate-600 line-clamp-2">{project.requirement}</p>
                      </div>
                    )}

                    {project.whatWeDid && (
                      <div className="text-[11px] space-y-0.5">
                        <span className="font-bold text-slate-700 font-mono text-[10px] uppercase">What We Did:</span>
                        <p className="text-slate-600 line-clamp-2">{project.whatWeDid}</p>
                      </div>
                    )}

                    {project.result && (
                      <div className="text-[11px] flex items-start gap-1.5 text-emerald-800 bg-emerald-50/60 p-2 rounded-xl border border-emerald-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2 font-medium">{project.result}</span>
                      </div>
                    )}

                    {/* Tools used */}
                    {project.toolsUsed && project.toolsUsed.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
                        {project.toolsUsed.map((tool, tidx) => (
                          <span key={tidx} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-semibold">
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
