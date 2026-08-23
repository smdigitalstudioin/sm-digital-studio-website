import React, { useState, useEffect } from 'react';
import { getAuthToken } from '../../utils/api';
import { Mail, MessageSquare, Phone, Building2, Calendar, User, Clock, CheckCircle2, Archive, RefreshCw, Sparkles, Filter, ExternalLink } from 'lucide-react';

interface InquiryItem {
  id: string;
  type: 'quote' | 'contact' | 'estimator';
  name: string;
  email: string;
  phone?: string;
  companyName?: string;
  category?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  message?: string;
  submittedAt: string;
  status: 'new' | 'reviewed' | 'archived';
}

export const InquiriesManager: React.FC = () => {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'estimator' | 'quote' | 'contact'>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const token = getAuthToken();
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setInquiries(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.error('Error fetching inquiries:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (id: string, status: 'new' | 'reviewed' | 'archived') => {
    try {
      const token = getAuthToken();
      await fetch(`/api/admin/inquiries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
      if (selectedInquiry?.id === id) {
        setSelectedInquiry((prev) => (prev ? { ...prev, status } : null));
      }
    } catch (e) {
      console.error('Error updating status:', e);
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    if (selectedFilter === 'all') return true;
    return inq.type === selectedFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
            Lead Capture & Client Communication
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Inquiries & Estimator Leads
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review inbound project cost estimates, quote requests, and contact inquiries submitted by potential clients.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchInquiries}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'all', label: `All Leads (${inquiries.length})` },
            { id: 'estimator', label: `Estimator Leads (${inquiries.filter((i) => i.type === 'estimator').length})` },
            { id: 'quote', label: `Quote Requests (${inquiries.filter((i) => i.type === 'quote').length})` },
            { id: 'contact', label: `Contact Forms (${inquiries.filter((i) => i.type === 'contact').length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === tab.id
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Leads List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-3">
          {isLoading ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-slate-200">
              <RefreshCw className="w-6 h-6 text-blue-600 animate-spin mx-auto mb-2" />
              <p className="text-xs text-slate-500">Loading client leads...</p>
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-3xl border border-slate-200">
              <Sparkles className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs text-slate-500">No inquiries found in this category.</p>
            </div>
          ) : (
            filteredInquiries.map((inq) => {
              const isSelected = selectedInquiry?.id === inq.id;
              return (
                <div
                  key={inq.id}
                  onClick={() => setSelectedInquiry(inq)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'bg-blue-50 border-blue-500 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                          inq.type === 'estimator'
                            ? 'bg-amber-100 text-amber-800'
                            : inq.type === 'quote'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {inq.type === 'estimator' ? '⚡ Estimator' : inq.type}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{inq.name}</span>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400">
                      {new Date(inq.submittedAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 flex flex-wrap items-center gap-3">
                    {inq.companyName && (
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inq.companyName}</span>
                      </span>
                    )}
                    {inq.phone && (
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{inq.phone}</span>
                      </span>
                    )}
                    {inq.budget && (
                      <span className="text-amber-600 font-bold font-mono">
                        Budget: {inq.budget}
                      </span>
                    )}
                  </div>

                  {inq.category && (
                    <div className="text-[11px] text-slate-500 font-medium">
                      Scope: <strong className="text-slate-800">{inq.category}</strong>
                      {inq.timeline && ` • ${inq.timeline}`}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Lead Details Drawer */}
        <div className="lg:col-span-6">
          {selectedInquiry ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5 sticky top-24">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-blue-600 uppercase font-bold">
                    Lead Details
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{selectedInquiry.name}</h3>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleUpdateStatus(selectedInquiry.id, 'reviewed')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      selectedInquiry.status === 'reviewed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Reviewed
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedInquiry.id, 'archived')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      selectedInquiry.status === 'archived'
                        ? 'bg-slate-300 text-slate-800'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    Archive
                  </button>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Email:</span>
                    <a href={`mailto:${selectedInquiry.email}`} className="font-semibold text-blue-600 hover:underline">
                      {selectedInquiry.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">WhatsApp/Phone:</span>
                    {selectedInquiry.phone ? (
                      <a
                        href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-emerald-600 hover:underline flex items-center gap-1"
                      >
                        <span>{selectedInquiry.phone}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-slate-500">N/A</span>
                    )}
                  </div>
                  {selectedInquiry.companyName && (
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Company:</span>
                      <span className="font-semibold text-slate-800">{selectedInquiry.companyName}</span>
                    </div>
                  )}
                  {selectedInquiry.budget && (
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Estimated Budget:</span>
                      <span className="font-bold text-amber-700 font-mono">{selectedInquiry.budget}</span>
                    </div>
                  )}
                </div>

                {selectedInquiry.message && (
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Full Lead Notes:</span>
                    <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                      {selectedInquiry.message}
                    </pre>
                  </div>
                )}

                {selectedInquiry.phone && (
                  <div className="pt-2">
                    <a
                      href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Hi ${selectedInquiry.name}! Thank you for your estimate inquiry with SM Digital Studio regarding ${selectedInquiry.category || 'your project'}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Contact Lead on WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center text-slate-400">
              <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs">Select an inquiry from the list to view its full details and WhatsApp direct actions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
