import React from 'react';
import { FileText, CheckCircle2, AlertTriangle, ShieldCheck, Scale, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // LEGAL AGREEMENT
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 text-sm">
            Effective Date: February 2026 • SM DIGITAL STUDIO (Tamil Nadu, India)
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 text-sm leading-relaxed text-slate-700">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-blue-600" />
              <span>1. Agreement & Acceptance of Terms</span>
            </h2>
            <p>
              By accessing our website, placing an order, submitting a quote request, or engaging in digital services with <strong>SM DIGITAL STUDIO</strong>, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <span>2. Services & Project Scope</span>
            </h2>
            <p>
              SM DIGITAL STUDIO provides bespoke digital solutions across four core disciplines:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li><strong>Website Development:</strong> Landing pages, business websites, portfolio portals, web applications.</li>
              <li><strong>Dashboard & Analytics:</strong> Microsoft Excel automated models, Power BI executive reports, Tableau analytics.</li>
              <li><strong>Graphic & Poster Design:</strong> Marketing posters, event creatives, social media suites, promotional flyers.</li>
              <li><strong>Video Editing:</strong> Instagram Reels/Shorts, commercial brand promos, YouTube video editing, motion graphics.</li>
            </ul>
            <p>
              All work is executed strictly within the documented scope and tier deliverables agreed upon during checkout or quote acceptance. Additional scope items requested during development will be quoted separately as add-ons.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>3. Payment Terms & Milestones</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-slate-600">
              <li>
                <strong>Custom Projects:</strong> 50% advance deposit required before sprint kickoff. The remaining 50% balance is payable upon staging approval, prior to master source code delivery or domain DNS switch.
              </li>
              <li>
                <strong>Fixed Creative Packages (Small Posters/Reels):</strong> 100% upfront payment upon checkout.
              </li>
              <li>
                <strong>No Hidden Charges:</strong> All prices displayed in INR (₹) represent transparent studio rates. Any third-party costs (domain registration, premium paid fonts, paid APIs) are clarified in advance.
              </li>
              <li>
                <strong>Transaction Verification:</strong> Orders are verified against the bank statement using the client-provided 12-digit UTR transaction reference number.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-blue-600" />
              <span>4. Revision Policy</span>
            </h2>
            <p>
              Each pricing package includes a specified number of revision rounds (e.g. 1 to 3 rounds). Revisions include layout adjustments, color tuning, typography tweaks, and content changes within the original project brief. Revisions that fundamentally alter the approved project scope or require a complete redesign will be quoted as an add-on.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span>5. Intellectual Property & Ownership</span>
            </h2>
            <p>
              Upon 100% full payment settlement, all commercial intellectual property rights, final exported assets, and developed source files are transferred to the client. SM DIGITAL STUDIO retains the right to display the completed work in our public portfolio and case studies unless a strict Non-Disclosure Agreement (NDA) is executed beforehand.
            </p>
          </section>

          <section className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900">Jurisdiction & Governing Law</h3>
            <p className="text-xs text-slate-600">
              These terms are governed by and construed in accordance with the laws of the Republic of India. Any legal disputes arising shall be subject to the exclusive jurisdiction of the competent courts in Tamil Nadu, India.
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
