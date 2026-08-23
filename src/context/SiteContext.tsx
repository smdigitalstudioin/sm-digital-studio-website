import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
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
  TimelineMilestone,
  TechItem,
  OrderAddOnItem,
} from '../types';
import {
  PROJECTS_DATA,
  SERVICES_DATA,
  PRICING_DATA,
  PROCESS_STEPS,
  FAQS_DATA,
  TESTIMONIALS_DATA,
  STATS_DATA,
  TIMELINE_DATA,
  TECH_GRID,
  DEFAULT_ADDONS,
} from '../constants/data';
import {
  fetchSiteData,
  apiUpdateSiteSettings,
  apiUpdateContactInfo,
  apiUpdateSocialLinks,
  apiAddProject,
  apiUpdateProject,
  apiDeleteProject,
  apiSyncProjects,
  apiAddService,
  apiUpdateService,
  apiDeleteService,
  apiAddPricing,
  apiUpdatePricing,
  apiDeletePricing,
  apiAddFaq,
  apiUpdateFaq,
  apiDeleteFaq,
  apiAddTestimonial,
  apiUpdateTestimonial,
  apiDeleteTestimonial,
  apiUpdateProcessSteps,
  apiUpdateStats,
  apiUpdateTechStack,
  apiUpdateTimeline,
  apiSyncAllData,
  apiResetDatabase,
  apiUpdateAddOns,
  apiAddAddOn,
  apiUpdateAddOn,
  apiDeleteAddOn,
} from '../utils/api';

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'SM DIGITAL STUDIO',
  tagline: 'DESIGN • DEVELOP • ANALYZE',
  logoUrl: '/logo.png',
  aboutTitle: 'Building Digital Solutions for Growing Businesses',
  aboutSubtitle:
    'SM DIGITAL STUDIO is an online digital studio combining creativity, technology, data, and digital content to help businesses build a stronger and more professional digital presence.',
  journeyTitle: 'From an Idea to a Digital Studio',
  journeyText1:
    'SM DIGITAL STUDIO started with a simple vision — to bring design, development, data, and digital content together under one studio. We began by exploring different areas of digital work and turning ideas into practical projects.',
  journeyText2:
    'As we continue to grow, we are building our portfolio, expanding our capabilities, and working towards helping more small and growing businesses communicate, present, and grow digitally. Every project is an opportunity to learn, create, and deliver something meaningful.',
  missionText:
    'To create practical, creative, and technology-driven digital solutions that help businesses build their brand, communicate effectively, and grow their digital presence.',
  visionText:
    'To become a trusted digital studio where businesses can access design, development, data, and digital content solutions through one reliable creative and technology partner.',
  valuesText:
    'Creativity • Quality • Transparency • Innovation • Continuous Learning • Reliability • Client Focus',
  founderText:
    'SM Digital Studio leadership combines expertise across software engineering, business intelligence analytics, and commercial graphic design.',
  foundersTitle: 'Founders & Leadership',
  founder1Name: 'Sangamithran S',
  founder1Role: 'Co-Founder & Lead Software Engineer',
  founder1Bio:
    'Specializes in full-stack web applications, interactive dashboards, and scalable digital tools. Passionate about building high-converting, clean software solutions.',
  founder1Photo: '',
  founder2Name: 'Co-Founder & Creative Director',
  founder2Role: 'Co-Founder & Head of Visual Design',
  founder2Bio:
    'Leads commercial graphic design, poster illustration, video asset creation, and brand identity. Dedicated to crafting memorable digital experiences that elevate brands.',
  founder2Photo: '',
  heroBadge: 'DESIGN • DEVELOP • ELEVATE',
  heroTitle: 'We Create Digital Experiences That Make Brands Stand Out.',
  heroSubtitle:
    'From creative posters and engaging videos to modern websites and powerful dashboards, we turn ideas into professional digital experiences designed to make an impact.',
  heroPrimaryCtaText: 'View Our Work',
  heroPrimaryCtaLink: '/portfolio',
  heroSecondaryCtaText: "Let's Work Together",
  heroSecondaryCtaLink: '/contact',
  processHeroBadge: 'Proven Methodology',
  processHeroTitle: 'Our 7-Step Working Process',
  processHeroSubtitle:
    'From initial requirement discussion to final launch and 24/7 post-delivery assistance, we follow a transparent, structured workflow.',
  processCtaText: 'Initiate Step 1: Schedule Requirement Discussion',
  processCtaLink: '/request-quote',
  servicesSectionBadge: 'Our Core Specializations',
  servicesSectionTitle: 'High-Impact Services Built for Business Growth',
  servicesSectionSubtitle:
    'From high-converting web applications to automated executive analytics and luxury branding, we engineer complete digital solutions.',
  whyChooseUsBadge: 'Why SM Digital Studio',
  whyChooseUsTitle: 'Engineered for Performance, Speed & Creative Distinction',
  whyChooseUsSubtitle:
    'We bridge software engineering, executive data analytics, and commercial graphic design into a unified, high-performing studio partner.',
  featuredProjectsBadge: 'Selected Works',
  featuredProjectsTitle: 'Featured Case Studies',
  featuredProjectsSubtitle:
    'Explore how we helped clients launch high-converting websites, automated executive dashboards, and luxury marketing campaigns.',
  ctaBannerBadge: 'Ready to Scale Your Brand?',
  ctaBannerTitle: 'Let’s Build Something Extraordinary Together',
  ctaBannerSubtitle:
    'Partner with SM DIGITAL STUDIO for high-converting web applications, automated business intelligence dashboards, and luxury graphic design.',
  ctaPrimaryText: 'Request Free Quote',
  ctaPrimaryLink: '/request-quote',
  ctaSecondaryText: 'Contact Studio',
  ctaSecondaryLink: '/contact',
  ctaTrustBadge1: 'Fast 24h Initial Response',
  ctaTrustBadge2: 'Zero Obligation Proposal',
  ctaTrustBadge3: '100% Code & Asset Ownership',

  // Checkout & Ordering Flow Settings (Steps 1-5)
  checkoutBadge: '// INSTANT DIGITAL SCOPE & CHECKOUT',
  checkoutTitle: 'Order Your Studio Solution',
  checkoutSubtitle: 'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.',
  checkoutStep1Number: '1',
  checkoutStep1Label: 'Package',
  checkoutStep1Title: 'Choose Service Category & Package',
  checkoutStep1Subtitle: 'Select your target digital deliverable and scale level.',
  checkoutStep2Number: '2',
  checkoutStep2Label: 'Add-Ons',
  checkoutStep2Title: 'Select High-Performance Add-ons & Scope',
  checkoutStep2Subtitle: 'Enhance your project with premium engineering add-ons, speed boosts, and extensions.',
  checkoutStep3Number: '3',
  checkoutStep3Label: 'Customer',
  checkoutStep3Title: 'Client & Business Information',
  checkoutStep3Subtitle: 'Please provide your official contact details and business registration info.',
  checkoutStep4Number: '4',
  checkoutStep4Label: 'Details',
  checkoutStep4Title: 'Project Details & Creative Brief',
  checkoutStep4Subtitle: 'Specify your deliverables, goals, reference links, and upload project assets.',
  checkoutStep5Number: '5',
  checkoutStep5Label: 'Payment',
  checkoutStep5Title: 'Payment Structure & Gateway Checkout',
  checkoutStep5Subtitle: 'Choose 50% advance milestone or 100% full upfront, select payment gateway, and verify checkout.',
};

