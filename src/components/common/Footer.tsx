import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { useSite } from '../../context/SiteContext';
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MessageSquare,
  Lock,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export function Footer() {
  const { siteSettings, contactInfo } = useSite();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const rawPhone = contactInfo?.whatsapp || contactInfo?.phone || '916385205126';
  const cleanPhone = rawPhone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Hi ${siteSettings?.siteName || 'SM DIGITAL STUDIO'}, I'm interested in your services. I'd like to discuss my requirements.`
  )}`;

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-agency-footer" className="bg-[#080D1A] text-slate-400 pt-16 pb-10 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80 text-xs sm:text-sm">
          {/* Column 1: Brand Info & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <Logo size="md" variant="dark" showTagline={true} />
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm pt-1">
              Creative digital studio based in Tamil Nadu. We engineer high-converting websites, interactive BI dashboards, brand posters, and cinematic video edits with transparent pricing.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1 font-mono">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>{contactInfo?.hours || 'Mon – Sat: 9:00 AM – 8:00 PM IST'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span>{contactInfo?.address || 'Chennai, Tamil Nadu, India'}</span>
              </div>
            </div>

            {/* Social & Contact Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 flex items-center gap-1.5 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-tight font-heading">
              Studio Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">Portfolio & Case Studies</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing (₹)</Link></li>
              <li><Link to="/process" className="hover:text-white transition-colors">13-Stage Process</Link></li>
              <li><Link to="/request-quote" className="hover:text-white transition-colors text-blue-400 font-semibold">Get a Free Quote</Link></li>
              <li><Link to="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal & Trust */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-tight font-heading">
              Legal & Policies
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund & Cancellation Policy</Link></li>
              <li><Link to="/payment-delivery-policy" className="hover:text-white transition-colors">Payment & Delivery Policy</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-sm tracking-tight font-heading">
              Direct Contact
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${contactInfo?.phone || '+916385205126'}`} className="hover:text-white transition-colors font-mono">
                  {contactInfo?.phone || '+91 63852 05126'}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${contactInfo?.email || 'sangamithran.s2008@gmail.com'}`} className="hover:text-white transition-colors font-mono">
                  {contactInfo?.email || 'sangamithran.s2008@gmail.com'}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="text-xs font-bold text-slate-300 block mb-1.5">Get Project Updates:</span>
              <form onSubmit={handleNewsletterSubmit} className="flex items-center gap-1.5">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 font-sans"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-8 h-8 rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <p className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Subscribed successfully!</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Payment Verification Notice */}
        <div className="pt-6 pb-2 text-center">
          <p className="text-[11px] text-slate-500 font-mono">
            <strong className="text-slate-400">Payment Verification:</strong> UPI payments are manually verified after the customer submits transaction UTR and payment proof. Official order processing begins after payment confirmation.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} {siteSettings?.siteName || 'SM DIGITAL STUDIO'}. Built with craft in Tamil Nadu, India.</p>

          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-slate-400 transition-colors">Privacy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-slate-400 transition-colors">Terms</Link>
            <span>•</span>
            <Link to="/refund-policy" className="hover:text-slate-400 transition-colors">Refunds</Link>
            <span>•</span>
            <Link to="/admin" className="hover:text-blue-400 flex items-center gap-1 transition-colors">
              <Lock className="w-3 h-3" />
              <span>Studio Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
