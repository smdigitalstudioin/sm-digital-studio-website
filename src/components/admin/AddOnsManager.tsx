import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSite } from '../../context/SiteContext';
import { OrderAddOnItem, ServiceCategory } from '../../types';
import { DEFAULT_ADDONS } from '../../constants/data';
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Eye,
  EyeOff,
  Sparkles,
  Layers,
  IndianRupee,
  DollarSign,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Tag,
  Filter,
} from 'lucide-react';

export const AddOnsManager: React.FC = () => {
  const { addOns, updateAddOns, addAddOnItem, updateAddOnItem, deleteAddOnItem, resetAddOns, isSaving } =
    useSite();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ServiceCategory | 'All' | 'Video'>('Websites');
  const [price, setPrice] = useState<number>(12);
  const [priceINR, setPriceINR] = useState<number>(999);
  const [description, setDescription] = useState('');
  const [bestFor, setBestFor] = useState('');
  const [includesText, setIncludesText] = useState('');
  const [isActive, setIsActive] = useState(true);

  const displayList = addOns && addOns.length > 0 ? addOns : DEFAULT_ADDONS;

  const filteredList = displayList.filter((item) => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Video' || filterCategory === 'Video Editing') {
      return item.category === 'Video' || item.category === 'Video Editing';
    }
    return item.category === filterCategory;
  });

  const showNotification = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const startAdd = () => {
    setName('');
    setCategory('Websites');
    setPrice(12);
    setPriceINR(999);
    setDescription('');
    setBestFor('');
    setIncludesText('');
    setIsActive(true);
    setIsAddingNew(true);
    setEditingId(null);
  };

  const startEdit = (item: OrderAddOnItem) => {
    setEditingId(item.id);
    setIsAddingNew(false);
    setName(item.name);
    setCategory((item.category as any) || 'Websites');
    setPrice(item.price);
    setPriceINR(item.priceINR ?? Math.round(item.price * 83));
    setDescription(item.description || '');
    setBestFor(item.bestFor || '');
    setIncludesText(item.includes ? item.includes.join('\n') : '');
    setIsActive(item.isActive !== false);
  };

  const cancelForm = () => {
    setIsAddingNew(false);
    setEditingId(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const parsedIncludes = includesText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload: Partial<OrderAddOnItem> = {
      name: name.trim(),
      category: category,
      price: Number(price) || 0,
      priceINR: Number(priceINR) || 0,
      description: description.trim(),
      bestFor: bestFor.trim() ? bestFor.trim() : undefined,
      includes: parsedIncludes.length > 0 ? parsedIncludes : undefined,
      isActive,
    };

    if (isAddingNew) {
      const generatedId = `addon-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}-${Date.now()}`;
      await addAddOnItem({ ...payload, id: generatedId } as OrderAddOnItem);
      showNotification('New add-on item successfully created and published.');
    } else if (editingId) {
      await updateAddOnItem(editingId, payload);
      showNotification('Add-on item configuration successfully updated.');
    }

    cancelForm();
  };

  const handleToggleActive = async (item: OrderAddOnItem) => {
    const nextState = item.isActive === false ? true : false;
    await updateAddOnItem(item.id, { isActive: nextState });
    showNotification(`Add-on "${item.name}" is now ${nextState ? 'Active' : 'Disabled'}.`);
  };

  const handleDelete = async (id: string) => {
    await deleteAddOnItem(id);
    setDeleteConfirmId(null);
    showNotification('Add-on item permanently removed from database.');
  };

  const handleResetDefaults = async () => {
    if (window.confirm('Reset all add-ons back to the studio defaults (₹799 to ₹4,999 pricing model)?')) {
      await resetAddOns();
      showNotification('Add-ons reset to verified studio defaults.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600 font-bold">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Checkout Add-Ons & Scope Enhancements
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Manage optional high-margin add-ons available during Step 2 of the customer checkout flow (e.g. Source Code Ownership, Priority Delivery, Maintenance, Motion FX).
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetDefaults}
            disabled={isSaving}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reset to studio verified default add-ons"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Defaults</span>
          </button>

          {!isAddingNew && (
            <button
              type="button"
              onClick={startAdd}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Add-On</span>
            </button>
          )}
        </div>
      </div>

      {/* Feedback Toast */}
      {feedbackMsg && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{feedbackMsg}</span>
        </motion.div>
      )}

      {/* Add / Edit Form Modal / Card */}
      {(isAddingNew || editingId) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-blue-500/30 shadow-lg space-y-6"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
              <h3 className="text-base font-bold text-slate-900 font-heading">
                {isAddingNew ? 'Create New Checkout Add-On' : 'Edit Add-On Configuration'}
              </h3>
            </div>
            <button
              type="button"
              onClick={cancelForm}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-700">Add-On Title / Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 6-Month Website Maintenance"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Target Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                >
                  <option value="Websites">Websites & Web Apps</option>
                  <option value="Design">Design & Posters</option>
                  <option value="Video Editing">Video Editing & Motion</option>
                  <option value="Dashboards">Business Intelligence & Dashboards</option>
                  <option value="All">All Categories (Universal)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Status</label>
                <div className="flex items-center gap-4 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                    <input
                      type="radio"
                      name="addon-status"
                      checked={isActive === true}
                      onChange={() => setIsActive(true)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>Active in Checkout</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                    <input
                      type="radio"
                      name="addon-status"
                      checked={isActive === false}
                      onChange={() => setIsActive(false)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span>Disabled</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <IndianRupee className="w-3.5 h-3.5 text-slate-500" />
                  <span>Price (INR - ₹) *</span>
                </label>
                <input
                  type="number"
                  value={priceINR}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setPriceINR(val);
                    setPrice(Number((val / 83).toFixed(2)));
                  }}
                  placeholder="e.g. 999, 1499, 4999"
                  required
                  min="0"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-slate-500" />
                  <span>Price (USD - $)</span>
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  placeholder="e.g. 12, 18, 59"
                  min="0"
                  step="0.01"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-700">Deliverables Description *</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain what the client receives with this add-on..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-700">Best For (Target Audience / Use Case)</label>
                <input
                  type="text"
                  value={bestFor}
                  onChange={(e) => setBestFor(e.target.value)}
                  placeholder="e.g. Clients who want complete project files for future editing or maintenance."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-xs font-bold text-slate-700">
                  Included Items & Features (One per line)
                </label>
                <textarea
                  rows={3}
                  value={includesText}
                  onChange={(e) => setIncludesText(e.target.value)}
                  placeholder="SEO meta titles & descriptions&#10;Open Graph configuration&#10;Sitemap setup&#10;Structured data where applicable"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-medium font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                />
                <p className="text-[11px] text-slate-400">
                  Enter each deliverable on a new line to display as a bulleted checklist.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={cancelForm}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{isAddingNew ? 'Create Add-On' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {['All', 'Websites', 'Design', 'Video Editing', 'Dashboards'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
              filterCategory === cat
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat === 'All' ? `All Add-Ons (${displayList.length})` : cat}
          </button>
        ))}
      </div>

      {/* Add-Ons Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredList.map((addon) => {
          const isItemActive = addon.isActive !== false;
          return (
            <div
              key={addon.id}
              className={`bg-white p-5 rounded-2xl border transition-all relative flex flex-col justify-between gap-4 ${
                isItemActive
                  ? 'border-slate-200 shadow-sm hover:border-blue-400'
                  : 'border-slate-200 bg-slate-50/70 opacity-70'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider">
                        {addon.category || 'All Categories'}
                      </span>
                      {isItemActive ? (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          Active in Checkout
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 text-[10px] font-bold">
                          Disabled
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 font-heading mt-1.5">
                      {addon.name}
                    </h3>
                  </div>

                  <div className="text-right shrink-0 font-mono">
                    <span className="text-base font-extrabold text-blue-600">
                      ₹{addon.priceINR ?? Math.round(addon.price * 83)}
                    </span>
                    <span className="text-[11px] text-slate-400 block font-normal">
                      (${addon.price})
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {addon.description}
                </p>

                {addon.bestFor && (
                  <div className="mt-2.5 p-2 rounded-lg bg-blue-50/70 border border-blue-100 text-[11px] text-blue-900">
                    <span className="font-bold">Best for: </span>
                    <span>{addon.bestFor}</span>
                  </div>
                )}

                {addon.includes && addon.includes.length > 0 && (
                  <div className="mt-2.5 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Includes:
                    </span>
                    <ul className="grid grid-cols-1 gap-1">
                      {addon.includes.map((inc, i) => (
                        <li key={i} className="text-[11px] text-slate-600 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleToggleActive(addon)}
                  className={`text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                    isItemActive ? 'text-slate-500 hover:text-slate-700' : 'text-blue-600 hover:text-blue-700'
                  }`}
                  title={isItemActive ? 'Disable from checkout' : 'Enable in checkout'}
                >
                  {isItemActive ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Disable</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Enable</span>
                    </>
                  )}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(addon)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                    title="Edit add-on configuration"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  {deleteConfirmId === addon.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(addon.id)}
                        className="px-2 py-1 rounded-md bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(null)}
                        className="p-1 rounded-md bg-slate-200 text-slate-700 text-[11px] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(addon.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete add-on"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
