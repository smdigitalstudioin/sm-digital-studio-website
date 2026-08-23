import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';
import { MessageSquare, Phone, ArrowRight, Sparkles } from 'lucide-react';

export function MobileStickyBar() {
  const { contactInfo } = useSite();
  const location = useLocation();

  // Hide on admin routes, checkout (already has payment action bar) and quote page itself
  if (
    location.pathname.startsWith('/admin') ||
    location.pathname === '/checkout' ||
    location.pathname === '/quote' ||
    location.pathname === '/request-quote'
  ) {
    return null;
  }

  const phoneHref = `tel:${(contactInfo.phone || '+916385205126').replace(/[^0-9+]/g, '')}`;
  const whatsappNumber = (contactInfo.phone || '916385205126').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi SM DIGITAL STUDIO, I would like to get a quote and discuss my project requirements."
  )}`;

  return (
    <aside
      id="mobile-sticky-action-bar"
      aria-label="Quick Mobile Actions"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
    >
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* Quick Phone Call */}
        <a
          href={phoneHref}
          aria-label="Call studio directly"
          className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4" />
        </a>

        {/* Quick WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
        </a>

        {/* Primary Strongest Action: 🔵 Get a Quote */}
        <Link
          to="/request-quote"
          className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/25 active:scale-[0.98] transition-transform"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-200" />
          <span>Get a Quote</span>
          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </Link>
      </div>
    </aside>
  );
}
