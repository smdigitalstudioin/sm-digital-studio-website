import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSiteContext } from '../context/SiteContext';
import { ServiceCategory } from '../types';
import { Check, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function PricingPage() {
  const navigate = useNavigate();
  const { pricing } = useSiteContext();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Websites');

  const plansForCategory = (pricing || []).filter(
    (p) => p.category === activeCategory && p.isPublished !== false
  );

  const handleSelectPlan = (plan: any) => {
    navigate(`/checkout?category=${encodeURIComponent(activeCategory)}&plan=${encodeURIComponent(plan.title)}&tier=${encodeURIComponent(plan.tier)}`);
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen text-slate-900">
      {/* Hero */}
      <section className="bg-[#FAFAFC] py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
            TRANSPARENT INVESTMENT
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Fair, Transparent Pricing Packages
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Choose a package tailored for your exact project scope. Zero hidden fees, clear milestones, and complete ownership transfer.
          </p>

          {/* Category Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveCategory('Websites')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'Websites' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Website Packages
            </button>
            <button
              onClick={() => setActiveCategory('Dashboards')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'Dashboards' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Dashboard Packages
            </button>
            <button
              onClick={() => setActiveCategory('Design')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'Design' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Poster & Graphics Packages
            </button>
            <button
              onClick={() => setActiveCategory('Video Editing')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === 'Video Editing' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Video Editing Packages
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plansForCategory.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between relative ${
                plan.popular
                  ? 'bg-blue-50/40 text-slate-900 border-blue-500 shadow-xl scale-105 z-10'
                  : 'bg-white text-slate-900 border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white font-bold text-[10px] font-mono uppercase tracking-widest shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Recommended
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
                      plan.popular ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {plan.tier} Plan
                  </span>
                </div>

                <h3 className="text-xl font-bold font-heading mb-1 text-slate-900">{plan.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  {plan.description}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-extrabold font-heading text-slate-900">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-500 block mt-1 font-mono">
                    {plan.revisions} • Fixed Price Quote
                  </span>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 mb-8">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 block">
                    Included Deliverables:
                  </span>
                  {plan.features.map((feat: string, fidx: number) => (
                    <div key={fidx} className="flex items-start gap-2.5 text-xs">
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-blue-600" />
                      <span className="text-slate-600">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleSelectPlan(plan)}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  plan.popular
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/25'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Custom Plan Callout */}
        <div className="mt-16 bg-[#FAFAFC] rounded-3xl p-8 border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 max-w-2xl">
            <h3 className="text-lg font-bold font-heading text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Need a Custom Enterprise Scope or Retainer?
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Not sure which predefined package fits, or need a custom web application, enterprise dashboard, or monthly design retainer? Request a quote for a tailor-made proposal.
            </p>
          </div>

          <button
            onClick={() => navigate('/request-quote')}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-500/25 shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
