import {
  ProjectItem,
  ServiceDetail,
  PricingPlan,
  ProcessStepItem,
  FaqItem,
  TestimonialItem,
  StatItem,
  SiteSettings,
  ContactInfo,
  SocialLinks,
  TechItem,
  TimelineMilestone,
  OrderRecord,
  CouponItem,
  OrderAddOnItem,
} from '../src/types';

export interface DatabaseSchema {
  version: string;
  lastUpdated: string;
  siteSettings: SiteSettings;
  contactInfo: ContactInfo;
  socialLinks: SocialLinks;
  projects: ProjectItem[];
  services: ServiceDetail[];
  pricing: PricingPlan[];
  processSteps: ProcessStepItem[];
  faqs: FaqItem[];
  testimonials: TestimonialItem[];
  stats: StatItem[];
  techStack: TechItem[];
  timelineMilestones: TimelineMilestone[];
  addOns: OrderAddOnItem[];
  adminAuth: {
    passwordHash: string;
    salt: string;
    lastUpdated: string;
  };
  inquiries: InboundInquiry[];
  orders: OrderRecord[];
  coupons: CouponItem[];
  auditLogs: AuditLogItem[];
}


export interface InboundInquiry {
  id: string;
  type: 'quote' | 'contact' | 'estimator';
  name: string;
  email: string;
  phone?: string;
  companyName?: string;
  category?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  message?: string;
  submittedAt: string;
  status: 'new' | 'reviewed' | 'archived';
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  action: string;
  details: string;
  ip?: string;
}
