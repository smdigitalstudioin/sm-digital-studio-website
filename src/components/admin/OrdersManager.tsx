import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingBag,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Filter,
  RefreshCw,
  Eye,
  FileText,
  CreditCard,
  QrCode,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  User,
  Phone,
  Mail,
  Calendar,
  Layers,
  ArrowRight,
  X,
  Check,
} from 'lucide-react';
import { OrderLifecycleStage, OrderStatusType } from '../../types';

export const LIFECYCLE_STAGES: OrderLifecycleStage[] = [
  'Inquiry',
  'Quote / Estimator',
  'Checkout',
  'Order Created',
  'Payment Pending',
  'Payment Verification',
  'Paid / Confirmed',
  'In Progress',
  'Client Review',
  'Revision',
  'Completed',
  'Final Files Delivered',
  'Post-Launch Support',
];

export const OrdersManager: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isProcessingAction, setIsProcessingAction] = useState(false);
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  const showNotify = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const getAuthToken = () => localStorage.getItem('sm_admin_token') || '';

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const token = getAuthToken();
      const res = await fetch('/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setOrders(Array.isArray(data) ? data : []);
      } else {
        showNotify(data.error || 'Failed to fetch orders', 'error');
      }
    } catch (e) {
      showNotify('Failed to fetch orders from database', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleVerifyPayment = async (orderId: string, action: 'verify' | 'reject', notes?: string) => {
    setIsProcessingAction(true);
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/admin/orders/${orderId}/verify-payment`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action, notes }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotify(
          action === 'verify'
            ? `Order #${orderId} payment verified! Moved to Paid / Confirmed.`
            : `Order #${orderId} payment proof rejected.`,
          action === 'verify' ? 'success' : 'error'
        );
        setShowRejectModal(false);
        setRejectionNotes('');
        await fetchOrders();
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => (prev ? { ...prev, status: data.status } : null));
        }
      } else {
        showNotify(data.error || 'Failed to verify payment', 'error');
      }
    } catch (e: any) {
      showNotify('Error verifying payment', 'error');
    } finally {
      setIsProcessingAction(false);
    }
  };

  const handleAdvanceStage = async (orderId: string, targetStage: OrderLifecycleStage) => {
    setIsProcessingAction(true);
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/admin/orders/${orderId}/lifecycle`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ stage: targetStage }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showNotify(`Order stage transitioned to: ${targetStage}`);
        await fetchOrders();
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => (prev ? { ...prev, status: targetStage } : null));
        }
      } else {
        showNotify(data.error || 'Failed to transition stage', 'error');
      }
    } catch (e: any) {
      showNotify('Error transitioning lifecycle stage', 'error');
    } finally {
      setIsProcessingAction(false);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (o.utrNumber && o.utrNumber.toLowerCase().includes(searchQuery.toLowerCase())) ||
      o.planTitle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = stageFilter === 'all' || o.status === stageFilter;
    return matchesSearch && matchesStage;
  });

  const getStageColor = (status: string) => {
    if (status === 'Payment Verification') return 'bg-amber-100 text-amber-900 border-amber-300';
    if (status === 'Paid / Confirmed' || status === 'Completed') return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    if (status === 'In Progress' || status === 'Final Files Delivered') return 'bg-blue-100 text-blue-900 border-blue-300';
    if (status === 'Client Review' || status === 'Revision') return 'bg-purple-100 text-purple-900 border-purple-300';
    return 'bg-slate-100 text-slate-800 border-slate-300';
  };

  return (
    <div className="space-y-6">
      {notification && (
        <div
          className={`p-4 rounded-2xl text-xs font-bold font-mono border shadow-lg flex items-center justify-between ${
            notification.type === 'success'
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
              : 'bg-rose-50 text-rose-900 border-rose-200'
          }`}
        >
          <span>{notification.message}</span>
          <button onClick={() => setNotification(null)} className="font-bold">✕</button>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Orders & 13-Stage Production Lifecycle
            </h2>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm">
            Live database sync with UPI dynamic payment verification and strict UTR ledger validation.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={isLoading}
          className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-blue-600' : ''}`} />
          <span>Refresh Orders</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by order ID, client name, email, or UPI UTR number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Stages</option>
            {LIFECYCLE_STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Orders List Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-extrabold uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Client</th>
                <th className="py-3.5 px-4">Package / Category</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Current Stage</th>
                <th className="py-3.5 px-4">Payment UTR</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400">
                    <ShoppingBag className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-sm font-semibold">No orders recorded in database</p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr
                    key={ord.id}
                    className={`hover:bg-blue-50/40 transition-colors ${
                      ord.status === 'Payment Verification' ? 'bg-amber-50/30' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {ord.id}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{ord.customerName}</div>
                      <div className="text-[11px] text-slate-400">{ord.email}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-800">{ord.planTitle}</div>
                      <span className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                        {ord.category} • {ord.tier}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-extrabold text-slate-900">
                      {ord.totalAmount}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border whitespace-nowrap ${getStageColor(
                          ord.status
                        )}`}
                      >
                        {ord.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono">
                      {ord.utrNumber ? (
                        <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                          <QrCode className="w-3.5 h-3.5 text-blue-600" />
                          <span>{ord.utrNumber}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Pending UTR</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors cursor-pointer inline-flex items-center gap-1 shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect & Manage</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Order Modal Drawer */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-mono font-extrabold uppercase text-blue-600">
                  // ORDER DETAILS • {selectedOrder.id}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">{selectedOrder.planTitle}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* SAFE PAYMENT VERIFICATION CARD */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
                  <ShieldCheck className="w-5 h-5 text-blue-600" />
                  <span>Payment Proof & UTR Transaction Verification</span>
                </div>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">
                  Target Amount: {selectedOrder.totalAmount}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase">Client Entered UTR:</span>
                  <span className="text-sm font-extrabold text-slate-900">
                    {selectedOrder.utrNumber || 'No UTR submitted yet'}
                  </span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase">Receiving Studio UPI:</span>
                  <span className="text-xs font-bold text-slate-900">Sangamithran.s2008@oksbi</span>
                </div>
              </div>

              {selectedOrder.screenshotUrl && (
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-700">Uploaded Payment Screenshot:</span>
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedOrder.screenshotUrl}
                      alt="Proof"
                      className="w-24 h-24 object-cover rounded-xl border border-slate-200 bg-black shadow-sm"
                    />
                    <a
                      href={selectedOrder.screenshotUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-blue-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Open Full Size Proof</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2 font-sans">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Strict Verification Rule:</strong> Verify the transaction against your bank statement before marking as paid. Do not rely solely on screenshot uploads.
                </span>
              </div>

              {/* Verify Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => handleVerifyPayment(selectedOrder.id, 'verify')}
                  disabled={isProcessingAction}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer disabled:opacity-50"
                >
                  <Check className="w-4 h-4" />
                  <span>Verify & Mark as Paid</span>
                </button>

                <button
                  onClick={() => setShowRejectModal(true)}
                  disabled={isProcessingAction}
                  className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 cursor-pointer disabled:opacity-50"
                >
                  Reject Payment Proof
                </button>
              </div>
            </div>

            {/* 13-STAGE ORDER LIFECYCLE CONTROLS */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-600" />
                  <span>13-Stage Production Lifecycle Progression</span>
                </span>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  Current: {selectedOrder.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LIFECYCLE_STAGES.map((stage, idx) => {
                  const isCurrent = selectedOrder.status === stage;
                  return (
                    <button
                      key={stage}
                      onClick={() => handleAdvanceStage(selectedOrder.id, stage)}
                      disabled={isProcessingAction}
                      className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md font-bold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50'
                      }`}
                    >
                      <div className="text-[10px] opacity-70 font-mono">Step {idx + 1}</div>
                      <div className="truncate">{stage}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Client and Requirement details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Customer Information</span>
                <p className="flex items-center gap-1.5 text-slate-600">
                  <User className="w-3.5 h-3.5 text-slate-400" /> {selectedOrder.customerName}
                </p>
                <p className="flex items-center gap-1.5 text-slate-600">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedOrder.email}
                </p>
                <p className="flex items-center gap-1.5 text-slate-600">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {selectedOrder.phone || '—'}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Project Requirements</span>
                <p className="text-slate-600 leading-relaxed max-h-24 overflow-y-auto">
                  {selectedOrder.notes || 'No custom notes provided.'}
                </p>
                <p className="text-slate-500 font-mono text-[11px]">
                  <strong>Deadline:</strong> {selectedOrder.deadline || 'Standard'}
                </p>
              </div>
            </div>

            {/* Rejection Modal */}
            {showRejectModal && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-3">
                <span className="text-xs font-bold text-rose-900">Reason for Rejecting Payment Proof:</span>
                <textarea
                  value={rejectionNotes}
                  onChange={(e) => setRejectionNotes(e.target.value)}
                  placeholder="e.g. UTR number not found in bank statement, amount mismatch..."
                  className="w-full p-2.5 text-xs bg-white rounded-xl border border-rose-300 text-slate-900 focus:outline-none"
                  rows={2}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleVerifyPayment(selectedOrder.id, 'reject', rejectionNotes)}
                    className="px-3.5 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Confirm Rejection
                  </button>
                  <button
                    onClick={() => setShowRejectModal(false)}
                    className="px-3.5 py-2 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
