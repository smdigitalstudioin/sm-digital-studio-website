import React from 'react';
import { FileText, Tag, Trash2, RefreshCw, AlertCircle, Zap, ShieldCheck } from 'lucide-react';
import { OrderAddOnItem, PaymentStructureType } from '../../types';

interface OrderSummarySidebarProps {
  serviceTitle: string;
  selectedTier: string;
  selectedCategory: string;
  quantity: number;
  basePrice: number;
  selectedAddOns: OrderAddOnItem[];
  getAddonPrice: (item: OrderAddOnItem) => number;
  subtotal: number;
  appliedCoupon: {
    code: string;
    discountAmount: number;
    description?: string;
  } | null;
  taxAmount?: number;
  totalAmount: number;
  amountDueNow: number;
  balanceDueOnDelivery: number;
  paymentStructure: PaymentStructureType;
  currency: 'INR' | 'USD';
  setCurrency: (c: 'INR' | 'USD') => void;
  currencySymbol: string;
  couponCode: string;
  setCouponCode: (c: string) => void;
  handleApplyCoupon: () => void;
  removeCoupon: () => void;
  isValidatingCoupon: boolean;
  couponError: string | null;
}

export const OrderSummarySidebar: React.FC<OrderSummarySidebarProps> = ({
  serviceTitle,
  selectedTier,
  selectedCategory,
  quantity,
  basePrice,
  selectedAddOns,
  getAddonPrice,
  subtotal,
  appliedCoupon,
  taxAmount,
  totalAmount,
  amountDueNow,
  balanceDueOnDelivery,
  paymentStructure,
  currency,
  setCurrency,
  currencySymbol,
  couponCode,
  setCouponCode,
  handleApplyCoupon,
  removeCoupon,
  isValidatingCoupon,
  couponError,
}) => {
  return (
    <div className="bg-[#0B1224]/90 border border-slate-800/90 rounded-3xl p-6 shadow-xl backdrop-blur-md space-y-6 sticky top-28">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-amber-400" />
          <h3 className="font-bold font-heading text-white text-base">Order Summary</h3>
        </div>

        {/* Currency Toggle */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
          <button
            type="button"
            onClick={() => setCurrency('INR')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
              currency === 'INR' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            INR (₹)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('USD')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
              currency === 'USD' ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($)
          </button>
        </div>
      </div>

      {/* Selected Item Breakdown */}
      <div className="space-y-3 text-xs">
        <div className="flex justify-between items-start">
          <div>
            <span className="font-bold text-white text-sm block">{serviceTitle}</span>
            <span className="text-slate-400 text-[11px] font-mono">
              Package: {selectedTier} • Category: {selectedCategory} (Qty: {quantity})
            </span>
          </div>
          <span className="font-mono font-bold text-white">
            {currencySymbol}{(basePrice * quantity).toLocaleString()}
          </span>
        </div>

        {/* Add-ons List */}
        {selectedAddOns.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-800/60">
            <span className="text-[10px] font-mono uppercase text-slate-500">Selected Add-Ons:</span>
            {selectedAddOns.map((addon) => (
              <div key={addon.id} className="flex justify-between text-slate-300 pl-2">
                <span className="truncate pr-2">• {addon.name}</span>
                <span className="font-mono text-amber-400 shrink-0">
                  +{currencySymbol}{getAddonPrice(addon).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Coupon Code Input */}
      <div className="space-y-2 pt-4 border-t border-slate-800">
        <label className="text-[11px] font-mono text-slate-400 uppercase font-semibold flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-amber-400" />
          <span>Promo / Coupon Code</span>
        </label>

        {appliedCoupon ? (
          <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs">
            <div>
              <span className="font-bold">{appliedCoupon.code}</span>
              <p className="text-[10px] text-slate-400">{appliedCoupon.description || 'Coupon applied'}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">-{currencySymbol}{appliedCoupon.discountAmount}</span>
              <button
                type="button"
                onClick={removeCoupon}
                className="p-1 rounded-lg text-slate-400 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. WELCOME10, LAUNCH25"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              className="flex-grow px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white font-mono uppercase focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              disabled={isValidatingCoupon || !couponCode.trim()}
              onClick={handleApplyCoupon}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-mono font-bold uppercase transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isValidatingCoupon ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : 'Apply'}
            </button>
          </div>
        )}

        {couponError && (
          <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {couponError}
          </p>
        )}
      </div>

      {/* Itemized Calculation Summary */}
      <div className="space-y-2.5 pt-4 border-t border-slate-800 font-mono text-xs text-slate-400">
        <div className="flex justify-between">
          <span>Base Price:</span>
          <span className="text-white">{currencySymbol}{(basePrice * quantity).toLocaleString()}</span>
        </div>

        {selectedAddOns.length > 0 && (
          <div className="flex justify-between">
            <span>Add-ons Total:</span>
            <span className="text-white">
              +{currencySymbol}{selectedAddOns.reduce((s, a) => s + getAddonPrice(a), 0).toLocaleString()}
            </span>
          </div>
        )}

        {appliedCoupon && (
          <div className="flex justify-between text-emerald-400 font-semibold">
            <span>Discount ({appliedCoupon.code}):</span>
            <span>-{currencySymbol}{appliedCoupon.discountAmount.toLocaleString()}</span>
          </div>
        )}

        <div className="pt-3 border-t border-slate-700 flex justify-between items-center text-sm font-bold">
          <span className="text-white">Total Project Cost:</span>
          <span className="text-amber-400 text-base font-extrabold">{currencySymbol}{totalAmount.toLocaleString()}</span>
        </div>

        {/* Milestone Split */}
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 mt-2">
          <div className="flex justify-between text-xs font-bold text-sky-400">
            <span>Amount Due Today ({paymentStructure === 'advance_50' ? '50% Advance' : '100% Upfront'}):</span>
            <span>{currencySymbol}{amountDueNow.toLocaleString()}</span>
          </div>
          {paymentStructure === 'advance_50' && (
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Balance Due Before Final Delivery:</span>
              <span>{currencySymbol}{balanceDueOnDelivery.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>

      {/* Transparent Pricing Notice */}
      <div className="p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-center">
        <span className="text-[11px] font-mono text-emerald-400 font-semibold uppercase tracking-wider block">
          ✓ Transparent Pricing — No Hidden Fees
        </span>
      </div>

      {/* Trust Badges */}
      <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400">
        <div className="flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>Instant Sprint Start</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
          <span>100% IP & Source Files</span>
        </div>
      </div>
    </div>
  );
};
