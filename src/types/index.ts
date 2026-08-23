export type ServiceCategory = 'Websites' | 'Dashboards' | 'Design' | 'Video Editing';

export interface ProjectItem {
  id: string;
  title: string;
  category: ServiceCategory;
  subcategory?: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  galleryImages?: string[];
  tags: string[];
  client?: string;
  year?: string;
  githubUrl?: string;
  liveUrl?: string;
  requirement?: string;
  whatWeDid?: string;
  result?: string;
  kpis?: { label: string; value: string }[];
  features?: string[];
  toolsUsed?: string[];
  isFeatured?: boolean;
  isPublished?: boolean;
}

export interface ServiceDetail {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  deliverables: string[];
  technologies: string[];
  idealFor: string[];
  isPublished?: boolean;
}

export interface PricingPlan {
  id: string;
  title: string;
  category: ServiceCategory;
  tier: 'Basic' | 'Standard' | 'Premium' | 'Custom';
  price: string;
  deliveryTime: string;
  revisions: string;
  popular?: boolean;
  description: string;
  features: string[];
  isPublished?: boolean;
}

export interface ProcessStepItem {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  deliverables: string[];
  icon: string;
  isPublished?: boolean;
}

export type FaqCategory =
  | 'General'
  | 'Pricing & Packages'
  | 'Project & Delivery'
  | 'Website Development'
  | 'Dashboards & Analytics'
  | 'Design & Video'
  | 'Support'
  | string;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
  isPublished?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
  isPublished?: boolean;
}

export type TechCategory =
  | 'Web Development'
  | 'Analytics'
  | 'Design'
  | 'Video'
  | 'Deployment'
  | 'Frontend'
  | 'Video & Motion';

export type ExperienceLevel =
  | 'Advanced (Primary Production)'
  | 'Intermediate (Proficient)'
  | 'Advanced'
  | 'Intermediate'
  | 'Beginner'
  | string;

export interface TechItem {
  id?: string;
  name: string;
  category: TechCategory | string;
  experienceLevel?: ExperienceLevel;
  subtitle?: string;
  icon?: string;
  proficiency?: number;
  description?: string;
  isPublished?: boolean;
}

