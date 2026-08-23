import React, { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { TestimonialItem } from '../../types';
import { ImageUploader } from './ImageUploader';
import { Plus, Edit2, Trash2, Save, X, Star, Eye, EyeOff, Quote } from 'lucide-react';

export const TestimonialsManager: React.FC = () => {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useSite();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [avatar, setAvatar] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [projectType, setProjectType] = useState('Web Application');

  const startAdd = () => {
    setName('');
    setRole('');
    setCompany('');
    setAvatar('');
    setContent('');
    setRating(5);
    setProjectType('Web Application');
    setIsAddingNew(true);
    setEditingId(null);
  };

  const startEdit = (t: TestimonialItem) => {
    setEditingId(t.id);
    setIsAddingNew(false);
    setName(t.name || '');
    setRole(t.role || '');
    setCompany(t.company || '');
    setAvatar(t.avatar || '');
    setContent(t.content || '');
    setRating(t.rating || 5);
    setProjectType(t.projectType || 'Web Application');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) {
      alert('Client name and review content are required.');
      return;
    }

    if (isAddingNew) {
      addTestimonial({
        name: name.trim(),
        role: role.trim(),
        company: company.trim(),
        avatar: avatar.trim(),
        content: content.trim(),
        rating,
        projectType: projectType.trim(),
        isPublished: true,
      });
      setIsAddingNew(false);
    } else if (editingId) {
      updateTestimonial(editingId, {
        name: name.trim(),
        role: role.trim(),
        company: company.trim(),
        avatar: avatar.trim(),
        content: content.trim(),
        rating,
        projectType: projectType.trim(),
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
            Client Social Proof
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Testimonials Manager ({testimonials.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add client feedback, star ratings, and review avatars.
          </p>
        </div>

        {!isAddingNew && !editingId && (
          <button
            onClick={startAdd}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Testimonial</span>
          </button>
        )}
      </div>

      {/* Form */}
      {(isAddingNew || editingId) && (
        <form onSubmit={handleSave} className="bg-white p-8 rounded-3xl border-2 border-blue-500/30 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <Quote className="w-5 h-5 text-blue-600" />
              <span>{isAddingNew ? 'Add Client Testimonial' : 'Edit Testimonial'}</span>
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

          <ImageUploader
            label="Client Avatar / Photo [UPLOAD]"
            imageUrl={avatar}
            onChange={(url) => setAvatar(url)}
            helperText="Upload client headshot image. Leave blank if not provided."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Client Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sarah Jenkins"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Client Role
              </label>
              <input
                type="text"
                placeholder="e.g. Founder & CEO"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Company Name
              </label>
              <input
                type="text"
                placeholder="e.g. Vanguard Logistics"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Project Type
              </label>
              <input
                type="text"
                placeholder="e.g. Power BI & Sales Automation"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Rating (1-5 Stars)
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={5}>5 Stars (★★★★★)</option>
                <option value={4}>4 Stars (★★★★☆)</option>
                <option value={3}>3 Stars (★★★☆☆)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Testimonial Content *
            </label>
            <textarea
              rows={4}
              required
              placeholder="What did the client say about working with SM DIGITAL STUDIO?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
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
              <span>Save Testimonial</span>
            </button>
          </div>
        </form>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <button
                  onClick={() =>
                    updateTestimonial(t.id, { isPublished: !(t.isPublished ?? true) })
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                    t.isPublished !== false
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {t.isPublished !== false ? (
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

              <p className="text-xs text-slate-700 italic leading-relaxed">&ldquo;{t.content}&rdquo;</p>

              <div className="flex items-center gap-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
                  {t.avatar ? (
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-bold text-slate-600 text-xs">
                      {t.name[0]}
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">{t.name}</div>
                  <div className="text-[11px] text-slate-500">{t.role} • {t.company}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => startEdit(t)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Testimonial</span>
              </button>

              {deleteConfirmId === t.id ? (
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded-xl">
                  <span className="text-[10px] font-bold text-red-700">Delete?</span>
                  <button
                    onClick={() => {
                      deleteTestimonial(t.id);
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
                  onClick={() => setDeleteConfirmId(t.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete Testimonial"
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
