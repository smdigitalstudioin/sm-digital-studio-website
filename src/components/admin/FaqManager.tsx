import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { FaqItem } from '../../types';
import { Plus, Edit2, Trash2, Save, X, Eye, EyeOff, HelpCircle } from 'lucide-react';

export const FaqManager: React.FC = () => {
  const { faqs, addFaq, updateFaq, deleteFaq } = useSite();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState<'General' | 'Websites' | 'Dashboards' | 'Design' | 'Pricing'>('General');

  const startAdd = () => {
    setQuestion('');
    setAnswer('');
    setCategory('General');
    setIsAddingNew(true);
    setEditingId(null);
  };

  const startEdit = (f: FaqItem) => {
    setEditingId(f.id);
    setIsAddingNew(false);
    setQuestion(f.question || '');
    setAnswer(f.answer || '');
    setCategory(f.category || 'General');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      alert('Question and Answer are required.');
      return;
    }

    if (isAddingNew) {
      addFaq({
        question: question.trim(),
        answer: answer.trim(),
        category,
        isPublished: true,
      });
      setIsAddingNew(false);
    } else if (editingId) {
      updateFaq(editingId, {
        question: question.trim(),
        answer: answer.trim(),
        category,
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
            Knowledge Base
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            FAQ Manager ({faqs.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add and edit frequently asked questions and answers displayed on the FAQ page.
          </p>
        </div>

        {!isAddingNew && !editingId && (
          <button
            onClick={startAdd}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add FAQ Item</span>
          </button>
        )}
      </div>

      {/* Form */}
      {(isAddingNew || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-8 rounded-3xl border-2 border-blue-500/30 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <span>{isAddingNew ? 'Add FAQ Item' : 'Edit FAQ Item'}</span>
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
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Question *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. How long does a custom website development project take?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="General">General</option>
                <option value="Pricing & Packages">Pricing & Packages</option>
                <option value="Project & Delivery">Project & Delivery</option>
                <option value="Website Development">Website Development</option>
                <option value="Dashboards & Analytics">Dashboards & Analytics</option>
                <option value="Design & Video">Design & Video</option>
                <option value="Support">Support</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Answer *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Provide a clear, helpful answer..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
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
              <span>Save FAQ</span>
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-4">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
          >
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                  {faq.category}
                </span>
                <button
                  onClick={() =>
                    updateFaq(faq.id, { isPublished: !(faq.isPublished ?? true) })
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    faq.isPublished !== false
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {faq.isPublished !== false ? (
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

              <h3 className="text-base font-bold font-heading text-slate-900">{faq.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
              <button
                onClick={() => startEdit(faq)}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition-colors"
                title="Edit FAQ"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              {deleteConfirmId === faq.id ? (
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1 rounded-xl">
                  <span className="text-[10px] font-bold text-red-700">Delete?</span>
                  <button
                    onClick={() => {
                      deleteFaq(faq.id);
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
                  onClick={() => setDeleteConfirmId(faq.id)}
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 transition-colors"
                  title="Delete FAQ"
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