const DEFAULT_CONTACT_INFO: ContactInfo = {
  email: 'contact@smdigitalstudio.com',
  phone: '+1 (555) 123-4567',
  address: 'Tech Innovation Hub, Suite 400, Global City',
  hours: 'Monday – Sunday: 9:00 AM – 9:00 PM IST',
  whatsapp: '+15551234567',
};

const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  github: 'https://github.com/sm-digital-studio',
  linkedin: 'https://linkedin.com/company/sm-digital-studio',
  instagram: 'https://instagram.com/smdigitalstudio',
  twitter: '',
};

interface SiteContextType {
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

  // Sync state
  isLoading: boolean;
  isSaving: boolean;
  lastSyncedAt: string | null;
  syncError: string | null;
  refreshFromDatabase: () => Promise<void>;

  // Updates
  updateSiteSettings: (settings: Partial<SiteSettings>) => Promise<void> | void;
  updateContactInfo: (info: Partial<ContactInfo>) => Promise<void> | void;
  updateSocialLinks: (links: Partial<SocialLinks>) => Promise<void> | void;

  // Projects
  addProject: (project: Omit<ProjectItem, 'id'> & { id?: string }) => Promise<void> | void;
  updateProject: (id: string, updated: Partial<ProjectItem>) => Promise<void> | void;
  deleteProject: (id: string) => Promise<void> | void;

