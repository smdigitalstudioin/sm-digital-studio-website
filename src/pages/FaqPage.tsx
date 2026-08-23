import { useState } from 'react';
import { useSiteContext } from '../context/SiteContext';
import { ChevronDown, Search, HelpCircle, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const FAQ_CATEGORIES = [
  'All',
  'General',
  'Pricing & Packages',
  'Project & Delivery',
  'Website Development',
  'Dashboards & Analytics',
  'Design & Video',
  'Support',
];

export function FaqPage() {
  const { faqs } = useSiteContext();
  const [openId, setOpenId] = useState<string>('faq-gen-1');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  const activeFaqs = (faqs || []).filter((f) => f.isPublished !== false);

  const filteredFaqs = activeFaqs.filter((faq) => {
    if (activeCategory !== 'All' && faq.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchQ = faq.question.toLowerCase().includes(q);
      const matchA = faq.answer.toLowerCase().includes(q);
      if (!matchQ && !matchA) return false;
    }
    return true;
  });

  return (
    <div className="pt-24 pb-20 bg-[#030712] text-white">
      {/* Hero */}
      <section className="bg-[#050B18] text-white py-20 relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-slate-900/90 text-amber-400 text-xs font-bold uppercase tracking-wider border border-amber-500/30 font-mono">
            // FREQUENTLY ASKED QUESTIONS
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-white">
            Got Questions? We Have Clear Answers.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about working with SM DIGITAL STUDIO, services, pricing, timelines, deliverables, and support.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative pt-4">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 mt-2" />
            <input
              type="text"
              placeholder="Search questions (e.g. website, pricing, dashboard, video)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 font-sans"
            />
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 border border-sky-400/40'
                  : 'bg-slate-900/90 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-[#0B1224]/90 rounded-2xl border border-slate-800/90 shadow-xl overflow-hidden transition-all duration-200 backdrop-blur-md"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold font-heading text-white text-base hover:text-sky-300 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-sky-400 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-amber-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-4"
                    >
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-16 bg-[#0B1224]/90 border border-slate-800/90 text-white p-8 sm:p-10 rounded-3xl text-center space-y-4 shadow-2xl backdrop-blur-md">
          <h3 className="text-2xl font-bold font-heading text-white">Still Have Questions?</h3>
          <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
            Our team is online and ready to answer any specific technical or timeline questions you have.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-amber-500 hover:from-sky-400 hover:to-amber-400 text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 shadow-xl shadow-sky-500/25 transition-all hover:scale-105"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Direct Inquiries & Support</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
