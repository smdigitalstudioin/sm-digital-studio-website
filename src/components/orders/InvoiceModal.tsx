import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  Download,
  CheckCircle2,
  Building,
  Mail,
  Phone,
  Globe,
  ShieldCheck,
  CreditCard,
  QrCode,
  Landmark,
  Wallet,
} from 'lucide-react';
import { OrderRecord } from '../../types';

interface InvoiceModalProps {
  order: OrderRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, isOpen, onClose }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !order) return null;

  const handlePrint = () => {
    window.print();
  };

  const isPaid = order.payment.status === 'paid';
  const currencySymbol = order.currency === 'INR' ? '₹' : '$';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#080E1E] border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#050B18] border-b border-slate-800 text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold font-heading text-white">Official Invoice & Receipt</h3>
                <p className="text-xs text-slate-400 font-mono">Invoice #{order.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-print-invoice"
                onClick={handlePrint}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-sky-400" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>
              <button
                id="btn-close-invoice"
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Invoice Body */}
          <div
            ref={invoiceRef}
            className="p-6 sm:p-10 text-slate-200 print:bg-white print:text-black print:p-0 space-y-8"
          >
            {/* Top Branding & Invoice Info */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-800">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-extrabold font-heading text-lg shadow-lg shadow-sky-500/20">
                    SM
                  </div>
                  <div>
                    <span className="text-lg font-extrabold font-heading tracking-wider text-white">
                      SM DIGITAL STUDIO
                    </span>
                    <p className="text-[10px] text-amber-400 font-mono uppercase tracking-widest">
                      Design • Develop • Analyze
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  Tech Innovation Hub, Suite 400<br />
                  Global Cyber City, India<br />
                  contact@smdigitalstudio.com
                </p>
              </div>

              <div className="sm:text-right space-y-1.5 font-mono">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border ${
                  isPaid
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }">
                  {isPaid ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>PAYMENT VERIFIED • PAID</span>
                    </>
                  ) : (
                    <span>PAYMENT PENDING VERIFICATION</span>
                  )}
                </div>

                <p className="text-xs text-slate-400">
                  <span className="text-slate-500">Invoice ID:</span>{' '}
                  <strong className="text-white">{order.id}</strong>
                </p>
                <p className="text-xs text-slate-400">
                  <span className="text-slate-500">Invoice Date:</span>{' '}
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
                {order.payment.paidAt && (
                  <p className="text-xs text-slate-400">
                    <span className="text-slate-500">Paid On:</span>{' '}
                    {new Date(order.payment.paidAt).toLocaleString('en-US', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                )}
                <p className="text-xs text-slate-400">
                  <span className="text-slate-500">Currency:</span>{' '}
                  <span className="text-amber-400 font-bold">{order.currency}</span>
                </p>
              </div>
            </div>

            {/* Billed To & Project Requirements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-slate-800 text-xs">
              <div className="space-y-2 bg-[#050B18] p-4 rounded-2xl border border-slate-800/80">
                <span className="text-amber-400 font-bold uppercase tracking-wider font-mono text-[11px]">
                  // BILLED TO (CLIENT)
                </span>
                <p className="text-sm font-bold text-white">{order.customer.fullName}</p>
                {order.customer.companyName && (
                  <p className="text-slate-300 font-medium">{order.customer.companyName}</p>
                )}
                <p className="text-slate-400">{order.customer.email}</p>
                <p className="text-slate-400">{order.customer.phone}</p>
                {order.customer.address && (
                  <p className="text-slate-400">
                    {order.customer.address}
                    {order.customer.city ? `, ${order.customer.city}` : ''}
                    {order.customer.state ? `, ${order.customer.state}` : ''}
                    {order.customer.country ? `, ${order.customer.country}` : ''}
                    {order.customer.postalCode ? ` - ${order.customer.postalCode}` : ''}
                  </p>
                )}
              </div>

              <div className="space-y-2 bg-[#050B18] p-4 rounded-2xl border border-slate-800/80">
                <span className="text-sky-400 font-bold uppercase tracking-wider font-mono text-[11px]">
                  // PAYMENT & GATEWAY VERIFICATION
                </span>
                <div className="space-y-1.5">
                  <p className="text-slate-400 flex items-center gap-2">
                    <span className="text-slate-500">Method:</span>
                    <span className="font-semibold text-white uppercase flex items-center gap-1.5">
                      {order.payment.method === 'upi' && <QrCode className="w-3.5 h-3.5 text-sky-400" />}
                      {order.payment.method === 'card' && <CreditCard className="w-3.5 h-3.5 text-amber-400" />}
                      {order.payment.method === 'netbanking' && <Landmark className="w-3.5 h-3.5 text-blue-400" />}
                      {order.payment.method === 'wallet' && <Wallet className="w-3.5 h-3.5 text-purple-400" />}
                      {order.payment.method.replace('_', ' ')}
                    </span>
                  </p>
                  {order.payment.transactionId && (
                    <p className="text-slate-400 font-mono truncate">
                      <span className="text-slate-500">Txn Ref:</span>{' '}
                      <span className="text-white select-all">{order.payment.transactionId}</span>
                    </p>
                  )}
                  {order.payment.upiVpa && (
                    <p className="text-slate-400 font-mono">
                      <span className="text-slate-500">UPI VPA:</span> {order.payment.upiVpa}
                    </p>
                  )}
                  {order.payment.cardLast4 && (
                    <p className="text-slate-400 font-mono">
                      <span className="text-slate-500">Card:</span> {order.payment.cardBrand || 'Card'} ending in •••• {order.payment.cardLast4}
                    </p>
                  )}
                  {order.payment.bankReference && (
                    <p className="text-slate-400 font-mono">
                      <span className="text-slate-500">Bank Ref/UTR:</span> {order.payment.bankReference}
                    </p>
                  )}
                  <p className="text-slate-400">
                    <span className="text-slate-500">Est. Handover:</span>{' '}
                    <span className="text-white font-medium">{order.estimatedDelivery || '7 Business Days'}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 font-mono uppercase tracking-wider">
                    <th className="py-3 px-4 rounded-l-xl">Description & Deliverables</th>
                    <th className="py-3 px-4">Tier / Category</th>
                    <th className="py-3 px-4 text-center">Qty</th>
                    <th className="py-3 px-4 text-right">Unit Price</th>
                    <th className="py-3 px-4 text-right rounded-r-xl">Total Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-sans">
                  <tr>
                    <td className="py-4 px-4">
                      <div className="font-bold text-white text-sm">{order.serviceTitle}</div>
                      <div className="text-slate-400 text-xs mt-0.5">{order.requirements.projectTitle || order.serviceTitle}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <span className="px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/20 text-sky-400 font-mono text-[11px]">
                        {order.tier || 'Standard'} • {order.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center font-mono text-white font-semibold">
                      {order.quantity}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-slate-300">
                      {currencySymbol}{order.basePrice.toLocaleString()}
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-bold text-white">
                      {currencySymbol}{(order.basePrice * order.quantity).toLocaleString()}
                    </td>
                  </tr>

                  {/* Add-ons List */}
                  {order.addOns?.map((addon, index) => (
                    <tr key={index} className="bg-slate-900/30">
                      <td className="py-3 px-4 pl-8 text-slate-300">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                          <span>Add-On: {addon.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-400 text-[11px] font-mono">Premium Enhancement</td>
                      <td className="py-3 px-4 text-center font-mono text-slate-400">1</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-300">
                        {currencySymbol}{addon.price}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-slate-200">
                        {currencySymbol}{addon.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Calculations Summary */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 pt-4">
              <div className="space-y-2 text-xs text-slate-400 max-w-sm">
                <p className="font-semibold text-white">Terms & Deliverables Conditions:</p>
                <p className="leading-relaxed">
                  All digital deliverables include standard revisions and 30-day technical support. 100% intellectual property transfers upon completed final handover.
                </p>
              </div>

              <div className="w-full sm:w-72 space-y-2.5 font-mono text-xs bg-[#050B18] p-4 rounded-2xl border border-slate-800">
                <div className="flex justify-between text-slate-400">
                  <span>Gross Subtotal:</span>
                  <span className="text-white font-semibold">{currencySymbol}{order.subtotal.toFixed(2)}</span>
                </div>

                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Discount ({order.discountCode || 'Promo'}):</span>
                    <span>-{currencySymbol}{order.discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-700 flex justify-between items-center text-sm font-bold">
                  <span className="text-white">Total Amount:</span>
                  <span className="text-amber-400 text-base font-extrabold">{currencySymbol}{order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Footer Signoff */}
            <div className="pt-6 border-t border-slate-800 text-center text-[11px] text-slate-500 font-mono">
              <p>Generated electronically by SM DIGITAL STUDIO Verification Engine • Authorized Digital Invoice</p>
              <p className="mt-1">For support inquiries regarding this order, contact: billing@smdigitalstudio.com</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
