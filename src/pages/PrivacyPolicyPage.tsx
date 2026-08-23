import React from 'react';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // LEGAL COMPLIANCE
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm">
            Last updated: February 2026 • SM DIGITAL STUDIO (Chennai, Tamil Nadu, India)
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>1. Information We Collect</span>
            </h2>
            <p>
              At <strong>SM DIGITAL STUDIO</strong>, we respect your privacy and are committed to protecting the personal information you share with us. We collect information only when voluntarily submitted through our website forms, quote requests, order checkouts, or WhatsApp inquiries.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li><strong>Contact Information:</strong> Full name, email address, WhatsApp/phone number, and business name.</li>
              <li><strong>Project Requirements:</strong> Scope briefs, wireframes, brand assets, datasets, and design preferences.</li>
              <li><strong>Payment Verification Details:</strong> Bank UTR / transaction reference number, transaction date, and payment confirmation screenshots (we do not store your bank account passwords, debit/credit card PINs, or UPI MPIN).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              <span>2. How We Use Your Data</span>
            </h2>
            <p>We process your data strictly for legitimate operational purposes:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Providing customized quotes, project estimations, and production timelines.</li>
              <li>Developing, designing, testing, and delivering your ordered digital assets (websites, dashboards, posters, video edits).</li>
              <li>Verifying bank transaction UTR references to generate invoices and confirm orders.</li>
              <li>Communicating milestone progress via email, WhatsApp, or phone.</li>
              <li>Providing post-delivery technical support and maintenance.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              <span>3. Data Protection & Confidentiality</span>
            </h2>
            <p>
              We treat all client data, business metrics, unpublished campaigns, and database records as strictly confidential. We do not sell, rent, or trade your personal or business data to any third-party advertisers. All data is transferred securely over encrypted HTTPS / SSL connections and stored in secure cloud database infrastructure.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>4. Your Rights & Data Deletion</span>
            </h2>
            <p>
              You have the right to request a copy of the personal information we hold about you, request corrections, or request complete deletion of your records after project completion by emailing us at{' '}
              <a href="mailto:sangamithran.s2008@gmail.com" className="text-blue-600 font-semibold hover:underline">
                sangamithran.s2008@gmail.com
              </a>.
            </p>
          </section>

          <section className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900">Contacting SM DIGITAL STUDIO</h3>
            <p className="text-xs text-slate-600">
              <strong>Studio Lead:</strong> Sangamithran S<br />
              <strong>Location:</strong> Chennai, Tamil Nadu, India<br />
              <strong>WhatsApp / Phone:</strong> +91 6385205126<br />
              <strong>Operating Hours:</strong> Monday – Saturday: 9:00 AM – 8:00 PM IST
            </p>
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
