import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { ServiceDetail, ServiceCategory } from '../../types';
import { Plus, Edit2, Trash2, Save, X, Sparkles, Eye, EyeOff } from 'lucide-react';

export const ServicesManager: React.FC = () => {
  const { services, addService, updateService, deleteService } = useSite();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Websites');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [deliverablesText, setDeliverablesText] = useState('');
  const [technologiesText, setTechnologiesText] = useState('');
  const [idealForText, setIdealForText] = useState('');

  const startAdd = () => {
    setTitle('');
    setCategory('Websites');
    setShortDesc('');
    setFullDesc('');
    setDeliverablesText('');
    setTechnologiesText('');
    setIdealForText('');
    setIsAddingNew(true);
    setEditingId(null);
  };

  const startEdit = (s: ServiceDetail) => {
    setEditingId(s.id);
    setIsAddingNew(false);
    setTitle(s.title || '');
    setCategory(s.category || 'Websites');
    setShortDesc(s.shortDesc || '');
    setFullDesc(s.fullDesc || '');
    setDeliverablesText(s.deliverables?.join('\n') || '');
    setTechnologiesText(s.technologies?.join(', ') || '');
    setIdealForText(s.idealFor?.join('\n') || '');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Service title is required.');
      return;
    }

    const deliverables = deliverablesText.split('\n').map((d) => d.trim()).filter(Boolean);
    const technologies = technologiesText.split(',').map((t) => t.trim()).filter(Boolean);
    const idealFor = idealForText.split('\n').map((i) => i.trim()).filter(Boolean);

    if (isAddingNew) {
      addService({
        title: title.trim(),
        category,
        shortDesc: shortDesc.trim(),
        fullDesc: fullDesc.trim() || shortDesc.trim(),
        iconName: category === 'Dashboards' ? 'LayoutDashboard' : category === 'Design' ? 'Palette' : 'Globe',
        deliverables,
        technologies,
        idealFor,
        isPublished: true,
      });
      setIsAddingNew(false);
    } else if (editingId) {
      updateService(editingId, {
        title: title.trim(),
        category,
        shortDesc: shortDesc.trim(),
        fullDesc: fullDesc.trim() || shortDesc.trim(),
        deliverables,
        technologies,
        idealFor,
      });
      setEditingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            Agency Offerings
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Services Manager ({services.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Edit service titles, deliverables, and tech stacks displayed on the Services page.
          </p>
        </div>

        {!isAddingNew && !editingId && (
          <button
            onClick={startAdd}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add New Service</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {(isAddingNew || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-8 rounded-3xl border-2 border-blue-500/30 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>{isAddingNew ? 'Add New Service' : 'Edit Service'}</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsAddingNew(false);
                setEditingId(null);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Service Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Custom Web Application Development"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Websites">Websites</option>
                <option value="Dashboards">Dashboards</option>
                <option value="Design">Design</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Short Summary
            </label>
            <textarea
              rows={2}
              placeholder="Brief summary for card views..."
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Full Detailed Description
            </label>
            <textarea
              rows={3}
              placeholder="Full service overview..."
              value={fullDesc}
              onChange={(e) => setFullDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Deliverables (One per line)
              </label>
              <textarea
                rows={4}
                placeholder="Full source code&#10;Deployment setup&#10;SEO optimization"
                value={deliverablesText}
                onChange={(e) => setDeliverablesText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Technologies (Comma separated)
              </label>
              <textarea
                rows={4}
                placeholder="React, TypeScript, Tailwind CSS, Node.js"
                value={technologiesText}
                onChange={(e) => setTechnologiesText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Ideal For (One per line)
              </label>
              <textarea
                rows={4}
                placeholder="Growing Startups&#10;E-commerce Brands&#10;B2B SaaS"
                value={idealForText}
                onChange={(e) => setIdealForText(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setIsAddingNew(false);
                setEditingId(null);
              }}
              className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Service</span>
            </button>
          </div>
        </form>
      )}

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold">
                  {service.category}
                </span>
                <button
                  onClick={() =>
                    updateService(service.id, { isPublished: !(service.isPublished ?? true) })
                  }
                  className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    service.isPublished !== false
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {service.isPublished !== false ? (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Published</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hidden</span>
                    </>
                  )}
                </button>
              </div>

              <h3 className="text-lg font-bold font-heading text-slate-900">{service.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{service.shortDesc}</p>

              {service.deliverables && service.deliverables.length > 0 && (
                <div className="space-y-1 pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Deliverables
                  </span>
                  <ul className="text-xs text-slate-700 list-disc list-inside space-y-0.5">
                    {service.deliverables.slice(0, 3).map((d, i) => (
                      <li key={i} className="truncate">{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => startEdit(service)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Service</span>
              </button>

              {deleteConfirmId === service.id ? (
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded-xl">
                  <span className="text-[10px] font-bold text-red-700">Delete?</span>
                  <button
                    onClick={() => {
                      deleteService(service.id);
                      setDeleteConfirmId(null);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold"
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(null)}
                    className="px-2 py-0.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteConfirmId(service.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete Service"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
