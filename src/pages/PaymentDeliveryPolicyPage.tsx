import React from 'react';
import { CreditCard, Truck, CheckCircle2, QrCode, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PaymentDeliveryPolicyPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // FULFILLMENT & PAYMENTS
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Payment & Delivery Policy
          </h1>
          <p className="text-slate-500 text-sm">
            SM DIGITAL STUDIO • Official UPI & Digital Asset Fulfillment Standards
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <span>1. Accepted Payment Methods & Workflow</span>
            </h2>
            <p>
              We accept direct digital payments in Indian Rupees (INR ₹) across all major Indian banking rails:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">Primary UPI Gateway</span>
                <p className="text-slate-900 font-bold">Sangamithran.s2008@oksbi</p>
                <p className="text-xs text-slate-500">GPay, PhonePe, Paytm, BHIM, Amazon Pay</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">Registered Mobile / UPI Number</span>
                <p className="text-slate-900 font-bold">+91 6385205126</p>
                <p className="text-xs text-slate-500">Beneficiary: Sangamithran S / SM Digital Studio</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 italic mt-2">
              * Payment Verification Flow: Order Created → Dynamic UPI QR Generated → Client Pays & Submits 12-digit UTR + Screenshot → Studio Audits Bank Ledger → Order Status Marked as Confirmed.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              <span>2. Delivery Timelines & Format</span>
            </h2>
            <p>
              All deliverables by SM DIGITAL STUDIO are 100% digital assets. Delivery timeframes start from the date payment is verified and required assets (brief, content, brand guidelines) are received:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-xs sm:text-sm">
              <li><strong>Poster & Graphic Design:</strong> 1–3 working days (Exported in 300 DPI Print PDF, PNG, JPG, and Figma/Photoshop source files).</li>
              <li><strong>Video Editing & Social Reels:</strong> 1–5 working days (Exported in 1080p/4K MP4 with full audio mix and captions).</li>
              <li><strong>Excel & Power BI Dashboards:</strong> 2–7 working days (Delivered as .pbix, .xlsx with automated macros and documentation).</li>
              <li><strong>Websites & Web Apps:</strong> 5–15 working days (Deployed directly to live production domain or delivered as Git repository).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>3. Delivery Channels</span>
            </h2>
            <p>
              Final assets and master source files are delivered securely via:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Private Google Drive / Dropbox shared folder link</li>
              <li>Official GitHub private repository invitation (for codebases)</li>
              <li>Official Delivery Confirmation Email to your registered address</li>
              <li>Real-time tracking link accessible via our <Link to="/track-order" className="text-blue-600 font-bold hover:underline">Track Order Portal</Link></li>
            </ul>
          </section>
        </div>

        <div className="text-center">
          <Link to="/" className="text-blue-600 font-bold text-sm hover:underline">
            ← Return to SM DIGITAL STUDIO Home
          </Link>
        </div>
      </div>
    </div>
  );
};