  // Services
  addService: (service: Omit<ServiceDetail, 'id'> & { id?: string }) => Promise<void> | void;
  updateService: (id: string, updated: Partial<ServiceDetail>) => Promise<void> | void;
  deleteService: (id: string) => Promise<void> | void;

  // Pricing
  addPricing: (plan: Omit<PricingPlan, 'id'> & { id?: string }) => Promise<void> | void;
  updatePricing: (id: string, updated: Partial<PricingPlan>) => Promise<void> | void;
  deletePricing: (id: string) => Promise<void> | void;

  // FAQs
  addFaq: (faq: Omit<FaqItem, 'id'> & { id?: string }) => Promise<void> | void;
  updateFaq: (id: string, updated: Partial<FaqItem>) => Promise<void> | void;
  deleteFaq: (id: string) => Promise<void> | void;

  // Testimonials
  addTestimonial: (item: Omit<TestimonialItem, 'id'> & { id?: string }) => Promise<void> | void;
  updateTestimonial: (id: string, updated: Partial<TestimonialItem>) => Promise<void> | void;
  deleteTestimonial: (id: string) => Promise<void> | void;

  // Process Steps CRUD
  addProcessStep: (step: Omit<ProcessStepItem, 'stepNumber'> & { stepNumber?: number }) => Promise<void> | void;
  updateProcessStep: (stepNumber: number, updated: Partial<ProcessStepItem>) => Promise<void> | void;
  deleteProcessStep: (stepNumber: number) => Promise<void> | void;
  updateProcessSteps: (steps: ProcessStepItem[]) => Promise<void> | void;
  reorderProcessSteps: (fromIndex: number, toIndex: number) => Promise<void> | void;
  resetProcessSteps: () => Promise<void> | void;

  // Stats
  updateStats: (stats: StatItem[]) => Promise<void> | void;
  updateStatItem: (index: number, updated: Partial<StatItem>) => Promise<void> | void;

  // Timeline
  addTimelineMilestone: (item: Omit<TimelineMilestone, 'id'> & { id?: string }) => Promise<void> | void;
  updateTimelineMilestone: (id: string, updated: Partial<TimelineMilestone>) => Promise<void> | void;
  deleteTimelineMilestone: (id: string) => Promise<void> | void;
  updateTimelineMilestones: (milestones: TimelineMilestone[]) => Promise<void> | void;

  // Tech Stack / Tools
  addTechItem: (item: Omit<TechItem, 'id'> & { id?: string }) => Promise<void> | void;
  updateTechItem: (id: string, updated: Partial<TechItem>) => Promise<void> | void;
  deleteTechItem: (id: string) => Promise<void> | void;
  updateTechStack: (stack: TechItem[]) => Promise<void> | void;

  // Add-Ons & Checkout Options
  addOns: OrderAddOnItem[];
  updateAddOns: (items: OrderAddOnItem[]) => Promise<void> | void;
  addAddOnItem: (item: Omit<OrderAddOnItem, 'id'> & { id?: string }) => Promise<void> | void;
  updateAddOnItem: (id: string, updated: Partial<OrderAddOnItem>) => Promise<void> | void;
  deleteAddOnItem: (id: string) => Promise<void> | void;
  resetAddOns: () => Promise<void> | void;

  // Backup & Restore
  exportAllData: () => string;
  importAllData: (jsonData: string) => Promise<{ success: boolean; message: string }> | { success: boolean; message: string };

