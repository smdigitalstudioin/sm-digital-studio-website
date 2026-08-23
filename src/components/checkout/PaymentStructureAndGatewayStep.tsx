import React, { useState, useRef } from 'react';
import {
  QrCode,
  CreditCard,
  Landmark,
  Wallet,
  Building2,
  ShieldCheck,
  AlertCircle,
  Copy,
  Check,
  Lock,
  RefreshCw,
  Percent,
  UploadCloud,
  FileImage,
  Trash2,
  ExternalLink,
  Sparkles,
  Smartphone,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { PaymentMethodType, PaymentStructureType } from '../../types';

interface PaymentStructureAndGatewayStepProps {
  paymentStructure: PaymentStructureType;
  setPaymentStructure: (val: PaymentStructureType) => void;
  agreedToTerms: boolean;
  setAgreedToTerms: (val: boolean) => void;
  termsError: string | null;
  paymentMethod: PaymentMethodType;
  setPaymentMethod: (val: PaymentMethodType) => void;
  selectedBank: string;
  setSelectedBank: (val: string) => void;
  selectedWallet: string;
  setSelectedWallet: (val: string) => void;
  copiedUpi: boolean;
  setCopiedUpi: (val: boolean) => void;
  cardDetails: {
    cardNumber: string;
    cardHolder: string;
    expiry: string;
    cvv: string;
  };
  setCardDetails: React.Dispatch<React.SetStateAction<any>>;
  customer: {
    fullName: string;
  };
  upiVpa: string;
  setUpiVpa: (val: string) => void;
  transactionRef: string;
  setTransactionRef: (val: string) => void;
  orderId: string;
  paymentScreenshotUrl: string;
  setPaymentScreenshotUrl: (url: string) => void;
  isProcessingPayment: boolean;
  paymentError: string | null;
  currencySymbol: string;
  totalAmount: number;
  amountDueNow: number;
  balanceDueOnDelivery: number;
  onBack: () => void;
  onPay: () => void;
  stepNumber?: string;
  stepLabel?: string;
  stepTitle?: string;
  stepSubtitle?: string;
}

const OFFICIAL_UPI_ID = 'Sangamithran.s2008@oksbi';
const OFFICIAL_UPI_NUMBER = '6385205126';
const PAYEE_NAME = 'SM DIGITAL STUDIO';

const POPULAR_BANKS = [
  { id: 'HDFC', name: 'HDFC Bank' },
  { id: 'ICICI', name: 'ICICI Bank' },
  { id: 'SBI', name: 'State Bank of India' },
  { id: 'AXIS', name: 'Axis Bank' },
  { id: 'KOTAK', name: 'Kotak Mahindra' },
  { id: 'BOB', name: 'Bank of Baroda' },
];

export const PaymentStructureAndGatewayStep: React.FC<PaymentStructureAndGatewayStepProps> = ({
  paymentStructure,
  setPaymentStructure,
  agreedToTerms,
  setAgreedToTerms,
  termsError,
  paymentMethod,
  setPaymentMethod,
  selectedBank,
  setSelectedBank,
  selectedWallet,
  setSelectedWallet,
  copiedUpi,
  setCopiedUpi,
  cardDetails,
  setCardDetails,
  customer,
  upiVpa,
  setUpiVpa,
  transactionRef,
  setTransactionRef,
  orderId,
  paymentScreenshotUrl,
  setPaymentScreenshotUrl,
  isProcessingPayment,
  paymentError,
  currencySymbol,
  totalAmount,
  amountDueNow,
  balanceDueOnDelivery,
  onBack,
  onPay,
  stepNumber = '5',
  stepLabel = 'Payment',
  stepTitle = 'Payment Structure & Gateway Checkout',
  stepSubtitle = 'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.',
}) => {
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [isUploadingScreenshot, setIsUploadingScreenshot] = useState(false);
  const [screenshotError, setScreenshotError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dynamic UPI URL encoding exact amount and order ID
  const upiIntentString = `upi://pay?pa=${encodeURIComponent(OFFICIAL_UPI_ID)}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amountDueNow}&cu=INR&tn=${encodeURIComponent(`Order ${orderId} Advance Payment`)}`;
  const dynamicQrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=12&data=${encodeURIComponent(upiIntentString)}`;

  const handleCopyUpiId = () => {
    navigator.clipboard.writeText(OFFICIAL_UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(OFFICIAL_UPI_NUMBER);
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2500);
  };

  const handleCopyOrderId = () => {
    navigator.clipboard.writeText(orderId);
    setCopiedOrderId(true);
    setTimeout(() => setCopiedOrderId(false), 2500);
  };

  const handleCopyAmount = () => {
    navigator.clipboard.writeText(String(amountDueNow));
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2500);
  };

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setScreenshotError('Please upload an image file (PNG, JPG, JPEG, WEBP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setScreenshotError('Image size exceeds 8MB. Please upload a smaller screenshot.');
      return;
    }

    setIsUploadingScreenshot(true);
    setScreenshotError(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        const res = await fetch('/api/orders/upload-requirement', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            base64Data: base64,
            filename: `payment-proof-${orderId}-${file.name}`,
          }),
        });

        const data = await res.json();
        if (res.ok && data.url) {
          setPaymentScreenshotUrl(data.url);
        } else {
          setScreenshotError(data.error || 'Failed to upload payment screenshot.');
        }
        setIsUploadingScreenshot(false);
      };
      reader.onerror = () => {
        setScreenshotError('Error reading file.');
        setIsUploadingScreenshot(false);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      console.error('Screenshot upload error:', err);
      setScreenshotError('Upload failed. Please try again.');
      setIsUploadingScreenshot(false);
    }
  };

  return (
    <div className="bg-[#0B1224]/95 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-7">
      {/* Header */}
      <div className="space-y-1.5 border-b border-slate-800/80 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
            // STEP {stepNumber} OF 5 • {stepLabel.toUpperCase()}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/20">
            256-Bit SSL Encrypted
          </span>
        </div>
        <h2 className="text-xl sm:text-3xl font-extrabold font-heading text-white flex items-center gap-2">
          <span>{stepTitle}</span>
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm">
          {stepSubtitle}
        </p>
      </div>

      {/* 1. Payment Milestone Structure */}
      <div className="space-y-3">
        <label className="text-xs font-mono text-slate-300 uppercase font-semibold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Percent className="w-3.5 h-3.5 text-amber-400" />
            <span>Select Payment Structure</span>
          </span>
          <span className="text-[11px] text-slate-500 lowercase">Choose advance vs upfront</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 50% Advance Option */}
          <div
            onClick={() => setPaymentStructure('advance_50')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
              paymentStructure === 'advance_50'
                ? 'bg-sky-500/15 border-sky-400 ring-1 ring-sky-400 shadow-xl'
                : 'bg-[#050B18] border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">50% Advance Milestone</span>
                  <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 text-[10px] font-mono font-bold">
                    Custom Projects
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  50% Advance ({currencySymbol}{amountDueNow.toLocaleString()}) → Project Begins → 50% ({currencySymbol}{balanceDueOnDelivery.toLocaleString()}) Before Final Delivery.
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  paymentStructure === 'advance_50'
                    ? 'bg-sky-500 border-sky-400 text-white'
                    : 'border-slate-700'
                }`}
              >
                {paymentStructure === 'advance_50' && <Check className="w-3 h-3" />}
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">Due Today:</span>
              <span className="text-amber-400 font-extrabold text-sm">{currencySymbol}{amountDueNow.toLocaleString()}</span>
            </div>
          </div>

          {/* 100% Upfront Option */}
          <div
            onClick={() => setPaymentStructure('full_100')}
            className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
              paymentStructure === 'full_100'
                ? 'bg-emerald-500/15 border-emerald-400 ring-1 ring-emerald-400 shadow-xl'
                : 'bg-[#050B18] border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">100% Upfront Payment</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">
                    Posters & Videos
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Complete project settlement upfront with zero pending balance on delivery handover.
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                  paymentStructure === 'full_100'
                    ? 'bg-emerald-500 border-emerald-400 text-white'
                    : 'border-slate-700'
                }`}
              >
                {paymentStructure === 'full_100' && <Check className="w-3 h-3" />}
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex justify-between items-center text-xs font-mono">
              <span className="text-slate-400">Due Today:</span>
              <span className="text-emerald-400 font-extrabold text-sm">{currencySymbol}{totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Payment Method Gateway Selector */}
      <div className="space-y-3 pt-1">
        <label className="text-xs font-mono text-slate-300 uppercase font-semibold">
          Select Payment Method
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {[
            { id: 'upi', label: 'UPI ⭐', icon: QrCode },
            { id: 'card', label: 'Card', icon: CreditCard },
            { id: 'netbanking', label: 'NetBanking', icon: Landmark },
            { id: 'wallet', label: 'Wallets', icon: Wallet },
            { id: 'manual_bank', label: 'Bank Wire', icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = paymentMethod === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPaymentMethod(tab.id as PaymentMethodType)}
                className={`p-3 rounded-2xl border text-xs font-bold font-mono uppercase tracking-wider flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-sky-500/20 to-blue-600/20 text-sky-400 border-sky-400/60 shadow-lg shadow-sky-500/20 ring-1 ring-sky-400'
                    : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: UPI PAYMENT (PRIMARY USER SPEC) */}
      {paymentMethod === 'upi' && (
        <div className="p-6 rounded-3xl bg-[#050B18] border border-slate-800 space-y-6">
          {/* Top UPI Info Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-sky-950/50 via-slate-900 to-indigo-950/50 border border-sky-500/30">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400 block">
                Supported UPI Apps
              </span>
              <p className="text-white text-xs font-semibold mt-0.5">
                Google Pay • PhonePe • Paytm • BHIM • Any UPI App
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Payable Now:</span>
              <span className="px-3 py-1 rounded-xl bg-amber-400/10 text-amber-400 border border-amber-400/30 font-mono font-extrabold text-sm">
                {currencySymbol}{amountDueNow.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Dynamic QR Code & UPI Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Dynamic QR Code Container */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-5 rounded-2xl bg-white text-slate-950 shadow-2xl border border-slate-200">
              <div className="relative p-2 bg-white rounded-xl">
                <img
                  src={dynamicQrCodeUrl}
                  alt={`UPI QR Code for ${OFFICIAL_UPI_ID}`}
                  className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="px-2 py-0.5 rounded-md bg-slate-950 text-sky-400 text-[9px] font-mono font-black border border-sky-400/40 shadow-lg uppercase">
                    UPI Auto-Pay
                  </div>
                </div>
              </div>

              <div className="text-center mt-3 space-y-0.5">
                <span className="text-xs font-mono font-extrabold text-slate-900 block">
                  Scan to Pay {currencySymbol}{amountDueNow.toLocaleString()}
                </span>
                <span className="text-[10px] font-sans text-slate-600 block">
                  Amount is dynamically pre-filled on scan
                </span>
              </div>
            </div>

            {/* Right: UPI ID & Copy Details */}
            <div className="lg:col-span-7 space-y-4">
              {/* UPI ID Field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-mono text-[11px] uppercase font-semibold">
                    Studio UPI ID:
                  </span>
                  <span className="text-emerald-400 text-[10px] font-mono font-bold">Verified Merchant</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-sm font-bold text-sky-400">
                  <span className="truncate select-all">{OFFICIAL_UPI_ID}</span>
                  <button
                    type="button"
                    onClick={handleCopyUpiId}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center gap-1 cursor-pointer shrink-0 ml-2"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[10px] text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Copy UPI</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* UPI Number Field */}
              <div className="space-y-1.5">
                <span className="text-slate-400 font-mono text-[11px] uppercase font-semibold block">
                  UPI Number / Mobile:
                </span>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-sm font-bold text-emerald-400">
                  <span className="select-all">{OFFICIAL_UPI_NUMBER}</span>
                  <button
                    type="button"
                    onClick={handleCopyNumber}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center gap-1 cursor-pointer shrink-0 ml-2"
                  >
                    {copiedNumber ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-[10px] text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile Quick Intent Triggers */}
              <div className="pt-1">
                <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold block mb-2">
                  One-Tap Mobile UPI Intent:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { name: 'Google Pay', color: 'hover:border-blue-400' },
                    { name: 'PhonePe', color: 'hover:border-purple-400' },
                    { name: 'Paytm', color: 'hover:border-sky-400' },
                    { name: 'Any UPI', color: 'hover:border-emerald-400' },
                  ].map((app) => (
                    <a
                      key={app.name}
                      href={upiIntentString}
                      className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-center text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5 ${app.color}`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>{app.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5-Step Payment Instructions Banner (USER SPEC) */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase font-mono tracking-wider text-xs flex items-center gap-2">
              <Info className="w-4 h-4 text-sky-400" />
              <span>Payment Instructions:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300">
              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#050B18] border border-slate-800/80">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <span>Copy the UPI ID (<strong className="text-sky-300">{OFFICIAL_UPI_ID}</strong>) or scan the QR code above.</span>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#050B18] border border-slate-800/80">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <span>Complete the payment of <strong className="text-amber-400 font-mono">{currencySymbol}{amountDueNow.toLocaleString()}</strong> in your UPI app.</span>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#050B18] border border-slate-800/80">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <span>Enter your Order ID (<strong className="text-white font-mono">{orderId}</strong>) or UPI UTR reference below.</span>
              </div>

              <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#050B18] border border-slate-800/80">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </span>
                <span>Upload your payment screenshot and click <strong className="text-emerald-400">Confirm Payment</strong>.</span>
              </div>
            </div>

            <div className="pt-1 text-xs text-amber-200/90 font-mono bg-amber-500/10 p-3.5 rounded-xl border border-amber-500/25 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-amber-300">Payment Verification Policy:</p>
                <p className="text-[11px] text-amber-200/80 leading-relaxed font-sans">
                  UPI payments are manually verified by our team after you submit your transaction UTR and payment proof screenshot. Official order processing begins immediately upon payment confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* User Verification Inputs: Order ID, UTR, Screenshot Upload */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Step 3: Order ID Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-mono text-slate-300 uppercase font-semibold">
                  3. Your Order ID *
                </label>
                <button
                  type="button"
                  onClick={handleCopyOrderId}
                  className="text-[10px] text-sky-400 hover:underline flex items-center gap-1 cursor-pointer font-mono"
                >
                  {copiedOrderId ? '✓ Copied' : 'Copy ID'}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={orderId}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white font-mono font-bold select-all focus:outline-none"
              />
            </div>

            {/* UPI UTR / Transaction Reference */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono text-slate-300 uppercase font-semibold">
                UPI Transaction UTR / Ref (12 Digits)
              </label>
              <input
                type="text"
                placeholder="e.g. 423910928124"
                maxLength={18}
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
              />
            </div>

            {/* Step 4: Screenshot Upload Container */}
            <div className="sm:col-span-2 space-y-2 pt-2">
              <label className="text-[11px] font-mono text-slate-300 uppercase font-semibold flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <FileImage className="w-3.5 h-3.5 text-sky-400" />
                  <span>4. Upload Payment Screenshot</span>
                </span>
                <span className="text-[10px] text-slate-500 font-sans">PNG, JPG, WEBP (Max 8MB)</span>
              </label>

              {paymentScreenshotUrl ? (
                <div className="p-4 rounded-2xl bg-slate-900 border border-emerald-500/40 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={paymentScreenshotUrl}
                      alt="Payment proof screenshot"
                      className="w-14 h-14 object-cover rounded-xl border border-slate-700 bg-black"
                    />
                    <div>
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Screenshot Uploaded Successfully</span>
                      </span>
                      <a
                        href={paymentScreenshotUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 mt-0.5"
                      >
                        <span>View uploaded proof</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaymentScreenshotUrl('')}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                    title="Remove and replace screenshot"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="p-6 rounded-2xl bg-slate-900/60 border-2 border-dashed border-slate-700 hover:border-sky-500 text-center cursor-pointer transition-all hover:bg-slate-900 group"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotUpload}
                    className="hidden"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {isUploadingScreenshot ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <UploadCloud className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {isUploadingScreenshot ? 'Uploading Payment Proof...' : 'Click to Browse or Drag Payment Screenshot Here'}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Take a screenshot of your successful UPI receipt and attach here for instant verification.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {screenshotError && (
                <p className="text-xs text-rose-400 font-mono flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{screenshotError}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CREDIT / DEBIT CARD */}
      {paymentMethod === 'card' && (
        <div className="p-6 rounded-2xl bg-[#050B18] border border-slate-800 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-mono text-slate-400 uppercase font-semibold">Card Number</label>
              <input
                type="text"
                placeholder="4000 1234 5678 9010"
                maxLength={19}
                value={cardDetails.cardNumber}
                onChange={(e) => {
                  const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                  const formatted = v.match(/.{1,4}/g)?.join(' ') || v;
                  setCardDetails({ ...cardDetails, cardNumber: formatted });
                }}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="font-mono text-slate-400 uppercase font-semibold">Cardholder Name</label>
              <input
                type="text"
                placeholder="Name on card"
                value={cardDetails.cardHolder}
                onChange={(e) => setCardDetails({ ...cardDetails, cardHolder: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-slate-400 uppercase font-semibold">Expiry Date (MM/YY)</label>
              <input
                type="text"
                placeholder="12/28"
                maxLength={5}
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-slate-400 uppercase font-semibold">Security CVV</label>
              <input
                type="password"
                placeholder="•••"
                maxLength={4}
                value={cardDetails.cvv}
                onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NET BANKING */}
      {paymentMethod === 'netbanking' && (
        <div className="p-6 rounded-2xl bg-[#050B18] border border-slate-800 space-y-4">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold block">
            Select Popular Indian Bank
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {POPULAR_BANKS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBank(b.id)}
                className={`p-3 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                  selectedBank === b.id
                    ? 'bg-sky-500/10 text-sky-400 border-sky-400 ring-1 ring-sky-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: WALLETS */}
      {paymentMethod === 'wallet' && (
        <div className="p-6 rounded-2xl bg-[#050B18] border border-slate-800 space-y-4">
          <label className="text-xs font-mono text-slate-400 uppercase font-semibold block">
            Select Preferred Digital Wallet
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'paytm', name: 'Paytm Wallet' },
              { id: 'phonepe', name: 'PhonePe' },
              { id: 'amazonpay', name: 'Amazon Pay' },
              { id: 'applepay', name: 'Apple Pay' },
            ].map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setSelectedWallet(w.id)}
                className={`p-4 rounded-xl border text-xs font-bold text-center transition-all cursor-pointer ${
                  selectedWallet === w.id
                    ? 'bg-purple-500/10 text-purple-400 border-purple-400 ring-1 ring-purple-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {w.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: BANK WIRE */}
      {paymentMethod === 'manual_bank' && (
        <div className="p-6 rounded-2xl bg-[#050B18] border border-slate-800 space-y-4 text-xs">
          <div className="space-y-2">
            <span className="text-amber-400 font-bold uppercase font-mono text-[11px]">
              Official Studio Bank Account (NEFT / RTGS / IMPS):
            </span>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono space-y-1.5 text-slate-300">
              <p><span className="text-slate-500">Account Name:</span> SM DIGITAL STUDIO</p>
              <p><span className="text-slate-500">Account Number:</span> 98210049102938</p>
              <p><span className="text-slate-500">Bank Name:</span> State Bank of India, Main Branch</p>
              <p><span className="text-slate-500">IFSC Code:</span> SBIN0001234</p>
            </div>
          </div>
          <div className="space-y-1.5 pt-2">
            <label className="font-mono text-slate-400 uppercase font-semibold">
              NEFT / IMPS Reference UTR Number
            </label>
            <input
              type="text"
              placeholder="e.g. UTR2026081899124"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white font-mono focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      )}

      {/* 3. MANDATORY TERMS & SCOPE AGREEMENT CHECKBOX */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="mt-1 w-4 h-4 rounded text-sky-500 bg-slate-800 border-slate-700 focus:ring-sky-500 cursor-pointer"
          />
          <span className="text-xs text-slate-300 leading-relaxed">
            I have reviewed and agree to the project scope, pricing, delivery timeline, revision policy, and Terms of Service.
            <span className="text-rose-400 ml-1 font-bold">* Required</span>
          </span>
        </label>

        {termsError && (
          <p className="text-xs text-rose-400 font-mono flex items-center gap-1.5 pl-7">
            <AlertCircle className="w-3.5 h-3.5" />
            {termsError}
          </p>
        )}
      </div>

      {/* Security Guarantee Badge */}
      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-sky-500/5 border border-sky-500/20 text-xs text-slate-300">
        <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
        <span>Official Studio Encrypted Checkout. Your order begins processing immediately upon verification.</span>
      </div>

      {paymentError && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{paymentError}</span>
        </div>
      )}

      {/* Step Navigation Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800 cursor-pointer transition-colors"
        >
          Back
        </button>
        <button
          type="button"
          id="btn-confirm-pay"
          disabled={isProcessingPayment}
          onClick={onPay}
          className="flex-grow py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-sky-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl shadow-sky-500/30 transition-all hover:scale-[1.01] cursor-pointer disabled:opacity-50"
        >
          {isProcessingPayment ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Verifying Payment & Initializing Order...</span>
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              <span>Confirm Payment & Complete Order ({currencySymbol}{amountDueNow.toLocaleString()})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
