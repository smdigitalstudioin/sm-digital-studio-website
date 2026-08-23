import { useState } from 'react';
import { ProjectItem } from '../../types';
import { X, CheckCircle2, Cpu, Star, MessageSquare, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { handleImageError, resolveProjectImage } from '../../utils/imageFallback';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello SM DIGITAL STUDIO! I am looking at your case study "${project.title}" and would like to discuss a similar project for my business.`
  );
  const whatsappUrl = `https://wa.me/916385205126?text=${whatsappMessage}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col relative my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close project modal"
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero cover image */}
          <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-900">
            <img
              src={resolveProjectImage(project.image, project.category, project.subcategory, project.title)}
              alt={project.title}
              className="w-full h-full object-cover"
              onError={(e) => handleImageError(e, project.category, project.subcategory)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold uppercase tracking-wider">
                  {project.category}
                </span>
                {project.subcategory && (
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-medium">
                    {project.subcategory}
                  </span>
                )}
                {project.year && (
                  <span className="px-3 py-1 rounded-full bg-slate-800/80 text-slate-300 text-xs font-mono">
                    {project.year}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading">{project.title}</h2>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Overview */}
            <div className="space-y-2">
              <h3 className="text-sm font-extrabold uppercase font-mono tracking-wider text-blue-600">
                // PROJECT BRIEF & SCOPE
              </h3>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {project.longDescription || project.shortDescription}
              </p>
            </div>

            {/* Case Study Core 3-Box Framework */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Requirement */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <h4 className="text-xs font-bold font-mono uppercase text-amber-900">1. Client Requirement</h4>
                </div>
                <p className="text-xs text-amber-950/80 leading-relaxed">
                  {project.requirement || 'Client required a tailored digital solution delivered on a transparent timeline with high visual standard.'}
                </p>
              </div>

              {/* What We Did */}
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <h4 className="text-xs font-bold font-mono uppercase text-blue-900">2. What We Did</h4>
                </div>
                <p className="text-xs text-blue-950/80 leading-relaxed">
                  {project.whatWeDid || 'Designed custom architecture, developed responsive layouts, structured formulas and delivered high-quality assets.'}
                </p>
              </div>

              {/* Result */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <h4 className="text-xs font-bold font-mono uppercase text-emerald-900">3. Measurable Result</h4>
                </div>
                <p className="text-xs text-emerald-950/80 leading-relaxed font-medium">
                  {project.result || 'Successfully deployed with 100% responsive compatibility, clean maintainable code, and high client satisfaction.'}
                </p>
              </div>
            </div>

            {/* Key Features & Deliverables */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold font-heading text-slate-900 flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  Key Deliverables & Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies & Tools */}
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-500 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-600" />
                Tools & Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.toolsUsed?.map((tool, idx) => (
                  <span key={`tool-${idx}`} className="px-3 py-1 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold font-mono">
                    {tool}
                  </span>
                ))}
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-200">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuss Similar Project on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-xs sm:text-sm transition-colors cursor-pointer text-center"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
