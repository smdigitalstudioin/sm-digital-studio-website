import React from 'react';
import { RotateCcw, AlertCircle, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // CLIENT ASSURANCE
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Refund & Cancellation Policy
          </h1>
          <p className="text-slate-500 text-sm">
            Fair & Transparent Policy • SM DIGITAL STUDIO (Tamil Nadu, India)
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-blue-600" />
              <span>1. Digital Services Nature & Cancellation</span>
            </h2>
            <p>
              Due to the custom, labor-intensive nature of digital design, software engineering, dashboard modeling, and video production, our refund terms are structured as follows:
            </p>
          </section>

          <section className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Full Refund (100%) Eligibility</span>
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                If you cancel your order within <strong>24 hours of payment</strong> AND work has not yet commenced on your project wireframes, code repository, or design mockups, you are eligible for a 100% full refund minus any nominal payment processing charges.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Partial Refund During Active Sprints</span>
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                If cancellation is requested after work has started (e.g. wireframes drafted or initial design concepts presented), the 50% advance deposit is retained to cover allocated studio hours and labor. Any unspent balance for unfinished milestones will not be billed.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Completed & Delivered Projects</span>
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Once final source files, master videos, dashboard workbooks, or live web production codes are delivered and accepted, refunds cannot be issued. However, we guarantee that all included revision rounds will be honored to ensure your complete satisfaction.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600" />
              <span>2. How to Request a Refund or Cancellation</span>
            </h2>
            <p>
              To submit a cancellation or refund request, please email{' '}
              <a href="mailto:sangamithran.s2008@gmail.com" className="text-blue-600 font-semibold hover:underline">
                sangamithran.s2008@gmail.com
              </a>{' '}
              or message us on WhatsApp (+91 6385205126) with your <strong>Order Reference ID</strong> and reason. Approved refunds are processed directly back to the originating UPI ID / bank account within 3–5 working business days.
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
