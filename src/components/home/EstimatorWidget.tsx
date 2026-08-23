import { useState } from 'react';
import { useSite } from '../../context/SiteContext';
import { Calculator, ArrowRight, Check, Sparkles, ShieldCheck, Zap, Layers, Palette, BarChart3, Video, PackageCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { EstimatorLeadModal, EstimatorSummaryData } from './EstimatorLeadModal';

type ServiceCategoryType = 'Websites' | 'Dashboards' | 'Posters' | 'Video Editing' | 'Complete Package';

interface BaseTierOption {
  id: string;
  name: string;
  subtitle: string;
  basePrice: number;
  baseMinDays: number;
  baseMaxDays: number;
  isPopular?: boolean;
}

interface AddOnOption {
  id: string;
  name: string;
  description: string;
  price: number;
  daysAdded: number;
}

const CATEGORY_TIERS: Record<ServiceCategoryType, BaseTierOption[]> = {
  Websites: [
    {
      id: 'tier-web-landing',
      name: 'Landing Page',
      subtitle: 'Focused, high-converting one-page website',
      basePrice: 3999,
      baseMinDays: 3,
      baseMaxDays: 5,
    },
    {
      id: 'tier-web-biz',
      name: 'Business Website',
      subtitle: 'Up to 5 custom pages with complete architecture',
      basePrice: 7999,
      baseMinDays: 6,
      baseMaxDays: 9,
      isPopular: true,
    },
    {
      id: 'tier-web-app',
      name: 'Custom Web Application',
      subtitle: 'Full-stack React app with database & auth',
      basePrice: 14999,
      baseMinDays: 10,
      baseMaxDays: 15,
    },
  ],
  Dashboards: [
    {
      id: 'tier-dash-excel',
      name: 'Excel Dashboard',
      subtitle: 'Automated workbook with PowerQuery & dynamic slicers',
      basePrice: 1999,
      baseMinDays: 2,
      baseMaxDays: 4,
    },
    {
      id: 'tier-dash-pbi',
      name: 'Power BI Dashboard',
      subtitle: 'Multi-view interactive BI report with DAX KPIs',
      basePrice: 3999,
      baseMinDays: 4,
      baseMaxDays: 7,
      isPopular: true,
    },
    {
      id: 'tier-dash-portal',
      name: 'Enterprise Analytics Portal',
      subtitle: 'Deep multi-source reporting & performance models',
      basePrice: 6999,
      baseMinDays: 7,
      baseMaxDays: 12,
    },
  ],
  Posters: [
    {
      id: 'tier-post-single',
      name: 'Single Poster Design',
      subtitle: 'High-impact creative promo poster for print or social',
      basePrice: 299,
      baseMinDays: 1,
      baseMaxDays: 2,
    },
    {
      id: 'tier-post-campaign',
      name: '3-Poster Campaign Bundle',
      subtitle: 'Multi-size promotional suite for brand launches',
      basePrice: 999,
      baseMinDays: 2,
      baseMaxDays: 3,
      isPopular: true,
    },
    {
      id: 'tier-post-brand',
      name: 'Complete Brand Graphics Suite',
      subtitle: '5+ master posters, social creative kit & source files',
      basePrice: 2499,
      baseMinDays: 3,
      baseMaxDays: 5,
    },
  ],
  'Video Editing': [
    {
      id: 'tier-vid-reel',
      name: 'Social Reel / Short',
      subtitle: 'Vertical 60s reel with kinetic captions & audio',
      basePrice: 499,
      baseMinDays: 1,
      baseMaxDays: 2,
    },
    {
      id: 'tier-vid-promo',
      name: 'Promotional Commercial',
      subtitle: '2–3 min widescreen brand & product advertisement',
      basePrice: 1999,
      baseMinDays: 3,
      baseMaxDays: 5,
      isPopular: true,
    },
    {
      id: 'tier-vid-brand',
      name: 'Cinematic Brand Ad',
      subtitle: 'DaVinci color graded with motion titles & sound FX',
      basePrice: 3999,
      baseMinDays: 5,
      baseMaxDays: 7,
    },
  ],
  'Complete Package': [
    {
      id: 'tier-bundle-all',
      name: 'All-in-One Brand Package',
      subtitle: 'Website + Dashboard + Posters + Video Reel',
      basePrice: 7999,
      baseMinDays: 7,
      baseMaxDays: 12,
      isPopular: true,
    },
  ],
};

const INCLUDED_FEATURES: Record<ServiceCategoryType, string[]> = {
  Websites: [
    'Responsive Mobile & Desktop Design',
    'Basic SEO Setup & Meta Tags',
    'Advanced Contact & Lead Form',
    'Website Deployment & Security Setup (Domain + SSL)',
    'Speed & Performance Optimization',
  ],
  Dashboards: [
    'Interactive Data Slicers & Dynamic Filters',
    'Custom Visual Charts & KPI Cards',
    'Clean Data Modeling & Formula Validation',
    'One-Click PDF & Excel Export',
    'Video Walkthrough Handover',
  ],
  Posters: [
    '300 DPI Print-Ready PDF & Ultra-HD PNG/JPG',
    'RGB & CMYK Color Modes',
    'Multiple Social Sizes (Instagram, Facebook, LinkedIn)',
    'Full Commercial Use Rights',
  ],
  'Video Editing': [
    'Full HD 1080p Export',
    'Clean Cuts & Seamless Transitions',
    'Engaging Kinetic Captions & Audio Balancing',
    'Licensed Royalty-Free Background Music',
  ],
  'Complete Package': [
    'Full Responsive 5-Page Business Website',
    'Interactive Power BI / Excel Dashboard',
    '3 Master Marketing Campaign Posters',
    'Promotional Social Video Reel',
    'Domain, SSL & Cloud Deployment Included',
  ],
};

const ADD_ONS_MAP: Record<ServiceCategoryType, AddOnOption[]> = {
  Websites: [
    {
      id: 'addon-web-animations',
      name: 'Advanced Animations',
      description: 'Smooth interactions, micro-animations and premium motion effects',
      price: 3000,
      daysAdded: 1,
    },
    {
      id: 'addon-web-seo',
      name: 'Advanced SEO',
      description: 'Technical SEO, metadata, XML sitemap and search engine indexing setup',
      price: 2500,
      daysAdded: 1,
    },
    {
      id: 'addon-web-booking',
      name: 'Booking / Lead Management',
      description: 'Online appointment booking or structured enquiry management system',
      price: 2000,
      daysAdded: 1,
    },
    {
      id: 'addon-web-admin',
      name: 'Admin Dashboard',
      description: 'Custom CMS dashboard to manage website content without editing code',
      price: 5000,
      daysAdded: 2,
    },
    {
      id: 'addon-web-payment',
      name: 'Payment Gateway Integration',
      description: 'Razorpay, UPI, and Card automated payment gateway integration',
      price: 3000,
      daysAdded: 1,
    },
    {
      id: 'addon-web-maintenance',
      name: '6-Month Website Maintenance',
      description: 'Security updates, content changes, bug fixes, backups, and routine support',
      price: 4999,
      daysAdded: 0,
    },
  ],
  Dashboards: [
    {
      id: 'addon-dash-cloud',
      name: 'Automated Cloud Refresh',
      description: 'Scheduled automatic cloud data sync via Gateway refresh',
      price: 2500,
      daysAdded: 1,
    },
    {
      id: 'addon-dash-dax',
      name: 'Advanced DAX & Forecasting',
      description: 'Predictive trend models & complex multi-table calculation measures',
      price: 3500,
      daysAdded: 2,
    },
    {
      id: 'addon-dash-pipeline',
      name: 'Multi-Source Data Pipelines',
      description: 'Connect SQL, Google Sheets, ERP, and CRM data sources seamlessly',
      price: 4000,
      daysAdded: 2,
    },
    {
      id: 'addon-dash-embedded',
      name: 'Executive Power BI Embedded',
      description: 'Custom embedded dashboard portal with secure client-level login',
      price: 6000,
      daysAdded: 3,
    },
  ],
  Posters: [
    {
      id: 'addon-post-master',
      name: 'Print-Ready Master Files',
      description: 'High-resolution PDF, PNG, SVG and editable source files for print and digital use',
      price: 799,
      daysAdded: 0,
    },
    {
      id: 'addon-post-vector',
      name: 'Vector Brand Icon & Assets',
      description: 'Custom vector graphics, icon set, and mascot or emblem visual elements',
      price: 1499,
      daysAdded: 1,
    },
    {
      id: 'addon-post-rush',
      name: 'Priority 24h Express Turnaround',
      description: 'Dedicated priority queue with guaranteed 24-hour delivery',
      price: 999,
      daysAdded: 0,
    },
  ],
  'Video Editing': [
    {
      id: 'addon-vid-motion',
      name: 'Motion Graphics & Premium Sound Design',
      description: 'Animated typography, visual effects, transitions, and enhanced sound design',
      price: 1999,
      daysAdded: 1,
    },
    {
      id: 'addon-vid-color',
      name: 'DaVinci Hollywood Color Grade',
      description: 'Cinematic color grading, custom LUTs, and skin-tone aesthetic refinement',
      price: 1499,
      daysAdded: 1,
    },
    {
      id: 'addon-vid-4k',
      name: '4K Ultra-HD Master Files',
      description: 'Uncompressed 4K master export and full Premiere / DaVinci project source files',
      price: 999,
      daysAdded: 0,
    },
    {
      id: 'addon-vid-rush',
      name: 'Priority 24h Rush Delivery',
      description: 'Fast-track sprint handover within 24 hours',
      price: 1499,
      daysAdded: 0,
    },
  ],
  'Complete Package': [
    {
      id: 'addon-bundle-ecom',
      name: 'E-Commerce Store & Cart Engine',
      description: 'Integrated product catalog, shopping cart, and online checkout system',
      price: 7500,
      daysAdded: 3,
    },
    {
      id: 'addon-bundle-retainer',
      name: '6-Month Full Studio Retainer',
      description: 'Ongoing monthly website, dashboard, and marketing campaign creative support',
      price: 9999,
      daysAdded: 0,
    },
  ],
};

export function EstimatorWidget() {
  const { siteSettings } = useSite();

  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryType>('Websites');
  const [selectedTierId, setSelectedTierId] = useState<string>('tier-web-biz');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>(['addon-web-animations']);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const badge = siteSettings.estimatorBadge || 'PROJECT ESTIMATOR';
  const title = siteSettings.estimatorTitle || 'Plan Your Project With Confidence';
  const subtitle =
    siteSettings.estimatorSubtitle ||
    'Choose your service requirements and explore an estimated project cost before starting a conversation with our team.';

  // Current category data
  const currentTiers = CATEGORY_TIERS[selectedCategory];
  const selectedTier = currentTiers.find((t) => t.id === selectedTierId) || currentTiers[0];
  const currentAddOns = ADD_ONS_MAP[selectedCategory];
  const includedList = INCLUDED_FEATURES[selectedCategory];

  // Toggle category
  const handleCategoryChange = (category: ServiceCategoryType) => {
    setSelectedCategory(category);
    const defaultTier = CATEGORY_TIERS[category].find((t) => t.isPopular) || CATEGORY_TIERS[category][0];
    setSelectedTierId(defaultTier.id);
    const defaultAddOns = ADD_ONS_MAP[category].slice(0, 1).map((a) => a.id);
    setSelectedAddOnIds(defaultAddOns);
  };

  // Toggle add-on checkbox
  const toggleAddOn = (id: string) => {
    if (selectedAddOnIds.includes(id)) {
      setSelectedAddOnIds(selectedAddOnIds.filter((item) => item !== id));
    } else {
      setSelectedAddOnIds([...selectedAddOnIds, id]);
    }
  };

  // Calculate pricing & smart timeline
  const basePrice = selectedTier.basePrice;
  const activeAddOns = currentAddOns.filter((a) => selectedAddOnIds.includes(a.id));
  const addOnsTotal = activeAddOns.reduce((sum, a) => sum + a.price, 0);
  const totalCost = basePrice + addOnsTotal;

  const extraDays = activeAddOns.reduce((sum, a) => sum + a.daysAdded, 0);
  const minDays = selectedTier.baseMinDays + Math.floor(extraDays * 0.7);
  const maxDays = selectedTier.baseMaxDays + extraDays;
  const timelineRange = `${minDays}–${maxDays} Working Days`;

  const estimatorSummaryData: EstimatorSummaryData = {
    category: selectedCategory,
    tierName: selectedTier.name,
    basePrice: selectedTier.basePrice,
    selectedAddOns: activeAddOns.map((a) => ({ id: a.id, name: a.name, price: a.price })),
    totalCost,
    timelineRange,
    includedFeatures: includedList,
  };

  return (
    <section className="py-20 bg-[#F8FAFC] text-slate-900 relative overflow-hidden border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-bold uppercase tracking-wider font-mono text-blue-700">
            <Calculator className="w-4 h-4 text-blue-600" />
            <span>{badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight text-slate-900">
            {title}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {(
            [
              { key: 'Websites', label: 'Websites', icon: Layers },
              { key: 'Dashboards', label: 'Dashboards', icon: BarChart3 },
              { key: 'Posters', label: 'Posters', icon: Palette },
              { key: 'Video Editing', label: 'Video Editing', icon: Video },
              { key: 'Complete Package', label: 'Complete Package', icon: PackageCheck, badge: 'All-in-One' },
            ] as const
          ).map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => handleCategoryChange(cat.key as ServiceCategoryType)}
                className={`px-4 sm:px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer relative ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 border border-blue-500'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-xs'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
                <span>{cat.label}</span>
                {'badge' in cat && (
                  <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-mono uppercase tracking-wider hidden sm:inline">
                    {cat.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Base Tier & Included Features */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Step 1: Base Tier Selection */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px]">1</span>
                  <span>SELECT BASE PACKAGE</span>
                </label>
                <span className="text-[11px] font-mono text-slate-500">Primary Scope</span>
              </div>

              <div className="space-y-3">
                {currentTiers.map((tier) => {
                  const isSelected = selectedTierId === tier.id;
                  return (
                    <div
                      key={tier.id}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between relative ${
                        isSelected
                          ? 'bg-blue-50/70 border-blue-600 shadow-sm text-slate-900'
                          : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      {tier.isPopular && (
                        <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold text-[9px] font-mono uppercase tracking-wider shadow">
                          Most Popular
                        </span>
                      )}

                      <div className="space-y-1 pr-3">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-400 bg-white'
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                          <h4 className="text-sm font-bold text-slate-900">{tier.name}</h4>
                        </div>
                        <p className="text-xs text-slate-500 pl-6">{tier.subtitle}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-base sm:text-lg font-black text-blue-600 font-mono">
                          ₹{tier.basePrice.toLocaleString()}
                        </span>
                        <span className="block text-[10px] text-slate-500 font-mono">
                          {tier.baseMinDays}–{tier.baseMaxDays} days
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included Features Box */}
            <div className="bg-emerald-50/60 rounded-3xl p-6 border border-emerald-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>STANDARD INCLUDED DELIVERABLES (₹0)</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono uppercase font-bold">
                  Included
                </span>
              </div>

              <div className="space-y-2.5">
                {includedList.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-500 border-t border-emerald-200/80 pt-3 leading-relaxed">
                ✓ Full perpetual copyright and source files included. No vendor lock-in or recurring mandatory hosting fees.
              </p>
            </div>

          </div>

          {/* Right Column: Customer-Oriented Add-ons & Live Calculation */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Step 2: What Do You Need? (Optional Add-ons) */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px]">2</span>
                    <span>WHAT DO YOU NEED?</span>
                  </label>
                  <span className="text-[11px] font-mono text-slate-500">Optional Add-ons</span>
                </div>
                <p className="text-xs text-slate-600 pl-7">
                  Choose the features you'd like in your project.
                </p>
              </div>

              <div className="space-y-3">
                {currentAddOns.map((addon) => {
                  const isChecked = selectedAddOnIds.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                        isChecked
                          ? 'bg-blue-50/70 border-blue-400 shadow-xs text-slate-900'
                          : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-lg flex items-center justify-center transition-colors shrink-0 mt-0.5 ${
                            isChecked
                              ? 'bg-blue-600 text-white'
                              : 'border border-slate-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="space-y-0.5">
                          <h4 className={`text-xs sm:text-sm font-bold ${isChecked ? 'text-slate-900' : 'text-slate-800'}`}>
                            {addon.name}
                          </h4>
                          <p className="text-[11px] text-slate-500 leading-snug">
                            {addon.description}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs sm:text-sm font-black text-blue-600 font-mono block">
                          +₹{addon.price.toLocaleString()}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {addon.daysAdded > 0 ? `+${addon.daysAdded}d timeline` : 'No added delay'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Estimate Cost & Timeline Bar */}
            <div className="bg-[#0B132B] text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-800">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ESTIMATED PROJECT COST
                  </span>
                  <div className="text-3xl sm:text-4xl font-black font-heading text-sky-400 font-mono">
                    ₹{totalCost.toLocaleString()}
                  </div>
                  <span className="text-[11px] text-slate-400 block font-mono">
                    ₹{basePrice.toLocaleString()} base + ₹{addOnsTotal.toLocaleString()} add-ons
                  </span>
                </div>

                <div className="space-y-1 sm:text-right">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ESTIMATED TIMELINE
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {timelineRange}
                  </div>
                  <span className="text-[11px] text-emerald-400 block font-mono">
                    ✓ Milestone sprint tracking
                  </span>
                </div>
              </div>

              {/* Call to Action Buttons */}
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsLeadModalOpen(true)}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <p className="text-center text-[11px] text-slate-400 font-mono">
                  Zero obligation • We&apos;ll review your custom scope and message you on WhatsApp within 24 hours.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Estimator Lead Modal */}
      <EstimatorLeadModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        estimatorData={estimatorSummaryData}
      />
    </section>
  );
}
