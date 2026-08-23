import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import { ProcessStepItem } from '../../types';
import {
  ListOrdered,
  Plus,
  Edit2,
  Trash2,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  RotateCcw,
  Save,
  ExternalLink,
  MessageSquare,
  Compass,
  Palette,
  Code2,
  Rocket,
  ShieldCheck,
  Zap,
  Sliders,
  Layers,
  Search,
  FileText,
  Clock,
  Sparkles,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';

const AVAILABLE_ICONS = [
  { name: 'MessageSquare', label: 'Message / Chat', icon: MessageSquare },
  { name: 'Compass', label: 'Compass / Planning', icon: Compass },
  { name: 'Palette', label: 'Palette / Design', icon: Palette },
  { name: 'Code2', label: 'Code / Development', icon: Code2 },
  { name: 'CheckCircle2', label: 'Check / Quality QA', icon: CheckCircle2 },
  { name: 'Rocket', label: 'Rocket / Launch', icon: Rocket },
  { name: 'Zap', label: 'Zap / Speed & Impact', icon: Zap },
  { name: 'Sliders', label: 'Sliders / Configuration', icon: Sliders },
  { name: 'Layers', label: 'Layers / Architecture', icon: Layers },
  { name: 'Search', label: 'Search / Analysis', icon: Search },
  { name: 'FileText', label: 'FileText / Documentation', icon: FileText },
  { name: 'Clock', label: 'Clock / Maintenance', icon: Clock },
  { name: 'Sparkles', label: 'Sparkles / AI & Polish', icon: Sparkles },
  { name: 'ShieldCheck', label: 'Shield / Support', icon: ShieldCheck },
];

export const ProcessManager: React.FC = () => {
  const {
    processSteps,
    siteSettings,
    updateSiteSettings,
    addProcessStep,
    updateProcessStep,
    deleteProcessStep,
    reorderProcessSteps,
    resetProcessSteps,
  } = useSite();

  // Header settings state
  const [heroBadge, setHeroBadge] = useState(siteSettings.processHeroBadge || 'OUR WORKFLOW');
  const [heroTitle, setHeroTitle] = useState(siteSettings.processHeroTitle || 'A Clear Process From Idea to Delivery');
  const [heroSubtitle, setHeroSubtitle] = useState(
    siteSettings.processHeroSubtitle ||
      'From the first requirement discussion to final delivery and post-launch support, we follow a structured and transparent workflow designed to keep every project clear, collaborative, and on track.'
  );
  const [ctaText, setCtaText] = useState(
    siteSettings.processCtaText || 'Start Your Project'
  );
  const [ctaLink, setCtaLink] = useState(siteSettings.processCtaLink || '/request-quote');

  const [headerSaved, setHeaderSaved] = useState(false);

  useEffect(() => {
    setHeroBadge(siteSettings.processHeroBadge || 'OUR WORKFLOW');
    setHeroTitle(siteSettings.processHeroTitle || 'A Clear Process From Idea to Delivery');
    setHeroSubtitle(
      siteSettings.processHeroSubtitle ||
        'From the first requirement discussion to final delivery and post-launch support, we follow a structured and transparent workflow designed to keep every project clear, collaborative, and on track.'
    );
    setCtaText(siteSettings.processCtaText || 'Start Your Project');
    setCtaLink(siteSettings.processCtaLink || '/request-quote');
  }, [siteSettings]);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStep, setEditingStep] = useState<ProcessStepItem | null>(null);

  // Modal Form State
  const [stepNumber, setStepNumber] = useState<number>(1);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('MessageSquare');
  const [deliverablesStr, setDeliverablesStr] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  const handleSaveHeader = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      processHeroBadge: heroBadge.trim(),
      processHeroTitle: heroTitle.trim(),
      processHeroSubtitle: heroSubtitle.trim(),
      processCtaText: ctaText.trim(),
      processCtaLink: ctaLink.trim(),
    });
    setHeaderSaved(true);
    setTimeout(() => setHeaderSaved(false), 3000);
  };

  const handleOpenAddModal = () => {
    setEditingStep(null);
    setStepNumber(processSteps.length + 1);
    setTitle('');
    setSubtitle(`PHASE 0${processSteps.length + 1} // `);
    setDuration('2 - 3 Days');
    setDescription('');
    setIcon('MessageSquare');
    setDeliverablesStr('');
    setIsPublished(true);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (step: ProcessStepItem) => {
    setEditingStep(step);
    setStepNumber(step.stepNumber);
    setTitle(step.title);
    setSubtitle(step.subtitle);
    setDuration(step.duration);
    setDescription(step.description);
    setIcon(step.icon || 'MessageSquare');
    setDeliverablesStr(step.deliverables ? step.deliverables.join('\n') : '');
    setIsPublished(step.isPublished !== false);
    setIsModalOpen(true);
  };

  const handleSaveStep = (e: React.FormEvent) => {
    e.preventDefault();
    const deliverablesList = deliverablesStr
      .split(/[\n,]/)
      .map((d) => d.trim())
      .filter(Boolean);

    if (editingStep) {
      updateProcessStep(editingStep.stepNumber, {
        title: title.trim(),
        subtitle: subtitle.trim(),
        duration: duration.trim(),
        description: description.trim(),
        icon,
        deliverables: deliverablesList,
        isPublished,
      });
    } else {
      addProcessStep({
        stepNumber,
        title: title.trim(),
        subtitle: subtitle.trim(),
        duration: duration.trim(),
        description: description.trim(),
        icon,
        deliverables: deliverablesList,
        isPublished,
      });
    }

    setIsModalOpen(false);
  };

  const handleDeleteStep = (stepNumberToDelete: number, stepTitle: string) => {
    if (confirm(`Are you sure you want to delete Step ${stepNumberToDelete}: "${stepTitle}"?`)) {
      deleteProcessStep(stepNumberToDelete);
    }
  };

  const handleRestoreDefaults = () => {
    if (
      confirm(
        'Restore all 7 working process steps to their original verified default structure? Any custom steps will be replaced.'
      )
    ) {
      resetProcessSteps();
    }
  };

  const renderIcon = (iconName: string) => {
    const matched = AVAILABLE_ICONS.find((i) => i.name === iconName);
    if (matched) {
      const IconComponent = matched.icon;
      return <IconComponent className="w-5 h-5 text-blue-600" />;
    }
    return <CheckCircle2 className="w-5 h-5 text-blue-600" />;
  };

  return (
    <div className="space-y-8">
      {/* Header & Overview Card */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              Methodology Editor
            </span>
            <span className="text-xs font-bold text-slate-400">
              ({processSteps.length} Active Steps)
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
            Working Process & Workflow Steps
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
            Customize the step-by-step agency methodology showcased to prospective clients on the Process page. Reorder, add phases, edit deliverables, or customize timelines.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/process"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <span>Live Process Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handleRestoreDefaults}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs flex items-center gap-1.5 transition-colors"
            title="Restore original 7 verified steps"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset 7 Steps</span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Step</span>
          </button>
        </div>
      </div>

      {/* Process Page Header Customizer */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-heading text-slate-900">
                Process Page Header & CTA Settings
              </h3>
              <p className="text-xs text-slate-500">
                Configure the headline, subtitle description, and bottom call-to-action on /process.
              </p>
            </div>
          </div>

          <button
            onClick={handleSaveHeader}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Header</span>
          </button>
        </div>

        {headerSaved && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Process page header configuration saved!</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Top Badge Text
            </label>
            <input
              type="text"
              value={heroBadge}
              onChange={(e) => setHeroBadge(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Proven Methodology"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Main Page Headline
            </label>
            <input
              type="text"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Our 7-Step Working Process"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Header Subtitle Description
            </label>
            <textarea
              rows={2}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Detailed description of your workflow..."
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Bottom CTA Button Text
            </label>
            <input
              type="text"
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              CTA Button Link
            </label>
            <input
              type="text"
              value={ctaLink}
              onChange={(e) => setCtaLink(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Step List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-base font-extrabold font-heading text-slate-900 flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-blue-600" />
            <span>Process Phases ({processSteps.length})</span>
          </h3>
          <span className="text-xs text-slate-400">
            Use arrows to re-order sequence
          </span>
        </div>

        <div className="space-y-4">
          {processSteps.map((step, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === processSteps.length - 1;
            const isHidden = step.isPublished === false;

            return (
              <div
                key={step.stepNumber}
                className={`bg-white rounded-3xl p-6 border transition-all ${
                  isHidden
                    ? 'border-slate-200 opacity-60 bg-slate-50/70'
                    : 'border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Left: Step Info */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex flex-col items-center justify-center shrink-0 shadow-md">
                      <span className="text-[9px] uppercase font-bold text-blue-400">
                        Step
                      </span>
                      <span className="text-base font-black font-mono leading-none">
                        {step.stepNumber}
                      </span>
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                          {step.subtitle}
                        </span>
                        {step.duration && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200/50">
                            ⏱ {step.duration}
                          </span>
                        )}
                        {isHidden && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">
                            Hidden / Draft
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="p-1 rounded-lg bg-slate-100">
                          {renderIcon(step.icon)}
                        </div>
                        <h4 className="text-lg font-bold font-heading text-slate-900">
                          {step.title}
                        </h4>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                        {step.description}
                      </p>

                      {/* Deliverables tags */}
                      {step.deliverables && step.deliverables.length > 0 && (
                        <div className="pt-2 flex flex-wrap gap-1.5">
                          {step.deliverables.map((deliv, didx) => (
                            <span
                              key={didx}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                              {deliv}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end lg:self-center border-t lg:border-t-0 pt-3 lg:pt-0 w-full lg:w-auto justify-end">
                    {/* Reorder Buttons */}
                    <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
                      <button
                        type="button"
                        disabled={isFirst}
                        onClick={() => reorderProcessSteps(idx, idx - 1)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isFirst
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-slate-700 hover:bg-white hover:text-blue-600 shadow-sm'
                        }`}
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={isLast}
                        onClick={() => reorderProcessSteps(idx, idx + 1)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isLast
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-slate-700 hover:bg-white hover:text-blue-600 shadow-sm'
                        }`}
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Publish/Hide Toggle */}
                    <button
                      type="button"
                      onClick={() =>
                        updateProcessStep(step.stepNumber, {
                          isPublished: isHidden ? true : false,
                        })
                      }
                      className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors ${
                        isHidden
                          ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60'
                      }`}
                      title={isHidden ? 'Publish Step' : 'Hide from Public Website'}
                    >
                      {isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>

                    {/* Edit Button */}
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(step)}
                      className="px-3 py-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => handleDeleteStep(step.stepNumber, step.title)}
                      className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-bold text-xs transition-colors"
                      title="Delete Step"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="bg-[#0F172A] text-white p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                  <ListOrdered className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading">
                    {editingStep ? `Edit Step ${editingStep.stepNumber}` : 'Add New Process Step'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Define the phase headline, deliverables, and estimated duration.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStep} className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Step Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Requirement Discussion & Discovery"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Phase Subtitle / Label
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. PHASE 01 // DISCOVERY"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Estimated Time Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. 1 - 2 Days"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Icon Theme
                  </label>
                  <select
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {AVAILABLE_ICONS.map((opt) => (
                      <option key={opt.name} value={opt.name}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Step Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Explain what happens during this phase, client collaboration, reviews, and execution..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Deliverables (One per line or comma separated)
                  </label>
                  <textarea
                    rows={3}
                    value={deliverablesStr}
                    onChange={(e) => setDeliverablesStr(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={"Initial Scope Document\nWireframes & Moodboard\nTechnical Architecture"}
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    Each deliverable will be displayed with a verified green checkmark badge.
                  </span>
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="stepIsPublished"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                  />
                  <label htmlFor="stepIsPublished" className="text-xs font-bold text-slate-700 cursor-pointer">
                    Publish this step on the public Process page
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingStep ? 'Update Step' : 'Add Step'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
