import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { PricingPlan, ServiceCategory } from '../../types';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, Sparkles } from 'lucide-react';

export const PricingManager: React.FC = () => {
  const { pricing, addPricing, updatePricing, deletePricing } = useSite();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('Websites');
  const [tier, setTier] = useState<'Basic' | 'Standard' | 'Premium' | 'Custom'>('Standard');
  const [price, setPrice] = useState('$1,499');
  const [deliveryTime, setDeliveryTime] = useState('7-10 Business Days');
  const [revisions, setRevisions] = useState('3 Rounds');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [popular, setPopular] = useState(false);

  // Filter
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const startAdd = () => {
    setTitle('');
    setCategory('Websites');
    setTier('Standard');
    setPrice('₹999');
    setDeliveryTime('2–3 Working Days');
    setRevisions('2 Revisions');
    setDescription('');
    setFeaturesText('');
    setPopular(false);
    setIsAddingNew(true);
    setEditingId(null);
  };

  const startEdit = (p: PricingPlan) => {
    setEditingId(p.id);
    setIsAddingNew(false);
    setTitle(p.title || '');
    setCategory(p.category || 'Websites');
    setTier(p.tier || 'Standard');
    setPrice(p.price || '');
    setDeliveryTime(p.deliveryTime || '');
    setRevisions(p.revisions || '');
    setDescription(p.description || '');
    setFeaturesText(p.features?.join('\n') || '');
    setPopular(p.popular ?? false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price.trim()) {
      alert('Title and Price are required.');
      return;
    }

    const features = featuresText.split('\n').map((f) => f.trim()).filter(Boolean);

    if (isAddingNew) {
      addPricing({
        title: title.trim(),
        category,
        tier,
        price: price.trim(),
        deliveryTime: deliveryTime.trim(),
        revisions: revisions.trim(),
        description: description.trim(),
        features,
        popular,
        isPublished: true,
      });
      setIsAddingNew(false);
    } else if (editingId) {
      updatePricing(editingId, {
        title: title.trim(),
        category,
        tier,
        price: price.trim(),
        deliveryTime: deliveryTime.trim(),
        revisions: revisions.trim(),
        description: description.trim(),
        features,
        popular,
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
            Investment & Tiers
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Pricing Plans Manager ({pricing.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Edit milestone packages, turnaround times, prices, and features for clients.
          </p>
        </div>

        {!isAddingNew && !editingId && (
          <button
            onClick={startAdd}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Pricing Plan</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {(isAddingNew || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-8 rounded-3xl border-2 border-blue-500/30 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>{isAddingNew ? 'Add Pricing Package' : 'Edit Pricing Package'}</span>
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Plan Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Standard Web App"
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
                <option value="Video Editing">Video Editing</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Tier
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Basic">Basic</option>
                <option value="Standard">Standard</option>
                <option value="Premium">Premium</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Price *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. $1,499 or Custom"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Delivery Time
              </label>
              <input
                type="text"
                placeholder="e.g. 7-10 Business Days"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Revisions
              </label>
              <input
                type="text"
                placeholder="e.g. 3 Rounds or Unlimited"
                value={revisions}
                onChange={(e) => setRevisions(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Description
            </label>
            <textarea
              rows={2}
              placeholder="Short plan summary..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Included Features (One feature per line)
            </label>
            <textarea
              rows={5}
              placeholder="Custom Responsive UI Design&#10;Up to 5 Pages&#10;Lead Quote Form Integration&#10;SEO Meta Tags Setup"
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={popular}
                onChange={(e) => setPopular(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs font-bold text-slate-800">Highlight as Popular / Recommended</span>
            </label>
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
              <span>Save Plan</span>
            </button>
          </div>
        </form>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pricing.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white p-6 rounded-3xl border shadow-sm flex flex-col justify-between gap-4 relative ${
              plan.popular ? 'border-2 border-blue-500 shadow-blue-500/10' : 'border-slate-200'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                Popular Choice
              </span>
            )}

            <div className="space-y-3">
              <div className="flex items-center justify-between pt-1">
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                  {plan.category} • {plan.tier}
                </span>

                <button
                  onClick={() =>
                    updatePricing(plan.id, { isPublished: !(plan.isPublished ?? true) })
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    plan.isPublished !== false
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {plan.isPublished !== false ? (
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

              <div>
                <h3 className="text-xl font-bold font-heading text-slate-900">{plan.title}</h3>
                <div className="text-2xl font-extrabold text-blue-600 mt-1">{plan.price}</div>
              </div>

              <p className="text-xs text-slate-500">{plan.description}</p>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                {plan.features?.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-700 text-[11px]">
                    <span className="text-blue-500 font-bold">•</span>
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => startEdit(plan)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Plan</span>
              </button>

              {deleteConfirmId === plan.id ? (
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded-xl">
                  <span className="text-[10px] font-bold text-red-700">Delete?</span>
                  <button
                    onClick={() => {
                      deletePricing(plan.id);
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
                  onClick={() => setDeleteConfirmId(plan.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete Pricing Plan"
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
