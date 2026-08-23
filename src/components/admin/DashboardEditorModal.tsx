import React, { useState, useEffect } from 'react';
import { ProjectItem } from '../../types';
import { DASHBOARD_CATEGORIES } from '../../constants/data';
import { ImageUploader } from './ImageUploader';
import { X, Save, Trash2 } from 'lucide-react';

interface DashboardEditorModalProps {
  isOpen: boolean;
  dashboard?: ProjectItem | null;
  onClose: () => void;
  onSave: (dashboardData: Omit<ProjectItem, 'id'> & { id?: string }) => void;
  onDelete?: (id: string) => void;
}

export const DashboardEditorModal: React.FC<DashboardEditorModalProps> = ({
  isOpen,
  dashboard,
  onClose,
  onSave,
  onDelete,
}) => {
  const [title, setTitle] = useState('');
  const [subcategory, setSubcategory] = useState<string>(DASHBOARD_CATEGORIES[0]);
  const [shortDescription, setShortDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [image, setImage] = useState('');
  const [toolsUsedText, setToolsUsedText] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [client, setClient] = useState('');
  const [year, setYear] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isPublished, setIsPublished] = useState(true);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (dashboard) {
      setTitle(dashboard.title || '');
      setSubcategory(dashboard.subcategory || DASHBOARD_CATEGORIES[0]);
      setShortDescription(dashboard.shortDescription || '');
      setLongDescription(dashboard.longDescription || '');
      setImage(dashboard.image || '');
      setToolsUsedText(dashboard.toolsUsed?.join(', ') || '');
      setFeaturesText(dashboard.features?.join('\n') || '');
      setClient(dashboard.client || '');
      setYear(dashboard.year || '');
      setIsFeatured(dashboard.isFeatured ?? true);
      setIsPublished(dashboard.isPublished ?? true);
    } else {
      // Clean empty state for new dashboard
      setTitle('');
      setSubcategory(DASHBOARD_CATEGORIES[0]);
      setShortDescription('');
      setLongDescription('');
      setImage('');
      setToolsUsedText('');
      setFeaturesText('');
      setClient('');
      setYear('');
      setIsFeatured(true);
      setIsPublished(true);
    }
  }, [dashboard, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Dashboard name is required.');
      return;
    }

    const toolsUsed = toolsUsedText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const features = featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    onSave({
      id: dashboard?.id,
      title: title.trim(),
      category: 'Dashboards',
      subcategory: subcategory.trim(),
      shortDescription: shortDescription.trim(),
      longDescription: longDescription.trim() || shortDescription.trim(),
      image,
      tags: ['Dashboards', ...toolsUsed].filter(Boolean),
      toolsUsed,
      features,
      client: client.trim(),
      year: year.trim(),
      isFeatured,
      isPublished,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="px-8 py-6 bg-[#0F172A] text-white flex items-center justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
              BI & Analytics Dashboard Editor
            </span>
            <h3 className="text-2xl font-bold font-heading mt-1">
              {dashboard ? 'Edit Dashboard' : 'Add New Dashboard'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <ImageUploader
            label="Dashboard Screenshot / Image [UPLOAD]"
            imageUrl={image}
            onChange={(url) => setImage(url)}
            category="Dashboards"
            subcategory={subcategory}
            helperText="Upload dashboard portal screenshot or choose from sample templates."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Dashboard Name [TEXT] *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Enterprise Retail Sales Dashboard"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Platform / Category [SELECT]
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {DASHBOARD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Tools Used [TEXT] (Comma Separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Power BI, Excel, Power Query, DAX, SQL"
              value={toolsUsedText}
              onChange={(e) => setToolsUsedText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Description [TEXTAREA]
            </label>
            <textarea
              rows={2}
              placeholder="Short description of data insights, metrics, and automation..."
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Features [TEXTAREA] (One feature per line)
            </label>
            <textarea
              rows={3}
              placeholder="Interactive quarterly trend forecasting&#10;Dynamic multi-region slicers&#10;Automated daily data refresh"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Client (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Vanguard Retail Inc."
                value={client}
                onChange={(e) => setClient(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Year (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. 2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs font-bold text-slate-800">Featured Dashboard</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-xs font-bold text-slate-800">Published Publicly</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            {dashboard && onDelete ? (
              showDeleteConfirm ? (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 px-3 py-1.5 rounded-xl">
                  <span className="text-xs font-bold text-red-700">Confirm delete?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(dashboard.id);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                  >
                    Yes, Delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-4 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Dashboard</span>
                </button>
              )
            ) : (
              <div />
            )}

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold shadow-lg shadow-blue-500/20 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Dashboard</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
