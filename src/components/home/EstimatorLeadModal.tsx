import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, MessageSquare, ArrowRight, RefreshCw, Send, Sparkles, Building2, User, Phone, Mail, FileText, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface EstimatorSummaryData {
  category: string;
  tierName: string;
  basePrice: number;
  selectedAddOns: { id: string; name: string; price: number }[];
  totalCost: number;
  timelineRange: string;
  includedFeatures: string[];
}

interface EstimatorLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  estimatorData: EstimatorSummaryData;
}

export const EstimatorLeadModal: React.FC<EstimatorLeadModalProps> = ({
  isOpen,
  onClose,
  estimatorData,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    notes: '',
    preferredDeadline: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMessage('Please fill in your Full Name, Email, and WhatsApp number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const fullMessage = [
      `ESTIMATOR INQUIRY DETAILS:`,
      `Service Category: ${estimatorData.category}`,
      `Base Tier: ${estimatorData.tierName} (₹${estimatorData.basePrice.toLocaleString()})`,
      `Estimated Project Cost: ₹${estimatorData.totalCost.toLocaleString()}`,
      `Estimated Timeline: ${estimatorData.timelineRange}`,
      `Selected Add-ons: ${estimatorData.selectedAddOns.map((a) => `${a.name} (+₹${a.price.toLocaleString()})`).join(', ') || 'None'}`,
      formData.preferredDeadline ? `Preferred Launch: ${formData.preferredDeadline}` : '',
      formData.notes ? `Project Notes: ${formData.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'estimator',
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          companyName: formData.companyName.trim() || undefined,
          category: estimatorData.category,
          services: [
            estimatorData.tierName,
            ...estimatorData.selectedAddOns.map((a) => a.name),
          ],
          budget: `₹${estimatorData.totalCost.toLocaleString()}`,
          timeline: estimatorData.timelineRange,
          message: fullMessage,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsSubmitted(true);
      } else {
        setErrorMessage(data.error || 'Failed to submit estimate. Please try again or chat via WhatsApp.');
      }
    } catch (err: any) {
      setErrorMessage('Network connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getWhatsAppShareUrl = () => {
    const rawPhone = '918438137357'; // SM Digital Studio primary contact
    const addOnList = estimatorData.selectedAddOns.length > 0 
      ? estimatorData.selectedAddOns.map((a) => `• ${a.name} (+₹${a.price.toLocaleString()})`).join('\n')
      : '• None (Standard Package)';

    const text = encodeURIComponent(
      `👋 *Hello SM Digital Studio Team!*\n\n` +
      `I just generated an estimate on your website and would like to discuss my project:\n\n` +
      `👤 *Client:* ${formData.fullName || 'Client'}\n` +
      (formData.companyName ? `🏢 *Company:* ${formData.companyName}\n` : '') +
      `📱 *Phone/WhatsApp:* ${formData.phone || 'N/A'}\n` +
      `✉️ *Email:* ${formData.email || 'N/A'}\n\n` +
      `📌 *Category:* ${estimatorData.category}\n` +
      `📦 *Package:* ${estimatorData.tierName}\n` +
      `💰 *Estimated Cost:* ₹${estimatorData.totalCost.toLocaleString()}\n` +
      `⏳ *Estimated Timeline:* ${estimatorData.timelineRange}\n\n` +
      `✨ *Selected Add-ons:*\n${addOnList}\n\n` +
      (formData.notes ? `📝 *Project Brief:* ${formData.notes}\n\n` : '') +
      `Looking forward to connecting with you!`
    );

    return `https://wa.me/${rawPhone}?text=${text}`;
  };

  const handleProceedToCheckout = () => {
    navigate(
      `/checkout?category=${encodeURIComponent(estimatorData.category)}&tier=${encodeURIComponent(estimatorData.tierName)}&basePrice=${estimatorData.basePrice}&addons=${encodeURIComponent(estimatorData.selectedAddOns.map((a) => a.name).join(','))}`
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0B1224] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div className="space-y-6">
              {/* Header */}
              <div>
                <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-[10px] font-bold font-mono uppercase tracking-wider border border-sky-500/30">
                  // INSTANT ESTIMATE LEAD CAPTURE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white mt-2">
                  Get Your Project Estimate
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Submit your details below. We will review your scope and contact you on WhatsApp within 24 hours with a confirmed quote and roadmap.
                </p>
              </div>

              {/* Estimate Summary Box */}
              <div className="p-4 rounded-2xl bg-[#050B18] border border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Selected Scope:</span>
                    <h4 className="text-sm font-bold text-white">
                      {estimatorData.category} • {estimatorData.tierName}
                    </h4>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block">Estimated Cost:</span>
                    <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-400 font-mono">
                      ₹{estimatorData.totalCost.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400 block font-mono">
                      Timeline: {estimatorData.timelineRange}
                    </span>
                  </div>
                </div>

                {estimatorData.selectedAddOns.length > 0 && (
                  <div className="text-[11px] text-slate-300">
                    <span className="text-slate-500 font-mono">Included Add-ons: </span>
                    {estimatorData.selectedAddOns.map((a) => a.name).join(', ')}
                  </div>
                )}
              </div>

              {/* Lead Capture Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-sky-400" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>Business / Company Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Tech Solutions"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp / Phone Number *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-sky-400" />
                      <span>Email Address *</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>Preferred Delivery Timeline</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Within 2 weeks / End of month"
                      value={formData.preferredDeadline}
                      onChange={(e) => setFormData({ ...formData, preferredDeadline: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-sky-400" />
                      <span>Project Brief / Reference Links</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Need dark theme, similar to stripe.com"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
                    {errorMessage}
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-amber-500 hover:from-sky-400 hover:to-amber-400 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Submitting Estimate...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit My Estimate Lead</span>
                      </>
                    )}
                  </button>

                  <a
                    href={getWhatsAppShareUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Direct</span>
                  </a>
                </div>
              </form>
            </div>
          ) : (
            /* Success State */
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
                  Estimate Submitted Successfully!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Your project estimate has been received. Our team will review your specifications and reach out to you on WhatsApp at <strong className="text-white">{formData.phone}</strong> within 24 hours.
                </p>
              </div>

              {/* Estimate Recap */}
              <div className="p-4 rounded-2xl bg-[#050B18] border border-slate-800 max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Project:</span>
                  <span className="text-white font-bold">{estimatorData.category} ({estimatorData.tierName})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Cost:</span>
                  <span className="text-amber-400 font-bold font-mono">₹{estimatorData.totalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Estimated Timeline:</span>
                  <span className="text-sky-400 font-bold font-mono">{estimatorData.timelineRange}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={getWhatsAppShareUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat With Us On WhatsApp Now</span>
                </a>

                <button
                  onClick={handleProceedToCheckout}
                  className="py-3.5 px-6 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Ready to Order? (50% Advance)</span>
                  <ArrowRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
