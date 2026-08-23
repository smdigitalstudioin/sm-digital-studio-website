import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import { ImageUploader } from './ImageUploader';
import { TimelineMilestone, TechItem, TechCategory, ExperienceLevel } from '../../types';
import { TIMELINE_DATA, TECH_GRID } from '../../constants/data';
import {
  Save,
  CheckCircle2,
  Eye,
  RotateCcw,
  UserCheck,
  Calendar,
  Wrench,
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  EyeOff,
  Sparkles,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutManager: React.FC = () => {
  const {
    siteSettings,
    updateSiteSettings,
    timelineMilestones,
    addTimelineMilestone,
    updateTimelineMilestone,
    deleteTimelineMilestone,
    updateTimelineMilestones,
    techStack,
    addTechItem,
    updateTechItem,
    deleteTechItem,
    updateTechStack,
  } = useSite();

  const [activeSection, setActiveSection] = useState<'story' | 'founders' | 'timeline' | 'tech'>('story');

  // Story & Principles Form State
  const [aboutTitle, setAboutTitle] = useState(siteSettings.aboutTitle || '');
  const [aboutSubtitle, setAboutSubtitle] = useState(siteSettings.aboutSubtitle || '');
  const [journeyTitle, setJourneyTitle] = useState(siteSettings.journeyTitle || '');
  const [journeyText1, setJourneyText1] = useState(siteSettings.journeyText1 || '');
  const [journeyText2, setJourneyText2] = useState(siteSettings.journeyText2 || '');
  const [missionText, setMissionText] = useState(siteSettings.missionText || '');
  const [visionText, setVisionText] = useState(siteSettings.visionText || '');
  const [valuesText, setValuesText] = useState(siteSettings.valuesText || '');
  const [founderText, setFounderText] = useState(siteSettings.founderText || '');

  // Founder Section State
  const [foundersTitle, setFoundersTitle] = useState(siteSettings.foundersTitle || 'Meet the People Behind SM DIGITAL STUDIO');
  const [founder1Name, setFounder1Name] = useState(siteSettings.founder1Name || 'Sangamithran S.');
  const [founder1Role, setFounder1Role] = useState(siteSettings.founder1Role || 'Co-Founder & Technology Lead');
  const [founder1Bio, setFounder1Bio] = useState(siteSettings.founder1Bio || '');
  const [founder1Quote, setFounder1Quote] = useState(siteSettings.founder1Quote || '');
  const [founder1Photo, setFounder1Photo] = useState(siteSettings.founder1Photo || '');

  const [founder2Name, setFounder2Name] = useState(siteSettings.founder2Name || 'Mukesh Kumar S');
  const [founder2Role, setFounder2Role] = useState(siteSettings.founder2Role || 'Co-Founder & Creative Lead');
  const [founder2Bio, setFounder2Bio] = useState(siteSettings.founder2Bio || '');
  const [founder2Quote, setFounder2Quote] = useState(siteSettings.founder2Quote || '');
  const [founder2Photo, setFounder2Photo] = useState(siteSettings.founder2Photo || '');

  useEffect(() => {
    setAboutTitle(siteSettings.aboutTitle || '');
    setAboutSubtitle(siteSettings.aboutSubtitle || '');
    setJourneyTitle(siteSettings.journeyTitle || '');
    setJourneyText1(siteSettings.journeyText1 || '');
    setJourneyText2(siteSettings.journeyText2 || '');
    setMissionText(siteSettings.missionText || '');
    setVisionText(siteSettings.visionText || '');
    setValuesText(siteSettings.valuesText || '');
    setFounderText(siteSettings.founderText || '');
    setFoundersTitle(siteSettings.foundersTitle || 'Meet the People Behind SM DIGITAL STUDIO');
    setFounder1Name(siteSettings.founder1Name || 'Sangamithran S.');
    setFounder1Role(siteSettings.founder1Role || 'Co-Founder & Technology Lead');
    setFounder1Bio(siteSettings.founder1Bio || '');
    setFounder1Quote(siteSettings.founder1Quote || '');
    setFounder1Photo(siteSettings.founder1Photo || '');
    setFounder2Name(siteSettings.founder2Name || 'Mukesh Kumar S');
    setFounder2Role(siteSettings.founder2Role || 'Co-Founder & Creative Lead');
    setFounder2Bio(siteSettings.founder2Bio || '');
    setFounder2Quote(siteSettings.founder2Quote || '');
    setFounder2Photo(siteSettings.founder2Photo || '');
  }, [siteSettings]);

  // Milestone Modal State
  const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<TimelineMilestone | null>(null);
  const [milestoneYear, setMilestoneYear] = useState('2026');
  const [milestoneTitle, setMilestoneTitle] = useState('');
  const [milestoneDesc, setMilestoneDesc] = useState('');

  // Tech Item Modal State
  const [isTechModalOpen, setIsTechModalOpen] = useState(false);
  const [editingTech, setEditingTech] = useState<TechItem | null>(null);
  const [techName, setTechName] = useState('');
  const [techCategory, setTechCategory] = useState<TechCategory>('Web Development');
  const [techExperience, setTechExperience] = useState<ExperienceLevel>('Advanced');
  const [techSubtitle, setTechSubtitle] = useState('');
  const [techIcon, setTechIcon] = useState('Code2');

  const [selectedTechFilter, setSelectedTechFilter] = useState<string>('All');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const triggerSuccess = (msg: string) => {
    setStatusMessage(msg);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      aboutTitle,
      aboutSubtitle,
      journeyTitle,
      journeyText1,
      journeyText2,
      missionText,
      visionText,
      valuesText,
      founderText,
      foundersTitle,
      founder1Name,
      founder1Role,
      founder1Bio,
      founder1Quote,
      founder1Photo,
      founder2Name,
      founder2Role,
      founder2Bio,
      founder2Quote,
      founder2Photo,
    });
    triggerSuccess('About & Leadership settings saved successfully!');
  };

  // Milestone actions
  const openAddMilestone = () => {
    setEditingMilestone(null);
    setMilestoneYear('2026');
    setMilestoneTitle('');
    setMilestoneDesc('');
    setIsMilestoneModalOpen(true);
  };

  const openEditMilestone = (m: TimelineMilestone) => {
    setEditingMilestone(m);
    setMilestoneYear(m.year);
    setMilestoneTitle(m.title);
    setMilestoneDesc(m.desc);
    setIsMilestoneModalOpen(true);
  };

  const handleSaveMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!milestoneTitle.trim() || !milestoneDesc.trim()) return;

    if (editingMilestone) {
      updateTimelineMilestone(editingMilestone.id, {
        year: milestoneYear.trim(),
        title: milestoneTitle.trim(),
        desc: milestoneDesc.trim(),
      });
      triggerSuccess('Timeline milestone updated!');
    } else {
      addTimelineMilestone({
        year: milestoneYear.trim(),
        title: milestoneTitle.trim(),
        desc: milestoneDesc.trim(),
        isPublished: true,
      });
      triggerSuccess('New milestone added to timeline!');
    }
    setIsMilestoneModalOpen(false);
  };

  const handleResetTimeline = () => {
    if (confirm('Restore timeline to default 2026 Agency Evolution milestones?')) {
      updateTimelineMilestones(TIMELINE_DATA.map((t) => ({ ...t, isPublished: true })));
      triggerSuccess('Timeline reset to default 2026 milestones.');
    }
  };

  // Tech actions
  const openAddTech = () => {
    setEditingTech(null);
    setTechName('');
    setTechCategory('Web Development');
    setTechExperience('Advanced (Primary Production)');
    setTechSubtitle('');
    setTechIcon('Code2');
    setIsTechModalOpen(true);
  };

  const openEditTech = (t: TechItem) => {
    setEditingTech(t);
    setTechName(t.name);
    setTechCategory((t.category as TechCategory) || 'Web Development');
    setTechExperience(t.experienceLevel || 'Intermediate (Proficient)');
    setTechSubtitle(t.subtitle || t.description || '');
    setTechIcon(t.icon || 'Code2');
    setIsTechModalOpen(true);
  };

  const handleSaveTech = (e: React.FormEvent) => {
    e.preventDefault();
    if (!techName.trim()) return;

    if (editingTech) {
      const techId = editingTech.id || editingTech.name;
      updateTechItem(techId, {
        name: techName.trim(),
        category: techCategory,
        experienceLevel: techExperience,
        subtitle: techSubtitle.trim(),
        icon: techIcon,
      });
      triggerSuccess(`Updated "${techName}" in Technology & Tooling!`);
    } else {
      addTechItem({
        name: techName.trim(),
        category: techCategory,
        experienceLevel: techExperience,
        subtitle: techSubtitle.trim(),
        icon: techIcon,
        isPublished: true,
      });
      triggerSuccess(`Added "${techName}" to Technology & Tooling!`);
    }
    setIsTechModalOpen(false);
  };

  const handleResetTech = () => {
    if (confirm('Restore Technology & Tooling matrix to default catalog?')) {
      updateTechStack(TECH_GRID.map((tg) => ({ ...tg, isPublished: true })));
      triggerSuccess('Technology matrix reset to default catalog.');
    }
  };

  const filteredTechList = techStack.filter((item) => {
    if (selectedTechFilter === 'All') return true;
    return item.category === selectedTechFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            About & Studio Architecture
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            About Content & Matrix Manager
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Customize Brand Story, Leadership, Agency Evolution Timeline (2026 milestones), and Technology & Tooling Matrix.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Link
            to="/about"
            target="_blank"
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Preview About</span>
          </Link>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{statusMessage || 'Changes updated successfully!'}</span>
        </div>
      )}

      {/* Sub-Navigation Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-2">
        <button
          onClick={() => setActiveSection('story')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSection === 'story'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Brand Story & Mission</span>
        </button>

        <button
          onClick={() => setActiveSection('founders')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSection === 'founders'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Founders & Leadership</span>
        </button>

        <button
          onClick={() => setActiveSection('timeline')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSection === 'timeline'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Agency Evolution Timeline ({timelineMilestones.length})</span>
        </button>

        <button
          onClick={() => setActiveSection('tech')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeSection === 'tech'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Wrench className="w-4 h-4" />
          <span>Technology & Tooling ({techStack.length})</span>
        </button>
      </div>

      {/* SECTION 1: STORY & PRINCIPLES */}
      {activeSection === 'story' && (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Hero & Header Narrative
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  About Page Main Title
                </label>
                <input
                  type="text"
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                  placeholder="e.g. Crafting Digital Precision for Growing Businesses"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  value={aboutSubtitle}
                  onChange={(e) => setAboutSubtitle(e.target.value)}
                  placeholder="Brief descriptive subtitle"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Our Journey Title
              </label>
              <input
                type="text"
                value={journeyTitle}
                onChange={(e) => setJourneyTitle(e.target.value)}
                placeholder="e.g. A Modern Digital Studio Built on Creative Design & Data Rigor"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Journey Paragraph 1
                </label>
                <textarea
                  rows={4}
                  value={journeyText1}
                  onChange={(e) => setJourneyText1(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Journey Paragraph 2
                </label>
                <textarea
                  rows={4}
                  value={journeyText2}
                  onChange={(e) => setJourneyText2(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold font-heading text-slate-900 border-b border-slate-100 pb-3">
              Mission, Vision & Principles
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Mission Statement
                </label>
                <textarea
                  rows={4}
                  value={missionText}
                  onChange={(e) => setMissionText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Vision Statement
                </label>
                <textarea
                  rows={4}
                  value={visionText}
                  onChange={(e) => setVisionText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Core Values
                </label>
                <textarea
                  rows={4}
                  value={valuesText}
                  onChange={(e) => setValuesText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Story Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* SECTION 2: FOUNDERS & LEADERSHIP */}
      {activeSection === 'founders' && (
        <form onSubmit={handleSaveSettings} className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <UserCheck className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Founders & Leadership Section
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Founders Section Title
                </label>
                <input
                  type="text"
                  value={foundersTitle}
                  onChange={(e) => setFoundersTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Leadership Overview / Subtitle
                </label>
                <input
                  type="text"
                  value={founderText}
                  onChange={(e) => setFounderText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Founder 1 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h4 className="text-sm font-bold text-blue-600 uppercase tracking-wider">
                Founder 1 Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    value={founder1Name}
                    onChange={(e) => setFounder1Name(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Role / Designation</label>
                  <input
                    type="text"
                    value={founder1Role}
                    onChange={(e) => setFounder1Role(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Biography / Description</label>
                <textarea
                  rows={3}
                  value={founder1Bio}
                  onChange={(e) => setFounder1Bio(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                  placeholder="Describe technical background and focus areas..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Founder Quote</label>
                <input
                  type="text"
                  value={founder1Quote}
                  onChange={(e) => setFounder1Quote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs italic"
                  placeholder="e.g. Build with purpose. Learn continuously. Create work that delivers real value."
                />
              </div>

              <div>
                <ImageUploader
                  label="Founder 1 Portrait / Photo"
                  value={founder1Photo}
                  onChange={setFounder1Photo}
                />
              </div>
            </div>

            {/* Founder 2 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h4 className="text-sm font-bold text-emerald-600 uppercase tracking-wider">
                Founder 2 Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    value={founder2Name}
                    onChange={(e) => setFounder2Name(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Role / Designation</label>
                  <input
                    type="text"
                    value={founder2Role}
                    onChange={(e) => setFounder2Role(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Biography / Description</label>
                <textarea
                  rows={3}
                  value={founder2Bio}
                  onChange={(e) => setFounder2Bio(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs"
                  placeholder="Describe creative background and focus areas..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Founder Quote</label>
                <input
                  type="text"
                  value={founder2Quote}
                  onChange={(e) => setFounder2Quote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs italic"
                  placeholder="e.g. Good design doesn't just look better—it communicates better."
                />
              </div>

              <div>
                <ImageUploader
                  label="Founder 2 Portrait / Photo"
                  value={founder2Photo}
                  onChange={setFounder2Photo}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Leadership Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* SECTION 3: AGENCY EVOLUTION TIMELINE */}
      {activeSection === 'timeline' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Agency Evolution Timeline (2026 Milestones)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Add, edit, or reorder key studio milestones and evolution narrative.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetTimeline}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5"
                title="Restore default 2026 milestones"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore 2026 Defaults</span>
              </button>

              <button
                onClick={openAddMilestone}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Milestone</span>
              </button>
            </div>
          </div>

          {/* Milestones List */}
          <div className="space-y-4">
            {timelineMilestones.map((item, idx) => (
              <div
                key={item.id || idx}
                className={`bg-white p-6 rounded-3xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  item.isPublished === false
                    ? 'border-dashed border-amber-300 opacity-75'
                    : 'border-slate-200 hover:border-blue-400 shadow-sm'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 font-mono font-bold text-sm flex items-center justify-center shrink-0 border border-blue-100">
                    {item.year}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold font-heading text-slate-900">
                        {item.title}
                      </h4>
                      {item.isPublished === false && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() =>
                      updateTimelineMilestone(item.id, {
                        isPublished: item.isPublished === false ? true : false,
                      })
                    }
                    className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    title={item.isPublished === false ? 'Publish milestone' : 'Hide milestone'}
                  >
                    {item.isPublished === false ? (
                      <EyeOff className="w-4 h-4 text-amber-600" />
                    ) : (
                      <Eye className="w-4 h-4 text-emerald-600" />
                    )}
                  </button>

                  <button
                    onClick={() => openEditMilestone(item)}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Delete milestone "${item.title}"?`)) {
                        deleteTimelineMilestone(item.id);
                        triggerSuccess('Milestone deleted.');
                      }
                    }}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: TECHNOLOGY & TOOLING */}
      {activeSection === 'tech' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold font-heading text-slate-900">
                Technology & Tooling Matrix Manager
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Manage tools, categories (Web Development, Analytics, Design, Video, Deployment), and experience levels (Advanced, Intermediate, Beginner).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleResetTech}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5"
                title="Restore default catalog tools"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Catalog</span>
              </button>

              <button
                onClick={openAddTech}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Technology</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 mr-2 uppercase tracking-wider">
              Category:
            </span>
            {['All', 'Web Development', 'Analytics', 'Design', 'Video', 'Deployment'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedTechFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTechFilter === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat} ({cat === 'All' ? techStack.length : techStack.filter((t) => t.category === cat).length})
              </button>
            ))}
          </div>

          {/* Tech Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTechList.map((item) => (
              <div
                key={item.id || item.name}
                className={`bg-white p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                  item.isPublished === false
                    ? 'border-dashed border-amber-300 opacity-75'
                    : 'border-slate-200 hover:border-blue-400 hover:shadow-md'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-bold font-heading text-slate-900">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        (item.experienceLevel || '').toLowerCase().includes('advanced') ||
                        (item.experienceLevel || '').toLowerCase().includes('primary')
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {item.experienceLevel || 'Intermediate (Proficient)'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.subtitle || item.description || 'Production tool.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      const techId = item.id || item.name;
                      updateTechItem(techId, {
                        isPublished: item.isPublished === false ? true : false,
                      });
                    }}
                    className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1"
                  >
                    {item.isPublished === false ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5 text-amber-500" />
                        <span>Hidden</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Visible</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditTech(item)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        const techId = item.id || item.name;
                        if (confirm(`Remove "${item.name}" from Technology Matrix?`)) {
                          deleteTechItem(techId);
                          triggerSuccess(`Removed ${item.name}`);
                        }
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MILESTONE MODAL */}
      {isMilestoneModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900">
                {editingMilestone ? 'Edit Timeline Milestone' : 'Add Evolution Milestone'}
              </h3>
              <button
                onClick={() => setIsMilestoneModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMilestone} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Year</label>
                  <input
                    type="text"
                    value={milestoneYear}
                    onChange={(e) => setMilestoneYear(e.target.value)}
                    placeholder="2026"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                    required
                  />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Milestone Title</label>
                  <input
                    type="text"
                    value={milestoneTitle}
                    onChange={(e) => setMilestoneTitle(e.target.value)}
                    placeholder="e.g. The Beginning"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Milestone Description</label>
                <textarea
                  rows={4}
                  value={milestoneDesc}
                  onChange={(e) => setMilestoneDesc(e.target.value)}
                  placeholder="Describe what was achieved or launched..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs leading-relaxed"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsMilestoneModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  {editingMilestone ? 'Save Changes' : 'Add Milestone'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TECH MODAL */}
      {isTechModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold font-heading text-slate-900">
                {editingTech ? `Edit Tool: ${editingTech.name}` : 'Add Technology to Matrix'}
              </h3>
              <button
                onClick={() => setIsTechModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTech} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Technology / Tool Name</label>
                <input
                  type="text"
                  value={techName}
                  onChange={(e) => setTechName(e.target.value)}
                  placeholder="e.g. React, Power BI, Premiere Pro"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Category</label>
                  <select
                    value={techCategory}
                    onChange={(e) => setTechCategory(e.target.value as TechCategory)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Design">Design</option>
                    <option value="Video">Video</option>
                    <option value="Deployment">Deployment</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Experience Level</label>
                  <select
                    value={techExperience}
                    onChange={(e) => setTechExperience(e.target.value as ExperienceLevel)}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
                  >
                    <option value="Advanced (Primary Production)">Advanced (Primary Production)</option>
                    <option value="Intermediate (Proficient)">Intermediate (Proficient)</option>
                    <option value="Beginner (Foundational)">Beginner (Foundational)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Capability Subtitle</label>
                <input
                  type="text"
                  value={techSubtitle}
                  onChange={(e) => setTechSubtitle(e.target.value)}
                  placeholder="e.g. Modern component-based web development"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsTechModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md"
                >
                  {editingTech ? 'Save Tool Changes' : 'Add to Matrix'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
