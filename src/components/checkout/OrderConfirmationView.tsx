import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  Clock,
  MessageSquare,
  Mail,
  Phone,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { OrderRecord } from '../../types';

interface OrderConfirmationViewProps {
  completedOrder: OrderRecord;
  onOpenInvoice: () => void;
}

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  completedOrder,
  onOpenInvoice,
}) => {
  const currencySymbol = completedOrder.currency === 'INR' ? '₹' : '$';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto bg-[#0B1224]/90 border border-emerald-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md space-y-8"
    >
      {/* 1. Order Confirmed Header */}
      <div className="text-center space-y-3">
        <div className="w-20 h-20 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/30 font-mono">
          // ORDER CONFIRMED ✅
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
          Order Confirmed, {completedOrder.customer.fullName}!
        </h2>
        <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
          Your project has been confirmed and assigned to our core engineering sprint team.
        </p>
      </div>

      {/* 2. Structured Details Card: Order ID, Service, Package, Amount Paid, Remaining Balance, Estimated delivery, Project status */}
      <div className="bg-[#050B18] p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-slate-800">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase">Order ID</span>
            <p className="text-base font-bold font-mono text-sky-400 select-all">{completedOrder.id}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase">Project Status</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase bg-sky-500/10 text-sky-400 border border-sky-500/30">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              {completedOrder.status.replace(/_/g, ' ')}
            </span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase">Amount Paid</span>
            <p className="text-base font-extrabold font-mono text-emerald-400">
              {currencySymbol}{(completedOrder.amountPaid || completedOrder.totalAmount).toLocaleString()}
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase">Remaining Balance</span>
            <p className="text-base font-extrabold font-mono text-amber-400">
              {currencySymbol}{(completedOrder.remainingBalance ?? 0).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="space-y-1">
            <span className="text-slate-500 uppercase">Service & Deliverable:</span>
            <p className="text-white font-semibold text-sm">{completedOrder.serviceTitle}</p>
          </div>
          <div className="space-y-1">
            <span className="text-slate-500 uppercase">Package Tier & Structure:</span>
            <p className="text-white font-semibold text-sm">
              {completedOrder.tier} Tier ({completedOrder.paymentStructure === 'advance_50' ? '50% Advance Milestone' : '100% Upfront Paid'})
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-slate-500 uppercase">Estimated Delivery:</span>
            <p className="text-white font-semibold text-sm">{completedOrder.estimatedDelivery || '5-7 Business Days'}</p>
          </div>
          <div className="space-y-1">
            <span className="text-slate-500 uppercase">Company & Invoice Billing:</span>
            <p className="text-white font-semibold text-sm">
              {completedOrder.customer.companyName || completedOrder.customer.fullName}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Support / Contact Information Cards */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono text-slate-400 uppercase font-semibold text-center">
          Dedicated Studio Support & Instant Contact Channels
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* WhatsApp Direct */}
          <a
            href={`https://wa.me/919876543210?text=${encodeURIComponent(
              `Hello SM Digital Studio, I just placed Order #${completedOrder.id} for ${completedOrder.serviceTitle}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-400 block group-hover:text-emerald-300">
                WhatsApp Support
              </span>
              <span className="text-[11px] text-slate-400 font-mono">+91 98765 43210</span>
            </div>
          </a>

          {/* Email Support */}
          <a
            href={`mailto:support@smdigitalstudio.com?subject=Order%20${completedOrder.id}%20Query`}
            className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 transition-all flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-500 text-white flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-sky-400 block group-hover:text-sky-300">
                Email Engineering
              </span>
              <span className="text-[11px] text-slate-400 font-mono">support@smdigital.com</span>
            </div>
          </a>

          {/* Direct Phone Hotline */}
          <a
            href="tel:+919876543210"
            className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-all flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-400 block group-hover:text-amber-300">
                Direct Hotline
              </span>
              <span className="text-[11px] text-slate-400 font-mono">1800-STUDIO-PRO</span>
            </div>
          </a>
        </div>
      </div>

      {/* 4. Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
        <button
          id="btn-view-receipt"
          onClick={onOpenInvoice}
          className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>View & Download Invoice</span>
        </button>

        <Link
          id="btn-track-order-link"
          to={`/track-order?id=${completedOrder.id}&email=${encodeURIComponent(completedOrder.customer.email)}`}
          className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider border border-slate-700 flex items-center justify-center gap-2 transition-colors"
        >
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Track Live Progress & Milestones</span>
        </Link>
      </div>
    </motion.div>
  );
};
