import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CustomerInfoStepProps {
  customer: {
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    address?: string;
    country?: string;
    postalCode?: string;
  };
  setCustomer: React.Dispatch<React.SetStateAction<any>>;
  onBack: () => void;
  onNext: () => void;
  stepNumber?: string;
  stepLabel?: string;
  stepTitle?: string;
  stepSubtitle?: string;
}

export const CustomerInfoStep: React.FC<CustomerInfoStepProps> = ({
  customer,
  setCustomer,
  onBack,
  onNext,
  stepNumber = '3',
  stepLabel = 'Customer',
  stepTitle = 'Client & Business Information',
  stepSubtitle = 'Please provide your official contact details and business registration info.',
}) => {
  const isFormValid =
    customer.fullName.trim() !== '' &&
    customer.companyName.trim() !== '' &&
    customer.email.trim() !== '' &&
    customer.phone.trim() !== '' &&
    customer.city.trim() !== '' &&
    customer.state.trim() !== '';

  return (
    <div className="bg-[#0B1224]/90 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-6">
      <div className="space-y-1">
        <span className="text-sky-400 font-mono text-xs font-bold uppercase tracking-wider">
          // STEP {stepNumber} OF 5 • {stepLabel.toUpperCase()}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
          {stepTitle}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm">
          {stepSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name * */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>Full Name *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Vikram Malhotra"
            value={customer.fullName}
            onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        {/* Business / Company Name * */}
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>Business / Company Name *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Nexa Digital Labs Pvt Ltd / Solo Brand"
            value={customer.companyName}
            onChange={(e) => setCustomer({ ...customer, companyName: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        {/* Email * */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>Official Email *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="email"
            required
            placeholder="contact@company.com"
            value={customer.email}
            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        {/* WhatsApp / Phone Number * */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>WhatsApp / Phone Number *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={customer.phone}
            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        {/* City * */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>City *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Mumbai / Bengaluru / Delhi"
            value={customer.city}
            onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>

        {/* State * */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold flex items-center justify-between">
            <span>State *</span>
            <span className="text-[10px] text-sky-400">Required</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Maharashtra / Karnataka"
            value={customer.state}
            onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800 cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          disabled={!isFormValid}
          onClick={onNext}
          className="flex-grow py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-sky-500/25 transition-all cursor-pointer"
        >
          <span>Proceed to Project Details & Requirements</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
