import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';
import {
  Save,
  CheckCircle2,
  RotateCcw,
  Sliders,
  CreditCard,
  User,
  FileText,
  Package,
  Layers,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const CheckoutSettingsManager: React.FC = () => {
  const { siteSettings, updateSiteSettings } = useSite();

  // Hero & Header
  const [checkoutBadge, setCheckoutBadge] = useState(siteSettings.checkoutBadge || '');
  const [checkoutTitle, setCheckoutTitle] = useState(siteSettings.checkoutTitle || '');
  const [checkoutSubtitle, setCheckoutSubtitle] = useState(siteSettings.checkoutSubtitle || '');

  // Step 1: Package
  const [checkoutStep1Number, setCheckoutStep1Number] = useState(siteSettings.checkoutStep1Number || '1');
  const [checkoutStep1Label, setCheckoutStep1Label] = useState(siteSettings.checkoutStep1Label || 'Package');
  const [checkoutStep1Title, setCheckoutStep1Title] = useState(
    siteSettings.checkoutStep1Title || 'Choose Service Category & Package'
  );
  const [checkoutStep1Subtitle, setCheckoutStep1Subtitle] = useState(
    siteSettings.checkoutStep1Subtitle || 'Select your target digital deliverable and scale level.'
  );

  // Step 2: Add-Ons
  const [checkoutStep2Number, setCheckoutStep2Number] = useState(siteSettings.checkoutStep2Number || '2');
  const [checkoutStep2Label, setCheckoutStep2Label] = useState(siteSettings.checkoutStep2Label || 'Add-Ons');
  const [checkoutStep2Title, setCheckoutStep2Title] = useState(
    siteSettings.checkoutStep2Title || 'Select High-Performance Add-ons & Scope'
  );
  const [checkoutStep2Subtitle, setCheckoutStep2Subtitle] = useState(
    siteSettings.checkoutStep2Subtitle ||
      'Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables.'
  );

  // Step 3: Customer
  const [checkoutStep3Number, setCheckoutStep3Number] = useState(siteSettings.checkoutStep3Number || '3');
  const [checkoutStep3Label, setCheckoutStep3Label] = useState(siteSettings.checkoutStep3Label || 'Customer');
  const [checkoutStep3Title, setCheckoutStep3Title] = useState(
    siteSettings.checkoutStep3Title || 'Client & Business Information'
  );
  const [checkoutStep3Subtitle, setCheckoutStep3Subtitle] = useState(
    siteSettings.checkoutStep3Subtitle || 'Please provide your official contact details and business registration info.'
  );

  // Step 4: Details
  const [checkoutStep4Number, setCheckoutStep4Number] = useState(siteSettings.checkoutStep4Number || '4');
  const [checkoutStep4Label, setCheckoutStep4Label] = useState(siteSettings.checkoutStep4Label || 'Details');
  const [checkoutStep4Title, setCheckoutStep4Title] = useState(
    siteSettings.checkoutStep4Title || 'Project Details & Creative Brief'
  );
  const [checkoutStep4Subtitle, setCheckoutStep4Subtitle] = useState(
    siteSettings.checkoutStep4Subtitle ||
      'Specify your deliverables, goals, reference links, and upload project assets.'
  );

  // Step 5: Payment
  const [checkoutStep5Number, setCheckoutStep5Number] = useState(siteSettings.checkoutStep5Number || '5');
  const [checkoutStep5Label, setCheckoutStep5Label] = useState(siteSettings.checkoutStep5Label || 'Payment');
  const [checkoutStep5Title, setCheckoutStep5Title] = useState(
    siteSettings.checkoutStep5Title || 'Payment Structure & Gateway Checkout'
  );
  const [checkoutStep5Subtitle, setCheckoutStep5Subtitle] = useState(
    siteSettings.checkoutStep5Subtitle ||
      'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.'
  );

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setCheckoutBadge(siteSettings.checkoutBadge || '// SM DIGITAL STUDIO • DIRECT CHECKOUT');
    setCheckoutTitle(siteSettings.checkoutTitle || 'Order Your Studio Solution');
    setCheckoutSubtitle(
      siteSettings.checkoutSubtitle ||
        'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.'
    );

    setCheckoutStep1Number(siteSettings.checkoutStep1Number || '1');
    setCheckoutStep1Label(siteSettings.checkoutStep1Label || 'Package');
    setCheckoutStep1Title(siteSettings.checkoutStep1Title || 'Choose Service Category & Package');
    setCheckoutStep1Subtitle(
      siteSettings.checkoutStep1Subtitle || 'Select your target digital deliverable and scale level.'
    );

    setCheckoutStep2Number(siteSettings.checkoutStep2Number || '2');
    setCheckoutStep2Label(siteSettings.checkoutStep2Label || 'Add-Ons');
    setCheckoutStep2Title(
      siteSettings.checkoutStep2Title || 'Select High-Performance Add-ons & Scope'
    );
    setCheckoutStep2Subtitle(
      siteSettings.checkoutStep2Subtitle ||
        'Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables.'
    );

    setCheckoutStep3Number(siteSettings.checkoutStep3Number || '3');
    setCheckoutStep3Label(siteSettings.checkoutStep3Label || 'Customer');
    setCheckoutStep3Title(siteSettings.checkoutStep3Title || 'Client & Business Information');
    setCheckoutStep3Subtitle(
      siteSettings.checkoutStep3Subtitle ||
        'Please provide your official contact details and business registration info.'
    );

    setCheckoutStep4Number(siteSettings.checkoutStep4Number || '4');
    setCheckoutStep4Label(siteSettings.checkoutStep4Label || 'Details');
    setCheckoutStep4Title(siteSettings.checkoutStep4Title || 'Project Details & Creative Brief');
    setCheckoutStep4Subtitle(
      siteSettings.checkoutStep4Subtitle ||
        'Specify your deliverables, goals, reference links, and upload project assets.'
    );

    setCheckoutStep5Number(siteSettings.checkoutStep5Number || '5');
    setCheckoutStep5Label(siteSettings.checkoutStep5Label || 'Payment');
    setCheckoutStep5Title(
      siteSettings.checkoutStep5Title || 'Payment Structure & Gateway Checkout'
    );
    setCheckoutStep5Subtitle(
      siteSettings.checkoutStep5Subtitle ||
        'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.'
    );
  }, [siteSettings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      checkoutBadge: checkoutBadge.trim(),
      checkoutTitle: checkoutTitle.trim(),
      checkoutSubtitle: checkoutSubtitle.trim(),

      checkoutStep1Number: checkoutStep1Number.trim(),
      checkoutStep1Label: checkoutStep1Label.trim(),
      checkoutStep1Title: checkoutStep1Title.trim(),
      checkoutStep1Subtitle: checkoutStep1Subtitle.trim(),

      checkoutStep2Number: checkoutStep2Number.trim(),
      checkoutStep2Label: checkoutStep2Label.trim(),
      checkoutStep2Title: checkoutStep2Title.trim(),
      checkoutStep2Subtitle: checkoutStep2Subtitle.trim(),

      checkoutStep3Number: checkoutStep3Number.trim(),
      checkoutStep3Label: checkoutStep3Label.trim(),
      checkoutStep3Title: checkoutStep3Title.trim(),
      checkoutStep3Subtitle: checkoutStep3Subtitle.trim(),

      checkoutStep4Number: checkoutStep4Number.trim(),
      checkoutStep4Label: checkoutStep4Label.trim(),
      checkoutStep4Title: checkoutStep4Title.trim(),
      checkoutStep4Subtitle: checkoutStep4Subtitle.trim(),

      checkoutStep5Number: checkoutStep5Number.trim(),
      checkoutStep5Label: checkoutStep5Label.trim(),
      checkoutStep5Title: checkoutStep5Title.trim(),
      checkoutStep5Subtitle: checkoutStep5Subtitle.trim(),
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleResetCheckoutDefaults = () => {
    setCheckoutBadge('// SM DIGITAL STUDIO • DIRECT CHECKOUT');
    setCheckoutTitle('Order Your Studio Solution');
    setCheckoutSubtitle(
      'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.'
    );

    setCheckoutStep1Number('1');
    setCheckoutStep1Label('Package');
    setCheckoutStep1Title('Choose Service Category & Package');
    setCheckoutStep1Subtitle('Select your target digital deliverable and scale level.');

    setCheckoutStep2Number('2');
    setCheckoutStep2Label('Add-Ons');
    setCheckoutStep2Title('Select High-Performance Add-ons & Scope');
    setCheckoutStep2Subtitle(
      'Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables.'
    );

    setCheckoutStep3Number('3');
    setCheckoutStep3Label('Customer');
    setCheckoutStep3Title('Client & Business Information');
    setCheckoutStep3Subtitle(
      'Please provide your official contact details and business registration info.'
    );

    setCheckoutStep4Number('4');
    setCheckoutStep4Label('Details');
    setCheckoutStep4Title('Project Details & Creative Brief');
    setCheckoutStep4Subtitle(
      'Specify your deliverables, goals, reference links, and upload project assets.'
    );

    setCheckoutStep5Number('5');
    setCheckoutStep5Label('Payment');
    setCheckoutStep5Title('Payment Structure & Gateway Checkout');
    setCheckoutStep5Subtitle(
      'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.'
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block">
            Checkout Engine Configuration
          </span>
          <h2 className="text-2xl font-extrabold font-heading text-slate-900">
            Checkout Steps & Flow Manager
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Customize labels, step headings, badges, and subtitles across all 5 stages of the checkout process.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/checkout"
            target="_blank"
            className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <span>Live Checkout</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all shadow-md shadow-sky-500/20 flex items-center gap-2 cursor-pointer"
          >
            {savedSuccess ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
            <span>{savedSuccess ? 'Settings Saved!' : 'Save Checkout Settings'}</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-3 text-sm animate-fade-in font-medium">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Checkout steps and headers updated successfully and synchronized to central database.</span>
        </div>
      )}

      {/* Live Preview Stepper Bar */}
      <div className="bg-[#0B1224] p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4 text-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> Live Stepper Preview
          </span>
          <span className="text-[11px] font-mono text-slate-400">Updates live as you edit below</span>
        </div>

        <div className="text-center py-2 space-y-1">
          <div className="text-[11px] font-mono text-sky-400 font-bold uppercase tracking-wider">
            {checkoutBadge || '// SM DIGITAL STUDIO • DIRECT CHECKOUT'}
          </div>
          <div className="text-xl font-bold font-heading">{checkoutTitle || 'Order Your Studio Solution'}</div>
          <div className="text-xs text-slate-400 max-w-xl mx-auto">
            {checkoutSubtitle || 'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.'}
          </div>
        </div>

        <div className="pt-4 pb-2 max-w-3xl mx-auto">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2" />
            <div className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-sky-500 to-emerald-500 -translate-y-1/2 w-1/4" />

            {[
              { num: checkoutStep1Number || '1', lbl: checkoutStep1Label || 'Package', active: true },
              { num: checkoutStep2Number || '2', lbl: checkoutStep2Label || 'Add-Ons', active: false },
              { num: checkoutStep3Number || '3', lbl: checkoutStep3Label || 'Customer', active: false },
              { num: checkoutStep4Number || '4', lbl: checkoutStep4Label || 'Details', active: false },
              { num: checkoutStep5Number || '5', lbl: checkoutStep5Label || 'Payment', active: false },
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5 relative z-10">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold ${
                    step.active
                      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30'
                      : 'bg-slate-900 text-slate-400 border border-slate-700'
                  }`}
                >
                  {step.num}
                </div>
                <span className={`text-[10px] font-mono uppercase font-semibold ${step.active ? 'text-sky-400' : 'text-slate-400'}`}>
                  {step.lbl}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Checkout Header Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Sliders className="w-4 h-4 text-sky-600" />
          <span>Checkout Hero & Top Section</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Top Eyebrow Badge</label>
            <input
              type="text"
              value={checkoutBadge}
              onChange={(e) => setCheckoutBadge(e.target.value)}
              placeholder="// SM DIGITAL STUDIO • DIRECT CHECKOUT"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Checkout Main Headline</label>
            <input
              type="text"
              value={checkoutTitle}
              onChange={(e) => setCheckoutTitle(e.target.value)}
              placeholder="Order Your Studio Solution"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Checkout Subtitle Description</label>
            <textarea
              rows={2}
              value={checkoutSubtitle}
              onChange={(e) => setCheckoutSubtitle(e.target.value)}
              placeholder="Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Step 1 Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
            <Package className="w-4 h-4 text-sky-600" />
            <span>Step 1: Service Package Selection</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-sky-50 text-sky-700 border border-sky-200">
            Step 1 • Package
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5 md:col-span-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Number</label>
            <input
              type="text"
              value={checkoutStep1Number}
              onChange={(e) => setCheckoutStep1Number(e.target.value)}
              placeholder="1"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono text-center font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stepper Label (Short)</label>
            <input
              type="text"
              value={checkoutStep1Label}
              onChange={(e) => setCheckoutStep1Label(e.target.value)}
              placeholder="Package"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Main Title</label>
            <input
              type="text"
              value={checkoutStep1Title}
              onChange={(e) => setCheckoutStep1Title(e.target.value)}
              placeholder="Choose Service Category & Package"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Subtitle Description</label>
            <input
              type="text"
              value={checkoutStep1Subtitle}
              onChange={(e) => setCheckoutStep1Subtitle(e.target.value)}
              placeholder="Select your target digital deliverable and scale level."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Step 2 Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>Step 2: Add-Ons & Scope Enhancements</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-50 text-amber-700 border border-amber-200">
            Step 2 • Add-Ons
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5 md:col-span-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Number</label>
            <input
              type="text"
              value={checkoutStep2Number}
              onChange={(e) => setCheckoutStep2Number(e.target.value)}
              placeholder="2"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono text-center font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stepper Label (Short)</label>
            <input
              type="text"
              value={checkoutStep2Label}
              onChange={(e) => setCheckoutStep2Label(e.target.value)}
              placeholder="Add-Ons"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Main Title</label>
            <input
              type="text"
              value={checkoutStep2Title}
              onChange={(e) => setCheckoutStep2Title(e.target.value)}
              placeholder="Checkout Add-Ons & Scope Enhancements"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Subtitle Description</label>
            <input
              type="text"
              value={checkoutStep2Subtitle}
              onChange={(e) => setCheckoutStep2Subtitle(e.target.value)}
              placeholder="Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Step 3 Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            <span>Step 3: Customer & Business Info</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200">
            Step 3 • Customer
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5 md:col-span-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Number</label>
            <input
              type="text"
              value={checkoutStep3Number}
              onChange={(e) => setCheckoutStep3Number(e.target.value)}
              placeholder="3"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-center font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stepper Label (Short)</label>
            <input
              type="text"
              value={checkoutStep3Label}
              onChange={(e) => setCheckoutStep3Label(e.target.value)}
              placeholder="Customer"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Main Title</label>
            <input
              type="text"
              value={checkoutStep3Title}
              onChange={(e) => setCheckoutStep3Title(e.target.value)}
              placeholder="Client & Business Information"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Subtitle Description</label>
            <input
              type="text"
              value={checkoutStep3Subtitle}
              onChange={(e) => setCheckoutStep3Subtitle(e.target.value)}
              placeholder="Please provide your official contact details and business registration info."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Step 4 Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-orange-600" />
            <span>Step 4: Project Details & Requirements</span>
          </h3>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-orange-50 text-orange-700 border border-orange-200">
            Step 4 • Details
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5 md:col-span-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Number</label>
            <input
              type="text"
              value={checkoutStep4Number}
              onChange={(e) => setCheckoutStep4Number(e.target.value)}
              placeholder="4"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono text-center font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stepper Label (Short)</label>
            <input
              type="text"
              value={checkoutStep4Label}
              onChange={(e) => setCheckoutStep4Label(e.target.value)}
              placeholder="Details"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Main Title</label>
            <input
              type="text"
              value={checkoutStep4Title}
              onChange={(e) => setCheckoutStep4Title(e.target.value)}
              placeholder="Project Details & Creative Brief"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 font-semibold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Subtitle Description</label>
            <input
              type="text"
              value={checkoutStep4Subtitle}
              onChange={(e) => setCheckoutStep4Subtitle(e.target.value)}
              placeholder="Specify your deliverables, goals, reference links, and upload project assets."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Step 5 Settings (Payment) */}
      <div className="bg-white p-6 rounded-3xl border-2 border-emerald-500/30 shadow-md space-y-5">
        <div className="flex items-center justify-between border-b border-emerald-100 pb-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <span>Step 5: Payment Step & Verification</span>
          </h3>
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
            Step 5 • Payment (Editable)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5 md:col-span-1">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Number</label>
            <input
              type="text"
              value={checkoutStep5Number}
              onChange={(e) => setCheckoutStep5Number(e.target.value)}
              placeholder="5"
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-center font-bold bg-emerald-50/30"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stepper Label (Short)</label>
            <input
              type="text"
              value={checkoutStep5Label}
              onChange={(e) => setCheckoutStep5Label(e.target.value)}
              placeholder="Payment"
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Main Title</label>
            <input
              type="text"
              value={checkoutStep5Title}
              onChange={(e) => setCheckoutStep5Title(e.target.value)}
              placeholder="Payment Structure & Gateway Checkout"
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold"
            />
          </div>

          <div className="space-y-1.5 md:col-span-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Step Subtitle Description</label>
            <input
              type="text"
              value={checkoutStep5Subtitle}
              onChange={(e) => setCheckoutStep5Subtitle(e.target.value)}
              placeholder="Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code."
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-700"
            />
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={handleResetCheckoutDefaults}
          className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-slate-500" />
          <span>Reset to Standard 5-Step Defaults</span>
        </button>

        <button
          type="submit"
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 cursor-pointer"
        >
          {savedSuccess ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          <span>{savedSuccess ? 'Settings Saved Successfully!' : 'Save All Checkout Step Settings'}</span>
        </button>
      </div>
    </form>
  );
};
