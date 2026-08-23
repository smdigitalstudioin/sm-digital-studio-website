import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { sendEmailNotification } from '../utils/email';
import { submitInquiry } from '../utils/api';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Github,
  Linkedin,
  Instagram,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export function ContactPage() {
  const { contactInfo, socialLinks, siteSettings } = useSite();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Website Development',
    budget: '$500 - $1,000',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; msg: string }>({ type: null, msg: '' });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields (Name, Email, Message).' });
      return;
    }

    setLoading(true);
    setStatus({ type: null, msg: '' });

    try {
      await submitInquiry({
        type: 'contact',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        services: [formData.service],
        budget: formData.budget,
        message: formData.message,
      });
    } catch (err) {
      console.warn('[Contact] Could not persist message to database:', err);
    }

    const result = await sendEmailNotification({
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      service: formData.service,
      budget: formData.budget,
      message: formData.message,
    });

    setLoading(false);
    if (result.success) {
      setStatus({ type: 'success', msg: result.message });
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Website Development',
        budget: '$500 - $1,000',
        message: '',
      });
    } else {
      setStatus({ type: 'error', msg: 'Failed to send message. Please try again or email us directly.' });
    }
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen text-slate-900">
      {/* Hero */}
      <section className="bg-[#FAFAFC] py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-bold uppercase tracking-wider font-mono">
            LET&apos;S CONNECT
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading tracking-tight text-slate-900">
            Contact {siteSettings.siteName}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
            Have a project idea, quote request, or general inquiry? Send us a message and our team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-mono">
                DIRECT COMMUNICATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
                Reach Out Directly
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Prefer direct messaging or email? We are accessible across WhatsApp, Email, and social platforms.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.email && (
                <div className="p-5 rounded-3xl bg-[#FAFAFC] border border-slate-200 shadow-xs flex items-start gap-4 hover:border-blue-300 transition-colors">
                  <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono uppercase block">Official Email</span>
                    <a href={`mailto:${contactInfo.email}`} className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              )}

              {contactInfo.phone && (
                <div className="p-5 rounded-3xl bg-[#FAFAFC] border border-slate-200 shadow-xs flex items-start gap-4 hover:border-emerald-300 transition-colors">
                  <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono uppercase block">Direct Phone</span>
                    <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-sm font-bold text-slate-900 hover:text-emerald-600 transition-colors">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
              )}

              {contactInfo.address && (
                <div className="p-5 rounded-3xl bg-[#FAFAFC] border border-slate-200 shadow-xs flex items-start gap-4 hover:border-blue-300 transition-colors">
                  <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono uppercase block">Studio Location</span>
                    <p className="text-sm font-bold text-slate-900">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>
              )}

              {contactInfo.hours && (
                <div className="p-5 rounded-3xl bg-[#FAFAFC] border border-slate-200 shadow-xs flex items-start gap-4 hover:border-amber-300 transition-colors">
                  <div className="p-3 rounded-2xl bg-amber-50 text-amber-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-mono uppercase block">Business Hours</span>
                    <p className="text-sm font-bold text-slate-900">
                      {contactInfo.hours}
                    </p>
                    <span className="inline-flex items-center gap-1.5 mt-1 text-[11px] font-mono font-semibold text-emerald-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Studio Active
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Get a Quote Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0B132B] to-[#1C2541] text-white space-y-4 shadow-xl border border-slate-800">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-sky-300 text-[11px] font-mono font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CUSTOM REQUIREMENTS</span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold font-heading text-white">
                  Need a Tailored Quote?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Have specific custom deliverables, unique feature specifications, or looking for a multi-service bundle? Use our structured quote wizard.
                </p>
              </div>
              <Link
                to="/request-quote"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all group"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Social channels */}
            <div className="pt-2 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">Follow & Connect</span>
              <div className="flex gap-3">
                {socialLinks.github && (
                  <a href={socialLinks.github} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-black hover:bg-slate-200 transition-all shadow-xs">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-blue-600 hover:bg-slate-200 transition-all shadow-xs">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {socialLinks.instagram && (
                  <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:text-pink-600 hover:bg-slate-200 transition-all shadow-xs">
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {contactInfo.whatsapp && (
                  <a href={`https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="p-3 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-xs">
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-xl font-bold font-heading text-slate-900">
                  Send Us a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Fill out the quick form below and we will send a detailed project proposal.
                </p>
              </div>

              {status.type && (
                <div
                  className={`p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{status.msg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 6385205126"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">
                      Service Interested In
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                    >
                      <option value="Website Development">Website Development</option>
                      <option value="Dashboard Development">Dashboard Development</option>
                      <option value="Graphic & Poster Design">Graphic & Poster Design</option>
                      <option value="Video Editing">4K Video Editing & Reels</option>
                      <option value="Custom Bundle">Custom Full Package</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Estimated Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  >
                    <option value="< ₹5,000">Under ₹5,000</option>
                    <option value="₹5,000 - ₹15,000">₹5,000 - ₹15,000</option>
                    <option value="₹15,000 - ₹35,000">₹15,000 - ₹35,000</option>
                    <option value="₹35,000 - ₹75,000">₹35,000 - ₹75,000</option>
                    <option value="₹75,000+">₹75,000+</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700">
                    Project Message / Specifications *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your project goals, preferred style, or required features..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={loading}
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Message to {siteSettings.siteName}</span>
                    </>
                  )}
                </motion.button>
              </form>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
