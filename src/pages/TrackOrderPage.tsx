import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  ShieldCheck,
  Building2,
  Calendar,
  Layers,
  ArrowRight,
  MessageSquare,
  RefreshCw,
  ExternalLink,
  Code2,
  Palette,
  Sparkles,
  QrCode,
} from 'lucide-react';
import { OrderRecord, OrderStatusType, OrderLifecycleStage } from '../types';
import { InvoiceModal } from '../components/orders/InvoiceModal';

const ORDER_LIFECYCLE_STAGES: {
  title: OrderLifecycleStage;
  desc: string;
}[] = [
  { title: 'Inquiry', desc: 'Initial inquiry submitted & logged.' },
  { title: 'Quote / Estimator', desc: 'Custom project quote formulated.' },
  { title: 'Checkout', desc: 'Package and scope selected.' },
  { title: 'Order Created', desc: 'Order ID registered in studio queue.' },
  { title: 'Payment Pending', desc: 'Awaiting UPI / Bank transaction.' },
  { title: 'Payment Verification', desc: 'UTR number & transaction being audited.' },
  { title: 'Paid / Confirmed', desc: 'Payment verified & engineer assigned.' },
  { title: 'In Progress', desc: 'Active design, code, and video production.' },
  { title: 'Client Review', desc: 'Staging preview shared for feedback.' },
  { title: 'Revision', desc: 'Iterative adjustments based on review.' },
  { title: 'Completed', desc: 'Deliverables finalized & QA approved.' },
  { title: 'Final Files Delivered', desc: 'Source files & live assets handed over.' },
  { title: 'Post-Launch Support', desc: 'Active maintenance & client assistance.' },
];

export const TrackOrderPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const [orderIdInput, setOrderIdInput] = useState(searchParams.get('id') || '');
  const [isLoading, setIsLoading] = useState(false);
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      handleTrack(id);
    }
  }, [searchParams]);

  const handleTrack = async (idToSearch?: string) => {
    const targetId = idToSearch || orderIdInput;

    if (!targetId.trim()) {
      setError('Please enter your Order Reference ID (e.g. SMD-2026-84912).');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: targetId.trim(),
        }),
      });

      const data = await res.json();
      if (data.success && data.order) {
        setOrder(data.order);
        setError(null);
      } else {
        setOrder(null);
        setError(data.error || 'No matching order found in the studio database.');
      }
    } catch (err: any) {
      setError('Failed to query order tracking. Please check your connection.');
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getStageIndex = (status: string) => {
    const index = ORDER_LIFECYCLE_STAGES.findIndex(
      (s) => s.title.toLowerCase() === status.toLowerCase()
    );
    if (index !== -1) return index;

    // Fallbacks for legacy status values
    if (status.includes('paid')) return 6;
    if (status.includes('in_progress') || status.includes('development')) return 7;
    if (status.includes('review')) return 8;
    if (status.includes('revision')) return 9;
    if (status.includes('completed') || status.includes('delivered')) return 10;
    return 3;
  };

  const currentStageIndex = order ? getStageIndex(order.orderStatus) : 0;

  return (
    <div className="pt-28 pb-20 bg-slate-50 min-h-screen text-slate-900 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider border border-blue-200 font-mono">
            // LIVE PRODUCTION TELEMETRY
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 tracking-tight">
            Track Studio Order
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Monitor real-time progress across our 13-stage verified engineering and design workflow.
          </p>
        </div>

        {/* Search Box */}
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleTrack();
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-700 uppercase font-bold flex items-center justify-between">
                <span>Order Reference ID</span>
                <span className="text-[11px] text-slate-400 font-normal">Format: SMD-2026-XXXXX</span>
              </label>
              <div className="relative">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. SMD-2026-84912"
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 font-mono focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
                />
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Connecting to Database...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Track Production Status</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Details & 13-Stage Stepper */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8"
          >
            {/* Top Order Metadata Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <span className="text-xs font-mono font-bold text-blue-600 uppercase">
                  Verified Production Order
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 font-heading">
                  {order.serviceTitle}
                </h2>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500 font-mono">
                  <span className="font-bold text-slate-800">ID: {order.id}</span>
                  <span>•</span>
                  <span>Category: {order.category}</span>
                  <span>•</span>
                  <span>Amount: ₹{order.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold font-mono">
                  Stage: {order.orderStatus}
                </span>
              </div>
            </div>

            {/* 13-STAGE INTERACTIVE LIFECYCLE STEPPER */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>13-Stage Production Progress</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {ORDER_LIFECYCLE_STAGES.map((stg, index) => {
                  const isPast = index < currentStageIndex;
                  const isCurrent = index === currentStageIndex;

                  return (
                    <div
                      key={stg.title}
                      className={`p-3.5 rounded-2xl border transition-all ${
                        isCurrent
                          ? 'bg-blue-50 border-blue-500 shadow-sm ring-1 ring-blue-500'
                          : isPast
                          ? 'bg-slate-50 border-slate-200 opacity-90'
                          : 'bg-white border-slate-100 opacity-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-6 h-6 rounded-full text-xs font-bold font-mono flex items-center justify-center shrink-0 ${
                            isCurrent
                              ? 'bg-blue-600 text-white'
                              : isPast
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {isPast ? '✓' : index + 1}
                        </div>
                        <span
                          className={`text-xs font-bold truncate ${
                            isCurrent ? 'text-blue-900' : isPast ? 'text-slate-800' : 'text-slate-500'
                          }`}
                        >
                          {stg.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 pl-8 leading-snug">
                        {stg.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment & UTR Summary */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Payment & Transaction Verification</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-slate-700">
                <div>
                  <span className="text-slate-400 block text-[10px]">Payment Method:</span>
                  <span className="font-bold">Official UPI (Sangamithran.s2008@oksbi)</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px]">UTR / Ref Number:</span>
                  <span className="font-bold">{order.payment?.bankReference || 'Audited in Ledger'}</span>
                </div>
              </div>
            </div>

            {/* Back Button */}
            <div className="pt-4 flex justify-between items-center text-xs">
              <Link to="/pricing" className="text-blue-600 font-bold hover:underline">
                ← Explore Other Packages
              </Link>
              <Link to="/contact" className="text-slate-600 hover:text-blue-600 font-semibold">
                Need Help? Contact Studio Support
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
