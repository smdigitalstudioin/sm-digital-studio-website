import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Check, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  ServiceCategory,
  OrderRecord,
  OrderAddOnItem,
  PaymentMethodType,
  PaymentStructureType,
} from '../types';
import { InvoiceModal } from '../components/orders/InvoiceModal';
import { DEFAULT_ADDONS } from '../constants/data';
import { CustomerInfoStep } from '../components/checkout/CustomerInfoStep';
import { ProjectDetailsStep } from '../components/checkout/ProjectDetailsStep';
import { PaymentStructureAndGatewayStep } from '../components/checkout/PaymentStructureAndGatewayStep';
import { OrderConfirmationView } from '../components/checkout/OrderConfirmationView';
import { OrderSummarySidebar } from '../components/checkout/OrderSummarySidebar';

export const CheckoutPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { pricing, addOns, siteSettings } = useSite();

  // Current Step (1: Service & Package, 2: Add-ons & Scope, 3: Customer Details, 4: Requirements, 5: Payment, 6: Confirmation)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Selected Service & Tier state
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'Custom'>(
    (searchParams.get('category') as ServiceCategory) || 'Websites'
  );
  const [selectedTier, setSelectedTier] = useState<string>(searchParams.get('tier') || 'Standard');
  const [serviceTitle, setServiceTitle] = useState<string>(
    searchParams.get('service') || 'Full-Stack Custom Web Application'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [basePrice, setBasePrice] = useState<number>(14999);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  // Dynamic available add-ons list
  const currentAddOnsList = (addOns && addOns.length > 0 ? addOns : DEFAULT_ADDONS).filter(
    (a) => a.isActive !== false
  );

  // Selected Add-ons
  const [selectedAddOns, setSelectedAddOns] = useState<OrderAddOnItem[]>([]);

  // Customer Details Form (User Spec)
  const [customer, setCustomer] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    city: '',
    state: '',
    address: '',
    country: 'India',
    postalCode: '',
  });

  // Requirements Form (User Spec)
  const [requirements, setRequirements] = useState({
    projectTitle: '',
    details: '',
    referenceUrls: '',
    expectedDeliveryDate: '',
    colorPreferences: '',
    timeline: 'Standard Timeline (5-7 Days)',
    attachedFiles: [] as { name: string; url: string; size?: string }[],
  });

  // Payment Structure: 50% Advance vs 100% Upfront
  const [paymentStructure, setPaymentStructure] = useState<PaymentStructureType>('advance_50');

  // Terms agreement checkbox
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);
  const [termsError, setTermsError] = useState<string | null>(null);

  // File Upload State
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
    description?: string;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);

  // Payment Method & Gateway state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('upi');
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [selectedWallet, setSelectedWallet] = useState('paytm');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Card form state
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    cvv: '',
  });

  // UPI UTR / Bank Reference & Proof
  const [transactionRef, setTransactionRef] = useState('');
  const [upiVpa, setUpiVpa] = useState('');
  const [reservedOrderId] = useState(() => `SMD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`);
  const [paymentScreenshotUrl, setPaymentScreenshotUrl] = useState('');

  // Processing & Confirmation
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Pre-populate service pricing based on site pricing plans
  useEffect(() => {
    const paramPlan = searchParams.get('plan');
    const paramCategory = searchParams.get('category');
    const paramService = searchParams.get('service');

    if (paramCategory) {
      setSelectedCategory(paramCategory as ServiceCategory);
    }
    if (paramPlan) {
      setSelectedTier(paramPlan);
    }
    if (paramService) {
      setServiceTitle(paramService);
    }

    if (pricing && pricing.length > 0) {
      const match = pricing.find(
        (p) =>
          (!paramCategory || p.category === paramCategory) &&
          (!paramPlan || p.tier.toLowerCase() === paramPlan.toLowerCase())
      );
      if (match) {
        setServiceTitle(match.title);
        const numericPrice = parseInt(match.price.replace(/[^0-9]/g, ''), 10) || 14999;
        setBasePrice(numericPrice);
      }
    }
  }, [searchParams, pricing]);

  const handleTierChange = (tier: string) => {
    setSelectedTier(tier);
    if (tier === 'Basic') {
      setBasePrice(selectedCategory === 'Design' ? 1499 : selectedCategory === 'Video Editing' ? 2499 : 7999);
    } else if (tier === 'Standard') {
      setBasePrice(selectedCategory === 'Design' ? 2999 : selectedCategory === 'Video Editing' ? 4999 : 14999);
    } else if (tier === 'Premium') {
      setBasePrice(selectedCategory === 'Design' ? 5999 : selectedCategory === 'Video Editing' ? 9999 : 24999);
    } else if (tier === 'Custom') {
      setBasePrice(34999);
    }
  };

  const toggleAddon = (addon: OrderAddOnItem) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) return prev.filter((a) => a.id !== addon.id);
      return [...prev, addon];
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 15 * 1024 * 1024) {
      setUploadError('File size exceeds 15MB limit.');
      return;
    }

    setIsUploadingFile(true);
    setUploadError(null);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64Data = reader.result as string;
        const res = await fetch('/api/orders/upload-requirement', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64Data, filename: file.name }),
        });
        const data = await res.json();
        if (data.success) {
          setRequirements((prev) => ({
            ...prev,
            attachedFiles: [
              ...prev.attachedFiles,
              {
                name: file.name,
                url: data.url,
                size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
              },
            ],
          }));
        } else {
          setUploadError(data.error || 'Failed to upload requirement file');
        }
      } catch (err: any) {
        setUploadError(err.message || 'File upload error');
      } finally {
        setIsUploadingFile(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const getAddonPrice = (item: OrderAddOnItem) => {
    if (currency === 'INR') {
      return item.priceINR ?? item.price;
    }
    return Math.round(item.price / 83) || 12;
  };

  const currentBasePrice = currency === 'INR' ? basePrice : Math.round(basePrice / 83);
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + getAddonPrice(item), 0);
  const subtotal = currentBasePrice * quantity + addOnsTotal;
  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const taxRate = 0;
  const taxAmount = 0;
  const totalAmount = Number(discountedSubtotal.toFixed(2));

  const amountDueNow =
    paymentStructure === 'advance_50' ? Number((totalAmount * 0.5).toFixed(2)) : totalAmount;
  const balanceDueOnDelivery =
    paymentStructure === 'advance_50' ? Number((totalAmount * 0.5).toFixed(2)) : 0;

  const currencySymbol = currency === 'INR' ? '₹' : '$';

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setIsValidatingCoupon(true);
    setCouponError(null);

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode.trim(), subtotal }),
      });
      const data = await res.json();

      if (data.valid) {
        setAppliedCoupon({
          code: couponCode.toUpperCase(),
          discountAmount: data.discountAmount,
          description: data.coupon?.description,
        });
        setCouponError(null);
      } else {
        setCouponError(data.error || 'Invalid or expired coupon code.');
        setAppliedCoupon(null);
      }
    } catch (err: any) {
      setCouponError('Error validating coupon. Please try again.');
    } finally {
      setIsValidatingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError(null);
  };

  const handleProcessOrderAndPayment = async () => {
    if (!agreedToTerms) {
      setTermsError('You must review and agree to the Terms of Service and revision policy before proceeding.');
      return;
    }
    setTermsError(null);
    setPaymentError(null);
    setIsProcessingPayment(true);

    try {
      // 1. Create order on server
      const orderPayload = {
        id: reservedOrderId,
        serviceId: `serv-${Date.now()}`,
        serviceTitle,
        category: selectedCategory,
        tier: selectedTier,
        quantity,
        basePrice: currentBasePrice,
        addOns: selectedAddOns,
        discountCode: appliedCoupon?.code,
        currency,
        customer,
        requirements,
        paymentStructure,
        agreedToTerms: true,
        paymentMethod,
      };

      const createRes = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const createData = await createRes.json();
      if (!createData.success || !createData.order) {
        throw new Error(createData.error || 'Failed to initialize order on server.');
      }

      const orderId = createData.order.id;

      // 2. Server-side payment gateway verification
      const paymentDetails: any = {
        transactionId: transactionRef || undefined,
        upiVpa: upiVpa || undefined,
        paymentScreenshotUrl: paymentScreenshotUrl || undefined,
        bankReference: transactionRef || (paymentMethod === 'netbanking' ? `${selectedBank}-NET-${Date.now()}` : undefined),
        cardLast4: cardDetails.cardNumber ? cardDetails.cardNumber.replace(/\s+/g, '').slice(-4) : '4242',
        cardBrand: cardDetails.cardNumber.startsWith('4')
          ? 'Visa'
          : cardDetails.cardNumber.startsWith('5')
          ? 'Mastercard'
          : cardDetails.cardNumber.startsWith('3')
          ? 'Amex'
          : 'RuPay',
      };

      const verifyRes = await fetch('/api/orders/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          paymentMethod,
          paymentDetails,
        }),
      });

      const verifyData = await verifyRes.json();
      if (!verifyData.success || !verifyData.order) {
        throw new Error(verifyData.error || 'Payment gateway verification rejected the transaction.');
      }

      // Success
      setCompletedOrder(verifyData.order);
      setCurrentStep(6);

      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#fbbf24', '#ffffff', '#10b981'],
      });
    } catch (err: any) {
      console.error('Checkout error:', err);
      setPaymentError(err.message || 'An unexpected error occurred during payment verification.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
            {siteSettings.checkoutBadge || '// SM DIGITAL STUDIO • DIRECT CHECKOUT'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            {siteSettings.checkoutTitle || 'Order Your Studio Solution'}
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {siteSettings.checkoutSubtitle || 'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.'}
          </p>
        </div>

        {/* Step Progress Bar */}
        {currentStep < 6 && (
          <div className="mb-10 max-w-4xl mx-auto">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 -z-0" />
              <div
                className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-sky-500 to-amber-500 -translate-y-1/2 -z-0 transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
              />

              {[
                { step: 1, number: siteSettings.checkoutStep1Number || '1', label: siteSettings.checkoutStep1Label || 'Package' },
                { step: 2, number: siteSettings.checkoutStep2Number || '2', label: siteSettings.checkoutStep2Label || 'Add-Ons' },
                { step: 3, number: siteSettings.checkoutStep3Number || '3', label: siteSettings.checkoutStep3Label || 'Customer' },
                { step: 4, number: siteSettings.checkoutStep4Number || '4', label: siteSettings.checkoutStep4Label || 'Details' },
                { step: 5, number: siteSettings.checkoutStep5Number || '5', label: siteSettings.checkoutStep5Label || 'Payment' },
              ].map((item) => {
                const isActive = currentStep === item.step;
                const isPassed = currentStep > item.step;
                return (
                  <div key={item.step} className="flex flex-col items-center gap-2 relative z-10">
                    <button
                      onClick={() => isPassed && setCurrentStep(item.step)}
                      disabled={!isPassed}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30 border border-sky-400'
                          : isPassed
                          ? 'bg-emerald-500 text-slate-950 font-extrabold cursor-pointer'
                          : 'bg-slate-900 text-slate-500 border border-slate-800'
                      }`}
                    >
                      {isPassed ? <Check className="w-4 h-4" /> : item.number}
                    </button>
                    <span
                      className={`text-[11px] font-mono tracking-wider uppercase font-semibold hidden sm:inline ${
                        isActive ? 'text-sky-400' : isPassed ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Body */}
        {currentStep === 6 && completedOrder ? (
          <OrderConfirmationView
            completedOrder={completedOrder}
            onOpenInvoice={() => setShowInvoiceModal(true)}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* STEP 1: SERVICE & PACKAGE */}
              {currentStep === 1 && (
                <div className="bg-[#0B1224]/90 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-6">
                  <div className="space-y-1">
                    <span className="text-sky-400 font-mono text-xs font-bold uppercase tracking-wider">
                      // STEP {siteSettings.checkoutStep1Number || '1'} OF 5 • {(siteSettings.checkoutStep1Label || 'PACKAGE').toUpperCase()}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
                      {siteSettings.checkoutStep1Title || 'Choose Service Category & Package'}
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm">
                      {siteSettings.checkoutStep1Subtitle || 'Select your target digital deliverable and scale level.'}
                    </p>
                  </div>

                  {/* Category Filter Pills */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
                      Service Category
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {(['Websites', 'Dashboards', 'Design', 'Video Editing'] as ServiceCategory[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat);
                            if (cat === 'Websites') setServiceTitle('Full-Stack Custom Web Application');
                            else if (cat === 'Dashboards') setServiceTitle('Executive Business Intelligence Dashboard');
                            else if (cat === 'Design') setServiceTitle('Commercial Brand Poster & Identity Suite');
                            else if (cat === 'Video Editing') setServiceTitle('Commercial 4K Video Editing & Motion FX');
                          }}
                          className={`p-3 rounded-2xl text-xs font-bold font-mono uppercase tracking-wider border transition-all text-center cursor-pointer ${
                            selectedCategory === cat
                              ? 'bg-sky-500/10 text-sky-400 border-sky-500/50 shadow-md shadow-sky-500/10'
                              : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Package Tier Options */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-400 uppercase font-semibold">
                      Package Tier
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          tier: 'Basic',
                          price: selectedCategory === 'Design' ? 1499 : selectedCategory === 'Video Editing' ? 2499 : 7999,
                          desc: 'Essential starter scope.',
                        },
                        {
                          tier: 'Standard',
                          price: selectedCategory === 'Design' ? 2999 : selectedCategory === 'Video Editing' ? 4999 : 14999,
                          desc: 'High-performance business package.',
                          popular: true,
                        },
                        {
                          tier: 'Premium',
                          price: selectedCategory === 'Design' ? 5999 : selectedCategory === 'Video Editing' ? 9999 : 24999,
                          desc: 'Full enterprise custom architecture.',
                        },
                      ].map((item) => (
                        <div
                          key={item.tier}
                          onClick={() => handleTierChange(item.tier)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                            selectedTier === item.tier
                              ? 'bg-slate-900 border-sky-400 ring-1 ring-sky-400 shadow-xl'
                              : 'bg-[#050B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {item.popular && (
                            <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold text-[9px] font-mono uppercase tracking-wider shadow">
                              RECOMMENDED
                            </span>
                          )}
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-bold text-white text-sm">{item.tier}</h3>
                              <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                            </div>
                            <span className="text-sm font-extrabold font-mono text-amber-400">
                              {currencySymbol}{item.price.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quantity Counter */}
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#050B18] border border-slate-800">
                    <div>
                      <span className="text-xs font-bold text-white">Deliverables Quantity</span>
                      <p className="text-[11px] text-slate-400">Number of pages, dashboards, or video assets.</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono text-sm font-bold text-white w-6 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-sky-500/25 transition-all cursor-pointer"
                  >
                    <span>Proceed to Add-Ons & Enhancements</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: ADD-ONS */}
              {currentStep === 2 && (
                <div className="bg-[#0B1224]/90 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-6">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
                        // STEP {siteSettings.checkoutStep2Number || '2'} OF 5 • {(siteSettings.checkoutStep2Label || 'ADD-ONS').toUpperCase()}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        Target Service: <span className="text-sky-400 font-bold">{selectedCategory}</span>
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold font-heading text-white">
                      {siteSettings.checkoutStep2Title || 'Checkout Add-Ons & Scope Enhancements'}
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm">
                      {siteSettings.checkoutStep2Subtitle || 'Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables.'}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {currentAddOnsList.map((addon) => {
                      const isSelected = selectedAddOns.some((a) => a.id === addon.id);
                      const isRecommended =
                        addon.category === 'All' ||
                        addon.category === selectedCategory ||
                        (selectedCategory === 'Video Editing' && addon.category === 'Video');

                      return (
                        <div
                          key={addon.id}
                          onClick={() => toggleAddon(addon)}
                          className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer relative ${
                            isSelected
                              ? 'bg-sky-500/10 border-sky-400 ring-1 ring-sky-400/40 shadow-lg shadow-sky-500/10'
                              : 'bg-[#050B18] border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3.5">
                              <div
                                className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                  isSelected
                                    ? 'bg-sky-500 border-sky-400 text-white'
                                    : 'border-slate-700 bg-slate-900'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5" />}
                              </div>

                              <div className="space-y-1.5">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-bold text-white text-sm sm:text-base">{addon.name}</h4>
                                  {addon.category && (
                                    <span
                                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${
                                        addon.category === 'All'
                                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                          : 'bg-slate-800 text-sky-400 border border-slate-700'
                                      }`}
                                    >
                                      {addon.category === 'All' ? 'All Services' : addon.category}
                                    </span>
                                  )}
                                  {isRecommended && (
                                    <span className="px-2 py-0.5 rounded-md text-[9px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 uppercase">
                                      Active for {selectedCategory}
                                    </span>
                                  )}
                                </div>

                                <p className="text-xs text-slate-300 leading-relaxed">{addon.description}</p>

                                {addon.bestFor && (
                                  <div className="mt-2 text-[11px] text-sky-300/90 bg-sky-950/40 border border-sky-800/50 rounded-xl px-3 py-1.5 flex items-start gap-1.5">
                                    <span className="font-bold text-sky-400 shrink-0">Best for:</span>
                                    <span>{addon.bestFor}</span>
                                  </div>
                                )}

                                {addon.includes && addon.includes.length > 0 && (
                                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 space-y-1.5">
                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                                      Includes:
                                    </span>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                      {addon.includes.map((inc, i) => (
                                        <div
                                          key={i}
                                          className="text-[11px] text-slate-300 flex items-center gap-1.5"
                                        >
                                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                                          <span>{inc}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="text-right shrink-0 font-mono">
                              <span className="text-base sm:text-lg font-extrabold text-amber-400 block">
                                +{currencySymbol}{getAddonPrice(addon).toLocaleString()}
                              </span>
                              <span className="text-[10px] text-slate-500">
                                {currency === 'INR' ? `($${addon.price})` : `(₹${addon.priceINR ?? Math.round(addon.price * 83)})`}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="flex-grow py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-sky-500/25 transition-all cursor-pointer"
                    >
                      <span>Continue to {siteSettings.checkoutStep3Label || 'Customer Details'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CUSTOMER INFO */}
              {currentStep === 3 && (
                <CustomerInfoStep
                  customer={customer}
                  setCustomer={setCustomer}
                  onBack={() => setCurrentStep(2)}
                  onNext={() => setCurrentStep(4)}
                  stepNumber={siteSettings.checkoutStep3Number || '3'}
                  stepLabel={siteSettings.checkoutStep3Label || 'Customer'}
                  stepTitle={siteSettings.checkoutStep3Title || 'Client & Business Information'}
                  stepSubtitle={siteSettings.checkoutStep3Subtitle || 'Please provide your official contact details and business registration info.'}
                />
              )}

              {/* STEP 4: PROJECT DETAILS */}
              {currentStep === 4 && (
                <ProjectDetailsStep
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  selectedTier={selectedTier}
                  setSelectedTier={setSelectedTier}
                  serviceTitle={serviceTitle}
                  setServiceTitle={setServiceTitle}
                  requirements={requirements}
                  setRequirements={setRequirements}
                  handleFileUpload={handleFileUpload}
                  isUploadingFile={isUploadingFile}
                  uploadError={uploadError}
                  onBack={() => setCurrentStep(3)}
                  onNext={() => setCurrentStep(5)}
                  stepNumber={siteSettings.checkoutStep4Number || '4'}
                  stepLabel={siteSettings.checkoutStep4Label || 'Details'}
                  stepTitle={siteSettings.checkoutStep4Title || 'Project Details & Creative Brief'}
                  stepSubtitle={siteSettings.checkoutStep4Subtitle || 'Specify your deliverables, goals, reference links, and upload project assets.'}
                />
              )}

              {/* STEP 5: PAYMENT STRUCTURE & GATEWAY */}
              {currentStep === 5 && (
                <PaymentStructureAndGatewayStep
                  paymentStructure={paymentStructure}
                  setPaymentStructure={setPaymentStructure}
                  agreedToTerms={agreedToTerms}
                  setAgreedToTerms={setAgreedToTerms}
                  termsError={termsError}
                  paymentMethod={paymentMethod}
                  setPaymentMethod={setPaymentMethod}
                  selectedBank={selectedBank}
                  setSelectedBank={setSelectedBank}
                  selectedWallet={selectedWallet}
                  setSelectedWallet={setSelectedWallet}
                  copiedUpi={copiedUpi}
                  setCopiedUpi={setCopiedUpi}
                  cardDetails={cardDetails}
                  setCardDetails={setCardDetails}
                  customer={customer}
                  upiVpa={upiVpa}
                  setUpiVpa={setUpiVpa}
                  transactionRef={transactionRef}
                  setTransactionRef={setTransactionRef}
                  orderId={reservedOrderId}
                  paymentScreenshotUrl={paymentScreenshotUrl}
                  setPaymentScreenshotUrl={setPaymentScreenshotUrl}
                  isProcessingPayment={isProcessingPayment}
                  paymentError={paymentError}
                  currencySymbol={currencySymbol}
                  totalAmount={totalAmount}
                  amountDueNow={amountDueNow}
                  balanceDueOnDelivery={balanceDueOnDelivery}
                  onBack={() => setCurrentStep(4)}
                  onPay={handleProcessOrderAndPayment}
                  stepNumber={siteSettings.checkoutStep5Number || '5'}
                  stepLabel={siteSettings.checkoutStep5Label || 'Payment'}
                  stepTitle={siteSettings.checkoutStep5Title || 'Payment Structure & Gateway Checkout'}
                  stepSubtitle={siteSettings.checkoutStep5Subtitle || 'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.'}
                />
              )}
            </div>

            {/* Right Column: Live Order Summary & Coupon */}
            <div className="lg:col-span-5 space-y-6">
              <OrderSummarySidebar
                serviceTitle={serviceTitle}
                selectedTier={selectedTier}
                selectedCategory={selectedCategory}
                quantity={quantity}
                basePrice={currentBasePrice}
                selectedAddOns={selectedAddOns}
                getAddonPrice={getAddonPrice}
                subtotal={subtotal}
                appliedCoupon={appliedCoupon}
                taxAmount={taxAmount}
                totalAmount={totalAmount}
                amountDueNow={amountDueNow}
                balanceDueOnDelivery={balanceDueOnDelivery}
                paymentStructure={paymentStructure}
                currency={currency}
                setCurrency={setCurrency}
                currencySymbol={currencySymbol}
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                handleApplyCoupon={handleApplyCoupon}
                removeCoupon={removeCoupon}
                isValidatingCoupon={isValidatingCoupon}
                couponError={couponError}
              />
            </div>
          </div>
        )}
      </div>

      {/* Tax Invoice Lightbox Modal */}
      <InvoiceModal
        order={completedOrder}
        isOpen={showInvoiceModal}
        onClose={() => setShowInvoiceModal(false)}
      />
    </div>
  );
};