  // Reset
  resetToDefaults: () => Promise<void> | void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [contactInfo, setContactInfo] = useState<ContactInfo>(DEFAULT_CONTACT_INFO);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>(DEFAULT_SOCIAL_LINKS);
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    PROJECTS_DATA.map((p) => ({ ...p, isPublished: p.isPublished ?? true }))
  );
  const [services, setServices] = useState<ServiceDetail[]>(() =>
    SERVICES_DATA.map((s) => ({ ...s, isPublished: true }))
  );
  const [pricing, setPricing] = useState<PricingPlan[]>(() =>
    PRICING_DATA.map((p) => ({ ...p, isPublished: true }))
  );
  const [processSteps, setProcessSteps] = useState<ProcessStepItem[]>(() =>
    PROCESS_STEPS.map((ps) => ({ ...ps, isPublished: true }))
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(() =>
    FAQS_DATA.map((f) => ({ ...f, isPublished: true }))
  );
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() =>
    TESTIMONIALS_DATA.map((t) => ({ ...t, isPublished: true }))
  );
  const [stats, setStats] = useState<StatItem[]>(STATS_DATA);
  const [timelineMilestones, setTimelineMilestones] = useState<TimelineMilestone[]>(() =>
    TIMELINE_DATA.map((t) => ({ ...t, isPublished: true }))
  );
  const [techStack, setTechStack] = useState<TechItem[]>(() =>
    TECH_GRID.map((tg) => ({ ...tg, isPublished: true }))
  );
  const [addOns, setAddOns] = useState<OrderAddOnItem[]>(() => DEFAULT_ADDONS);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Fetch production site data from the central API database
  const loadProductionData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchSiteData();
      if (data) {
        if (data.siteSettings) setSiteSettings(data.siteSettings);
        if (data.contactInfo) setContactInfo(data.contactInfo);
        if (data.socialLinks) setSocialLinks(data.socialLinks);
        if (Array.isArray(data.projects)) setProjects(data.projects);
        if (Array.isArray(data.services)) setServices(data.services);
        if (Array.isArray(data.pricing)) setPricing(data.pricing);
        if (Array.isArray(data.processSteps)) setProcessSteps(data.processSteps);
        if (Array.isArray(data.faqs)) setFaqs(data.faqs);
        if (Array.isArray(data.testimonials)) setTestimonials(data.testimonials);
        if (Array.isArray(data.stats)) setStats(data.stats);
        if (Array.isArray(data.techStack)) setTechStack(data.techStack);
        if (Array.isArray(data.timelineMilestones)) setTimelineMilestones(data.timelineMilestones);
        if (Array.isArray(data.addOns) && data.addOns.length > 0) setAddOns(data.addOns);
        setLastSyncedAt(new Date().toLocaleTimeString());
        setSyncError(null);
      }
    } catch (err: any) {
      console.warn('[SiteContext] Using fallback constants, API fetch error:', err.message);
      setSyncError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Hydrate on mount and on tab focus / visibility change
  useEffect(() => {
    loadProductionData();

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        loadProductionData();
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [loadProductionData]);

  // Site Settings
  const updateSiteSettings = async (settings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...settings }));
    try {
      setIsSaving(true);
      await apiUpdateSiteSettings(settings);
      setLastSyncedAt(new Date().toLocaleTimeString());
      setSyncError(null);
    } catch (err: any) {
      console.error('[SiteContext] Failed to persist site settings to server:', err);
      setSyncError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Contact Info
  const updateContactInfo = async (info: Partial<ContactInfo>) => {
    setContactInfo((prev) => ({ ...prev, ...info }));
    try {
      setIsSaving(true);
      await apiUpdateContactInfo(info);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to persist contact info:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Social Links
  const updateSocialLinks = async (links: Partial<SocialLinks>) => {
    setSocialLinks((prev) => ({ ...prev, ...links }));
    try {
      setIsSaving(true);
      await apiUpdateSocialLinks(links);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to persist social links:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Projects CRUD
  const addProject = async (project: Omit<ProjectItem, 'id'> & { id?: string }) => {
    const newProj: ProjectItem = {
      ...project,
      id: project.id || `proj-${Date.now()}`,
      isPublished: project.isPublished !== undefined ? project.isPublished : true,
      tags: project.tags || [],
      galleryImages: project.galleryImages || [],
    };
    setProjects((prev) => [newProj, ...prev]);
    try {
      setIsSaving(true);
      await apiAddProject(newProj);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add project to server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateProject = async (id: string, updated: Partial<ProjectItem>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    try {
      setIsSaving(true);
      await apiUpdateProject(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update project on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProject = async (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    try {
      setIsSaving(true);
      await apiDeleteProject(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete project on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Services CRUD
  const addService = async (service: Omit<ServiceDetail, 'id'> & { id?: string }) => {
    const newServ: ServiceDetail = {
      ...service,
      id: service.id || `serv-${Date.now()}`,
      isPublished: service.isPublished !== undefined ? service.isPublished : true,
      deliverables: service.deliverables || [],
      technologies: service.technologies || [],
      idealFor: service.idealFor || [],
    };
    setServices((prev) => [...prev, newServ]);
    try {
      setIsSaving(true);
      await apiAddService(newServ);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add service to server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateService = async (id: string, updated: Partial<ServiceDetail>) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));
    try {
      setIsSaving(true);
      await apiUpdateService(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update service on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteService = async (id: string) => {
    setServices((prev) => prev.filter((s) => s.id !== id));
    try {
      setIsSaving(true);
      await apiDeleteService(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete service on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Pricing CRUD
  const addPricing = async (plan: Omit<PricingPlan, 'id'> & { id?: string }) => {
    const newPlan: PricingPlan = {
      ...plan,
      id: plan.id || `price-${Date.now()}`,
      isPublished: plan.isPublished !== undefined ? plan.isPublished : true,
      features: plan.features || [],
    };
    setPricing((prev) => [...prev, newPlan]);
    try {
      setIsSaving(true);
      await apiAddPricing(newPlan);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add pricing to server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updatePricing = async (id: string, updated: Partial<PricingPlan>) => {
    setPricing((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
    try {
      setIsSaving(true);
      await apiUpdatePricing(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update pricing on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deletePricing = async (id: string) => {
    setPricing((prev) => prev.filter((p) => p.id !== id));
    try {
      setIsSaving(true);
      await apiDeletePricing(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete pricing on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // FAQs CRUD
  const addFaq = async (faq: Omit<FaqItem, 'id'> & { id?: string }) => {
    const newFaq: FaqItem = {
      ...faq,
      id: faq.id || `faq-${Date.now()}`,
      isPublished: faq.isPublished !== undefined ? faq.isPublished : true,
    };
    setFaqs((prev) => [...prev, newFaq]);
    try {
      setIsSaving(true);
      await apiAddFaq(newFaq);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add FAQ on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateFaq = async (id: string, updated: Partial<FaqItem>) => {
    setFaqs((prev) => prev.map((f) => (f.id === id ? { ...f, ...updated } : f)));
    try {
      setIsSaving(true);
      await apiUpdateFaq(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update FAQ on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteFaq = async (id: string) => {
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    try {
      setIsSaving(true);
      await apiDeleteFaq(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete FAQ on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Testimonials CRUD
  const addTestimonial = async (item: Omit<TestimonialItem, 'id'> & { id?: string }) => {
    const newTest: TestimonialItem = {
      ...item,
      id: item.id || `test-${Date.now()}`,
      isPublished: item.isPublished !== undefined ? item.isPublished : true,
    };
    setTestimonials((prev) => [...prev, newTest]);
    try {
      setIsSaving(true);
      await apiAddTestimonial(newTest);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add testimonial on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTestimonial = async (id: string, updated: Partial<TestimonialItem>) => {
    setTestimonials((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
    try {
      setIsSaving(true);
      await apiUpdateTestimonial(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update testimonial on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteTestimonial = async (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    try {
      setIsSaving(true);
      await apiDeleteTestimonial(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete testimonial on server:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Process Steps
  const addProcessStep = async (step: Omit<ProcessStepItem, 'stepNumber'> & { stepNumber?: number }) => {
    const nextNumber = step.stepNumber || processSteps.length + 1;
    const newStep: ProcessStepItem = {
      ...step,
      stepNumber: nextNumber,
      isPublished: step.isPublished !== undefined ? step.isPublished : true,
    };
    const updated = [...processSteps, newStep];
    setProcessSteps(updated);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to persist process step:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateProcessStep = async (stepNumber: number, updated: Partial<ProcessStepItem>) => {
    const nextList = processSteps.map((ps) => (ps.stepNumber === stepNumber ? { ...ps, ...updated } : ps));
    setProcessSteps(nextList);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(nextList);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update process step:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProcessStep = async (stepNumber: number) => {
    const filtered = processSteps.filter((ps) => ps.stepNumber !== stepNumber);
    const renumbered = filtered.map((ps, idx) => ({ ...ps, stepNumber: idx + 1 }));
    setProcessSteps(renumbered);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(renumbered);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete process step:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateProcessSteps = async (steps: ProcessStepItem[]) => {
    setProcessSteps(steps);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(steps);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update process steps:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const reorderProcessSteps = async (fromIndex: number, toIndex: number) => {
    if (fromIndex < 0 || fromIndex >= processSteps.length || toIndex < 0 || toIndex >= processSteps.length) {
      return;
    }
    const updated = [...processSteps];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    const renumbered = updated.map((item, idx) => ({ ...item, stepNumber: idx + 1 }));
    setProcessSteps(renumbered);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(renumbered);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to reorder process steps:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const resetProcessSteps = async () => {
    const initial = PROCESS_STEPS.map((ps) => ({ ...ps, isPublished: true }));
    setProcessSteps(initial);
    try {
      setIsSaving(true);
      await apiUpdateProcessSteps(initial);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to reset process steps:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Stats
  const updateStats = async (newStats: StatItem[]) => {
    setStats(newStats);
    try {
      setIsSaving(true);
      await apiUpdateStats(newStats);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update stats:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateStatItem = async (index: number, updated: Partial<StatItem>) => {
    const updatedList = stats.map((s, idx) => (idx === index ? { ...s, ...updated } : s));
    setStats(updatedList);
    try {
      setIsSaving(true);
      await apiUpdateStats(updatedList);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update stat item:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Timeline
  const addTimelineMilestone = async (item: Omit<TimelineMilestone, 'id'> & { id?: string }) => {
    const newMilestone: TimelineMilestone = {
      ...item,
      id: item.id || `tl-${Date.now()}`,
      isPublished: item.isPublished !== undefined ? item.isPublished : true,
    };
    const updated = [...timelineMilestones, newMilestone];
    setTimelineMilestones(updated);
    try {
      setIsSaving(true);
      await apiUpdateTimeline(updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add timeline milestone:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTimelineMilestone = async (id: string, updated: Partial<TimelineMilestone>) => {
    const list = timelineMilestones.map((m) => (m.id === id ? { ...m, ...updated } : m));
    setTimelineMilestones(list);
    try {
      setIsSaving(true);
      await apiUpdateTimeline(list);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update timeline milestone:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteTimelineMilestone = async (id: string) => {
    const list = timelineMilestones.filter((m) => m.id !== id);
    setTimelineMilestones(list);
    try {
      setIsSaving(true);
      await apiUpdateTimeline(list);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete timeline milestone:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTimelineMilestones = async (milestones: TimelineMilestone[]) => {
    setTimelineMilestones(milestones);
    try {
      setIsSaving(true);
      await apiUpdateTimeline(milestones);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update timeline:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Tech Stack
  const addTechItem = async (item: Omit<TechItem, 'id'> & { id?: string }) => {
    const newItem: TechItem = {
      ...item,
      id: item.id || `tech-${Date.now()}`,
      isPublished: item.isPublished !== undefined ? item.isPublished : true,
    };
    const list = [...techStack, newItem];
    setTechStack(list);
    try {
      setIsSaving(true);
      await apiUpdateTechStack(list);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add tech stack item:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTechItem = async (id: string, updated: Partial<TechItem>) => {
    const list = techStack.map((t) => (t.id === id ? { ...t, ...updated } : t));
    setTechStack(list);
    try {
      setIsSaving(true);
      await apiUpdateTechStack(list);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update tech item:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteTechItem = async (id: string) => {
    const list = techStack.filter((t) => t.id !== id);
    setTechStack(list);
    try {
      setIsSaving(true);
      await apiUpdateTechStack(list);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete tech item:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateTechStack = async (stack: TechItem[]) => {
    setTechStack(stack);
    try {
      setIsSaving(true);
      await apiUpdateTechStack(stack);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update tech stack:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Add-Ons Operations
  const updateAddOns = async (items: OrderAddOnItem[]) => {
    setAddOns(items);
    try {
      setIsSaving(true);
      await apiUpdateAddOns(items);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update add-ons:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const addAddOnItem = async (item: Omit<OrderAddOnItem, 'id'> & { id?: string }) => {
    const tempId = item.id || `addon-${Date.now()}`;
    const newAddOn: OrderAddOnItem = { ...item, id: tempId, isActive: item.isActive !== false };
    setAddOns((prev) => [...prev, newAddOn]);
    try {
      setIsSaving(true);
      const created = await apiAddAddOn(item);
      if (created) {
        setAddOns((prev) => prev.map((a) => (a.id === tempId ? created : a)));
      }
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to add add-on:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const updateAddOnItem = async (id: string, updated: Partial<OrderAddOnItem>) => {
    setAddOns((prev) => prev.map((a) => (a.id === id ? { ...a, ...updated } : a)));
    try {
      setIsSaving(true);
      await apiUpdateAddOn(id, updated);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to update add-on:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteAddOnItem = async (id: string) => {
    setAddOns((prev) => prev.filter((a) => a.id !== id));
    try {
      setIsSaving(true);
      await apiDeleteAddOn(id);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to delete add-on:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const resetAddOns = async () => {
    setAddOns(DEFAULT_ADDONS);
    try {
      setIsSaving(true);
      await apiUpdateAddOns(DEFAULT_ADDONS);
      setLastSyncedAt(new Date().toLocaleTimeString());
    } catch (err: any) {
      console.error('[SiteContext] Failed to reset add-ons:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Export / Import
  const exportAllData = () => {
    return JSON.stringify(
      {
        siteSettings,
        contactInfo,
        socialLinks,
        projects,
        services,
        pricing,
        processSteps,
        faqs,
        testimonials,
        stats,
        techStack,
        timelineMilestones,
        addOns,
        exportVersion: '3.0-production-db',
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
  };

  const importAllData = async (jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.siteSettings) setSiteSettings(parsed.siteSettings);
      if (parsed.contactInfo) setContactInfo(parsed.contactInfo);
      if (parsed.socialLinks) setSocialLinks(parsed.socialLinks);
      if (Array.isArray(parsed.projects)) setProjects(parsed.projects);
      if (Array.isArray(parsed.services)) setServices(parsed.services);
      if (Array.isArray(parsed.pricing)) setPricing(parsed.pricing);
      if (Array.isArray(parsed.processSteps)) setProcessSteps(parsed.processSteps);
      if (Array.isArray(parsed.faqs)) setFaqs(parsed.faqs);
      if (Array.isArray(parsed.testimonials)) setTestimonials(parsed.testimonials);
      if (Array.isArray(parsed.stats)) setStats(parsed.stats);
      if (Array.isArray(parsed.techStack)) setTechStack(parsed.techStack);
      if (Array.isArray(parsed.timelineMilestones)) setTimelineMilestones(parsed.timelineMilestones);
      if (Array.isArray(parsed.addOns)) setAddOns(parsed.addOns);

      setIsSaving(true);
      await apiSyncAllData(parsed);
      setLastSyncedAt(new Date().toLocaleTimeString());
      return { success: true, message: 'All site data saved to centralized production database!' };
    } catch (err: any) {
      return { success: false, message: err.message || 'Invalid JSON format' };
    } finally {
      setIsSaving(false);
    }
  };

  const resetToDefaults = async () => {
    try {
      setIsSaving(true);
      await apiResetDatabase();
      await loadProductionData();
    } catch (err: any) {
      console.error('[SiteContext] Error resetting database:', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SiteContext.Provider
      value={{
        siteSettings,
        contactInfo,
        socialLinks,
        projects,
        services,
        pricing,
        processSteps,
        faqs,
        testimonials,
        stats,
        techStack,
        timelineMilestones,
        addOns,
        isLoading,
        isSaving,
        lastSyncedAt,
        syncError,
        refreshFromDatabase: loadProductionData,
        updateSiteSettings,
        updateContactInfo,
        updateSocialLinks,
        addProject,
        updateProject,
        deleteProject,
        addService,
        updateService,
        deleteService,
        addPricing,
        updatePricing,
        deletePricing,
        addFaq,
        updateFaq,
        deleteFaq,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addProcessStep,
        updateProcessStep,
        deleteProcessStep,
        updateProcessSteps,
        reorderProcessSteps,
        resetProcessSteps,
        updateStats,
        updateStatItem,
        addTimelineMilestone,
        updateTimelineMilestone,
        deleteTimelineMilestone,
        updateTimelineMilestones,
        addTechItem,
        updateTechItem,
        deleteTechItem,
        updateTechStack,
        updateAddOns,
        addAddOnItem,
        updateAddOnItem,
        deleteAddOnItem,
        resetAddOns,
        exportAllData,
        importAllData,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};

export const useSiteContext = useSite;
