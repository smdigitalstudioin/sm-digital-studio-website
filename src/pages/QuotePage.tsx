import React, { useState, FormEvent } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Send,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  Clock,
  ArrowRight,
  User,
  Mail,
  Phone,
  FileText,
  HelpCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { submitInquiry } from '../utils/api';
import { Link } from 'react-router-dom';

const SERVICE_OPTIONS = [
  { id: 'Website', label: 'Website Development', desc: 'Landing pages, business portals, web apps' },
  { id: 'Poster Design', label: 'Poster & Graphic Design', desc: 'Brand posters, event creatives, social media kits' },
  { id: 'Dashboard', label: 'Dashboard & Analytics', desc: 'Excel VBA, Power BI, Tableau reports' },
  { id: 'Video Editing', label: 'Video Editing & Motion', desc: 'Reels/Shorts, brand promos, YouTube videos' },
  { id: 'Multiple Services', label: 'Multiple Services Bundle', desc: 'Custom combination for full brand launch' },
];

const BUDGET_OPTIONS = [
  { id: 'Under ₹5K', label: 'Under ₹5,000', desc: 'Quick starter projects & small creatives' },
  { id: '₹5K–₹15K', label: '₹5,000 – ₹15,000', desc: 'Standard business websites & dashboards' },
  { id: '₹15K–₹30K', label: '₹15,000 – ₹30,000', desc: 'Comprehensive multi-page & analytics suites' },
  { id: '₹30K+', label: '₹30,000+', desc: 'Large custom enterprise solutions & bundles' },
];

export const QuotePage: React.FC = () => {
  const [selectedService, setSelectedService] = useState('Website');
  const [selectedBudget, setSelectedBudget] = useState('₹5K–₹15K');
  const [projectDescription, setProjectDescription] = useState('');
  const [fullName, setFullName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !whatsappNumber.trim()) {
      setError('Please provide your Name and WhatsApp Number.');
      return;
    }

    setLoading(true);
    setError(null);

    const messagePayload = `
FREE QUOTE REQUEST
=====================
Client Name: ${fullName}
WhatsApp: ${whatsappNumber}
Email: ${email || 'Not provided'}
Service Needed: ${selectedService}
Budget Range: ${selectedBudget}
Project Description: ${projectDescription || 'No description provided'}
    `.trim();

    try {
      await submitInquiry({
        type: 'quote',
        name: fullName,
        email: email || `${whatsappNumber}@whatsapp.client`,
        phone: whatsappNumber,
        category: selectedService,
        services: [selectedService],
        budget: selectedBudget,
        timeline: 'Standard (Within 24h quote)',
        message: messagePayload,
      });

      setSubmitted(true);
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    } catch (err: any) {
      console.error('Quote submission error:', err);
      // Fallback: still treat as submitted and provide WhatsApp direct link
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppDirectUrl = () => {
    const text = `Hi SM DIGITAL STUDIO, I requested a free quote for *${selectedService}* (Budget: *${selectedBudget}*). My name is *${fullName}*. Project Details: ${projectDescription || 'Discuss requirements.'}`;
    return `https://wa.me/916385205126?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // FREE PROJECT ESTIMATION
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
            Get a Free Quote
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Tell us what you are looking to build. We formulate clear milestone scopes and transparent INR pricing with zero obligation.
          </p>
        </div>

        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8"
          >
            {/* Step 1: What do you need? */}
            <div className="space-y-3">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                1. What do you need?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_OPTIONS.map((srv) => {
                  const isSelected = selectedService === srv.id;
                  return (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => setSelectedService(srv.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                          {srv.label}
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{srv.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Your Budget */}
            <div className="space-y-3">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                2. Your Budget (INR ₹)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BUDGET_OPTIONS.map((b) => {
                  const isSelected = selectedBudget === b.id;
                  return (
                    <button
                      type="button"
                      key={b.id}
                      onClick={() => setSelectedBudget(b.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                          {b.label}
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">{b.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Tell us about your project */}
            <div className="space-y-2">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                3. Tell us about your project
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe your vision, desired pages, metrics, or reference designs..."
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
              />
            </div>

            {/* Step 4: Contact details */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold font-mono text-slate-900 uppercase tracking-wider block">
                4. Your Contact Details
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-600 font-semibold">Your Full Name *</span>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Arun Kumar"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-slate-600 font-semibold">WhatsApp Number *</span>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white font-mono"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <span className="text-[11px] text-slate-600 font-semibold">Email Address (Optional)</span>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="e.g. arun@company.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-xs font-bold text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Formulating Quote...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Get My Free Quote</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 mt-3 text-[11px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-blue-600" /> Response within 24h
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> 100% Confidential
                </span>
              </div>
            </div>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                Quote Request Received!
              </h2>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you, <strong>{fullName}</strong>. We have logged your request for <strong>{selectedService}</strong> ({selectedBudget}). We will review your brief and send a detailed quotation to your WhatsApp within 24 hours.
              </p>
            </div>

            {/* WhatsApp Quick Chat */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 max-w-md mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-900 block">Want an immediate reply?</span>
              <a
                href={getWhatsAppDirectUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>

            <div className="pt-2 flex justify-center gap-4 text-xs">
              <Link to="/portfolio" className="text-blue-600 font-bold hover:underline">
                View Portfolio Case Studies
              </Link>
              <span>•</span>
              <Link to="/" className="text-slate-600 hover:text-slate-900 font-semibold">
                Back to Home
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