export interface TimelineMilestone {
  id: string;
  year: string;
  title: string;
  desc: string;
  isPublished?: boolean;
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface FounderItem {
  id: string;
  name: string;
  role: string;
  biography: string;
  photo: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  aboutTitle: string;
  aboutSubtitle: string;
  journeyTitle: string;
  journeyText1: string;
  journeyText2: string;
  missionText: string;
  visionText: string;
  valuesText: string;
  founderText: string;
  foundersTitle?: string;
  founder1Name?: string;
  founder1Role?: string;
  founder1Bio?: string;
  founder1Quote?: string;
  founder1Photo?: string;
  founder2Name?: string;
  founder2Role?: string;
  founder2Bio?: string;
  founder2Quote?: string;
  founder2Photo?: string;
  founders?: FounderItem[];
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCtaText: string;
  heroPrimaryCtaLink: string;
  heroSecondaryCtaText: string;
  heroSecondaryCtaLink: string;

  // Process Page Settings
  processHeroBadge?: string;
  processHeroTitle?: string;
  processHeroSubtitle?: string;
  processCtaText?: string;
  processCtaLink?: string;

  // Home Page Additional Section Settings
  servicesSectionBadge?: string;
  servicesSectionTitle?: string;
  servicesSectionSubtitle?: string;

  whyChooseUsBadge?: string;
  whyChooseUsTitle?: string;
  whyChooseUsSubtitle?: string;

  featuredProjectsBadge?: string;
  featuredProjectsTitle?: string;
  featuredProjectsSubtitle?: string;

  // Estimator Section Settings
  estimatorBadge?: string;
  estimatorTitle?: string;
  estimatorSubtitle?: string;

  ctaBannerBadge?: string;
  ctaBannerTitle?: string;
  ctaBannerSubtitle?: string;
  ctaPrimaryText?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  ctaTrustBadge1?: string;
  ctaTrustBadge2?: string;
  ctaTrustBadge3?: string;

  // Checkout & Ordering Flow Settings (Steps 1-5)
  checkoutBadge?: string;
  checkoutTitle?: string;
  checkoutSubtitle?: string;
  checkoutStep1Number?: string;
  checkoutStep1Label?: string;
  checkoutStep1Title?: string;
  checkoutStep1Subtitle?: string;
  checkoutStep2Number?: string;
  checkoutStep2Label?: string;
  checkoutStep2Title?: string;
  checkoutStep2Subtitle?: string;
  checkoutStep3Number?: string;
  checkoutStep3Label?: string;
  checkoutStep3Title?: string;
  checkoutStep3Subtitle?: string;
  checkoutStep4Number?: string;
  checkoutStep4Label?: string;
  checkoutStep4Title?: string;
  checkoutStep4Subtitle?: string;
  checkoutStep5Number?: string;
  checkoutStep5Label?: string;
  checkoutStep5Title?: string;
  checkoutStep5Subtitle?: string;

  updatedAt?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  hours: string;
  whatsapp: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  instagram: string;
  twitter: string;
}

export interface QuoteFormData {
  // Step 1: Client Info
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  // Step 2: Project Scope
  primaryCategory: ServiceCategory | 'Custom Bundle';
  specificServices: string[];
  // Step 3: Budget & Timeline
  budgetRange: string;
  desiredTimeline: string;
  // Step 4: Details & Specs
  projectTitle: string;
  projectDescription: string;
  hasExistingAssets: string;
  attachmentFileName?: string;
}

export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'wallet' | 'manual_bank';
export type PaymentStatusType = 'pending' | 'paid' | 'paid_50_advance' | 'paid_full' | 'failed' | 'refunded';
export type PaymentStructureType = 'advance_50' | 'full_100';

export type OrderLifecycleStage =
  | 'Inquiry'
  | 'Quote / Estimator'
  | 'Checkout'
  | 'Order Created'
  | 'Payment Pending'
  | 'Payment Verification'
  | 'Paid / Confirmed'
  | 'In Progress'
  | 'Client Review'
  | 'Revision'
  | 'Completed'
  | 'Final Files Delivered'
  | 'Post-Launch Support';

export interface AuditLogItem {
  id: number | string;
  actor: string;
  action: string;
  entityType: 'orders' | 'payments' | 'pricing' | 'projects' | 'services' | 'settings' | 'inquiries' | string;
  entityId: string;
  oldValue?: string;
  newValue?: string;
  details?: string;
  timestamp: string;
}

export type OrderStatusType =
  | 'Inquiry'
  | 'Quote / Estimator'
  | 'Checkout'
  | 'Order Created'
  | 'Payment Pending'
  | 'Payment Verification'
  | 'Paid / Confirmed'
  | 'In Progress'
  | 'Client Review'
  | 'Revision'
  | 'Completed'
  | 'Final Files Delivered'
  | 'Post-Launch Support'
  | 'new'
  | 'payment_pending'
  | 'paid'
  | 'in_progress'
  | 'review'
  | 'revision'
  | 'completed'
  | 'closed'
  | 'cancelled'
  | 'processing'
  | 'in_design'
  | 'in_development'
  | 'quality_review'
  | 'delivered';

export interface OrderAddOnItem {
  id: string;
  name: string;
  description?: string;
  bestFor?: string;
  includes?: string[];
  price: number; // Price in USD
  priceINR?: number; // Price in INR
  category?: string;
  isActive?: boolean;
}

export interface CustomerBillingDetails {
  fullName: string;
  email: string;
  phone: string; // WhatsApp / Phone number
  companyName: string; // Business / Company Name
  address?: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  taxId?: string; // GSTIN or Tax Identification
  gstin?: string; // Explicit GSTIN field
}

export interface OrderRequirements {
  projectTitle?: string;
  details: string;
  timeline?: string;
  expectedDeliveryDate?: string;
  colorPreferences?: string;
  referenceUrls?: string;
  inspirationUrl?: string;
  attachedFiles?: { name: string; url: string; size?: string }[];
}

export interface OrderPaymentDetails {
  method: PaymentMethodType;
  status: PaymentStatusType;
  structure?: PaymentStructureType; // 'advance_50' | 'full_100'
  amountPaid?: number;
  remainingBalance?: number;
  isBalancePaid?: boolean;
  balanceTransactionId?: string;
  balancePaidAt?: string;
  gateway: 'razorpay_simulation' | 'stripe_simulation' | 'upi_direct' | 'bank_transfer' | string;
  transactionId?: string;
  paymentSignature?: string;
  paymentScreenshotUrl?: string;
  paidAt?: string;
  receiptUrl?: string;
  bankReference?: string;
  upiVpa?: string;
  cardLast4?: string;
  cardBrand?: string;
  failureReason?: string;
  refundReason?: string;
  refundedAt?: string;
}

export interface OrderRecord {
  id: string; // e.g. SM-001 or SMD-2026-98124
  serviceId?: string;
  serviceTitle: string;
  category: ServiceCategory | 'Custom Bundle' | 'Retainer';
  tier?: string;
  quantity: number;
  basePrice: number;
  addOns: OrderAddOnItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  taxRate: number; // e.g. 0.18 for 18% GST
  taxAmount: number;
  totalAmount: number;
  amountPaid?: number;
  remainingBalance?: number;
  paymentStructure?: PaymentStructureType;
  currency: string; // 'USD' | 'INR'

  customer: CustomerBillingDetails;
  requirements: OrderRequirements;
  payment: OrderPaymentDetails;

  agreedToTerms?: boolean;
  agreedAt?: string;

  orderStatus: OrderStatusType;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
}

export interface CouponItem {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 15 for 15% or 50 for $50
  minOrderAmount?: number;
  isActive: boolean;
  expiresAt?: string;
  maxUses?: number;
  usedCount: number;
  description?: string;
}
