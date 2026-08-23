import fs from 'fs';
import path from 'path';
import { db } from '../src/db/index.ts';
import {
  users,
  orders,
  payments,
  inquiries,
  projects,
  pricing,
  siteSettings,
  techStack,
  timelineMilestones,
  auditLogs,
} from '../src/db/schema.ts';
import { eq, desc } from 'drizzle-orm';
import { hashPassword, verifyPassword } from './auth.ts';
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
} from '../src/constants/data.ts';
import {
  SiteSettings,
  ContactInfo,
  SocialLinks,
  ProjectItem,
  ServiceDetail,
  PricingPlan,
  ProcessStepItem,
  FaqItem,
  TestimonialItem,
  StatItem,
  TechItem,
  TimelineMilestone,
  OrderRecord,
  CouponItem,
  OrderAddOnItem,
  OrderLifecycleStage,
  AuditLogItem,
} from '../src/types/index.ts';

const DATA_DIR = path.join(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const STORAGE_FILE = path.join(DATA_DIR, 'studio_store.json');

// In-memory cache for fast sync lookups with persistent disk backup & database synchronization
class DatabaseManager {
  private initialized = false;
  private isDbAvailable = false;

  // In-memory state
  private memorySettings: Record<string, any> = {
    general: {
      siteName: 'SM DIGITAL STUDIO',
      tagline: 'DESIGN • DEVELOP • ANALYZE — Creative design. Modern technology. Meaningful business solutions.',
      heroBadge: 'CREATIVE • TECHNOLOGY • ANALYTICS',
      heroTitle: 'Build. Design. Analyze.',
      heroSubtitle:
        'Digital solutions built for businesses that want to look better, work smarter, and grow faster.',
      heroPrimaryCtaText: 'Get a Quote',
      heroPrimaryCtaLink: '/request-quote',
      heroSecondaryCtaText: 'Explore Our Work',
      heroSecondaryCtaLink: '/portfolio',
      aboutTitle: 'Building Digital Solutions with Design, Technology & Data',
      aboutSubtitle:
        'SM DIGITAL STUDIO is a digital solutions studio focused on creating modern websites, intelligent dashboards, impactful visual designs, and professional video content for businesses and growing brands.',
      journeyTitle: 'From a Creative Studio to a Digital Solutions Partner',
      journeyText1:
        'SM DIGITAL STUDIO began with a simple goal: bring creative design and practical technology together to help businesses build a stronger digital presence. What started with visual design has expanded into website development, business intelligence dashboards, and professional video solutions.',
      journeyText2:
        'Today, we combine design thinking, modern web technologies, analytics, and visual storytelling to deliver practical digital solutions. As we continue to grow, our focus remains on quality, transparency, continuous learning, and creating measurable value for every client.',
      missionText:
        'To create accessible, modern, and effective digital solutions that help businesses communicate better, operate smarter, and grow with confidence.',
      visionText:
        'To become a trusted digital solutions partner for businesses by combining creative thinking, modern technology, and data-driven insights.',
      valuesText:
        'Client First • Quality & Craft • Transparency • Innovation • Continuous Learning • Business Impact',
      founderText:
        'A hands-on creative and technology team focused on building practical digital solutions with thoughtful design, modern development, and data-driven thinking.',
      foundersTitle: 'Meet the People Behind SM DIGITAL STUDIO',
      founder1Name: 'Sangamithran S.',
      founder1Role: 'Co-Founder & Technology Lead',
      founder1Bio:
        'Focused on web development, data analytics, and emerging technologies, Sangamithran leads the technical direction of SM DIGITAL STUDIO. He works across modern web technologies, business intelligence, and digital product development with a focus on building practical and scalable solutions.',
      founder1Quote: 'Build with purpose. Learn continuously. Create work that delivers real value.',
      founder1Photo: '',
      founder2Name: 'Mukesh Kumar S',
      founder2Role: 'Co-Founder & Creative Lead',
      founder2Bio:
        'Leads the creative direction of SM DIGITAL STUDIO, focusing on visual communication, graphic design, branding, and digital content. With an emphasis on clean and purposeful design, the creative team works to turn business ideas into engaging visual experiences.',
      founder2Quote: 'Good design doesn\'t just look better—it communicates better.',
      founder2Photo: '',
      checkoutBadge: '// SM DIGITAL STUDIO • DIRECT CHECKOUT',
      checkoutTitle: 'Order Your Studio Solution',
      checkoutSubtitle:
        'Transparent pricing, instant checkout, verified encryption, and dedicated engineering handover.',
      checkoutStep1Number: '1',
      checkoutStep1Label: 'Package',
      checkoutStep1Title: 'Choose Service Category & Package',
      checkoutStep1Subtitle: 'Select your target digital deliverable and scale level.',
      checkoutStep2Number: '2',
      checkoutStep2Label: 'Add-Ons',
      checkoutStep2Title: 'Select High-Performance Add-ons & Scope',
      checkoutStep2Subtitle:
        'Select optional high-value add-ons and engineering upgrades to supercharge your project deliverables.',
      checkoutStep3Number: '3',
      checkoutStep3Label: 'Customer',
      checkoutStep3Title: 'Client & Business Information',
      checkoutStep3Subtitle:
        'Please provide your official contact details and business registration info.',
      checkoutStep4Number: '4',
      checkoutStep4Label: 'Details',
      checkoutStep4Title: 'Project Details & Creative Brief',
      checkoutStep4Subtitle:
        'Specify your deliverables, goals, reference links, and upload project assets.',
      checkoutStep5Number: '5',
      checkoutStep5Label: 'Payment',
      checkoutStep5Title: 'Payment Structure & Gateway Checkout',
      checkoutStep5Subtitle:
        'Pay seamlessly using Google Pay, PhonePe, Paytm, or any UPI App with dynamic amount QR code.',
    },
    contact: {
      email: 'Sangamithran.s2008@gmail.com',
      phone: '+91 6385205126',
      address: 'Chennai, Tamil Nadu, India',
      hours: 'Mon – Sat: 9:00 AM – 8:00 PM IST',
      whatsapp: '+916385205126',
    },
    social: {
      github: 'https://github.com/Sangamithran2008',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com/smdigitalstudio',
      twitter: 'https://twitter.com',
    },
    admin_auth: {
      ...hashPassword('admin123'),
      lastUpdated: new Date().toISOString(),
    },
    services: SERVICES_DATA,
    faqs: FAQS_DATA,
    testimonials: TESTIMONIALS_DATA,
    stats: STATS_DATA,
    process_steps: PROCESS_STEPS,
    add_ons: DEFAULT_ADDONS,
  };

  private memoryProjects: ProjectItem[] = [...PROJECTS_DATA];
  private memoryPricing: PricingPlan[] = [...PRICING_DATA];
  private memoryTech: TechItem[] = [...TECH_GRID];
  private memoryTimeline: TimelineMilestone[] = [...TIMELINE_DATA];
  private memoryOrders: Map<string, any> = new Map();
  private memoryInquiries: any[] = [];
  private memoryPayments: any[] = [];
  private memoryAuditLogs: AuditLogItem[] = [];
  private mediaStore: Record<string, string> = {};

  private persistToDisk() {
    try {
      const stateToPersist = {
        settings: this.memorySettings,
        projects: this.memoryProjects,
        pricing: this.memoryPricing,
        tech: this.memoryTech,
        timeline: this.memoryTimeline,
        orders: Array.from(this.memoryOrders.entries()),
        inquiries: this.memoryInquiries,
        payments: this.memoryPayments,
        auditLogs: this.memoryAuditLogs.slice(0, 100),
        mediaStore: this.mediaStore,
        savedAt: new Date().toISOString(),
      };
      fs.writeFileSync(STORAGE_FILE, JSON.stringify(stateToPersist, null, 2), 'utf-8');
    } catch (e: any) {
      console.warn('[SM STUDIO] Disk persistence warning:', e.message);
    }
  }

  private loadFromDisk() {
    try {
      if (fs.existsSync(STORAGE_FILE)) {
        const raw = fs.readFileSync(STORAGE_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed.settings) {
          this.memorySettings = { ...this.memorySettings, ...parsed.settings };
          if (
            !this.memorySettings.stats ||
            this.memorySettings.stats.length === 0 ||
            this.memorySettings.stats[0]?.label === 'Projects Delivered' ||
            this.memorySettings.stats[0]?.label === 'Creative Projects'
          ) {
            this.memorySettings.stats = STATS_DATA;
          }
        }
        if (Array.isArray(parsed.projects) && parsed.projects.length > 0) this.memoryProjects = parsed.projects;
        if (Array.isArray(parsed.pricing) && parsed.pricing.length > 0) this.memoryPricing = parsed.pricing;
        if (Array.isArray(parsed.tech) && parsed.tech.length > 0) this.memoryTech = parsed.tech;
        if (Array.isArray(parsed.timeline) && parsed.timeline.length > 0) this.memoryTimeline = parsed.timeline;
        if (Array.isArray(parsed.orders)) {
          this.memoryOrders = new Map(parsed.orders);
        }
        if (Array.isArray(parsed.inquiries)) this.memoryInquiries = parsed.inquiries;
        if (Array.isArray(parsed.payments)) this.memoryPayments = parsed.payments;
        if (Array.isArray(parsed.auditLogs)) this.memoryAuditLogs = parsed.auditLogs;
        if (parsed.mediaStore && typeof parsed.mediaStore === 'object') {
          this.mediaStore = parsed.mediaStore;
          // Re-hydrate any missing images back to /uploads/ folder
          try {
            if (!fs.existsSync(UPLOADS_DIR)) {
              fs.mkdirSync(UPLOADS_DIR, { recursive: true });
            }
            for (const [url, base64] of Object.entries(this.mediaStore)) {
              const fname = url.replace('/uploads/', '');
              const fpath = path.join(UPLOADS_DIR, fname);
              if (!fs.existsSync(fpath) && base64) {
                const matches = (base64 as string).match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
                const buf = matches ? Buffer.from(matches[2], 'base64') : Buffer.from(base64 as string, 'base64');
                fs.writeFileSync(fpath, buf);
              }
            }
          } catch (mErr) {
            console.warn('[SM STUDIO] Media re-hydration warning:', mErr);
          }
        }
        console.log('[SM STUDIO] Restored persistent studio state from server disk.');
      }
    } catch (e: any) {
      console.warn('[SM STUDIO] Disk load warning:', e.message);
    }
  }

  async initialize() {
    if (this.initialized) return;
    this.initialized = true;

    // First load from disk to ensure cross-device consistency immediately
    this.loadFromDisk();

    try {
      // Test DB connection
      const existingSettings = await db.select().from(siteSettings).where(eq(siteSettings.key, 'general'));
      this.isDbAvailable = true;

      if (existingSettings.length === 0) {
        await db.insert(siteSettings).values([
          { key: 'general', value: JSON.stringify(this.memorySettings.general) },
          { key: 'contact', value: JSON.stringify(this.memorySettings.contact) },
          { key: 'social', value: JSON.stringify(this.memorySettings.social) },
          { key: 'admin_auth', value: JSON.stringify(this.memorySettings.admin_auth) },
          { key: 'services', value: JSON.stringify(this.memorySettings.services || SERVICES_DATA) },
          { key: 'faqs', value: JSON.stringify(this.memorySettings.faqs || FAQS_DATA) },
          { key: 'testimonials', value: JSON.stringify(this.memorySettings.testimonials || TESTIMONIALS_DATA) },
          { key: 'stats', value: JSON.stringify(this.memorySettings.stats || STATS_DATA) },
          { key: 'process_steps', value: JSON.stringify(this.memorySettings.process_steps || PROCESS_STEPS) },
          { key: 'add_ons', value: JSON.stringify(this.memorySettings.add_ons || DEFAULT_ADDONS) },
        ]);
      } else {
        // Read DB settings and merge
        const all = await db.select().from(siteSettings);
        all.forEach((row) => {
          try {
            this.memorySettings[row.key] = JSON.parse(row.value);
          } catch {
            this.memorySettings[row.key] = row.value;
          }
        });

        // Upgrade legacy stats to new standard 5 metrics if detected
        if (
          !this.memorySettings.stats ||
          this.memorySettings.stats.length === 0 ||
          this.memorySettings.stats[0]?.label === 'Projects Delivered' ||
          this.memorySettings.stats[0]?.label === 'Creative Projects'
        ) {
          this.memorySettings.stats = STATS_DATA;
          try {
            await db
              .insert(siteSettings)
              .values({
                key: 'stats',
                value: JSON.stringify(STATS_DATA),
                updatedAt: new Date(),
              })
              .onConflictDoUpdate({
                target: siteSettings.key,
                set: { value: JSON.stringify(STATS_DATA), updatedAt: new Date() },
              });
          } catch (e) {}
        }
      }

      // Seed Projects if DB empty, else load
      const existingProjects = await db.select().from(projects);
      if (existingProjects.length === 0) {
        for (let i = 0; i < this.memoryProjects.length; i++) {
          const p = this.memoryProjects[i];
          await db.insert(projects).values({
            id: p.id,
            title: p.title,
            category: p.category,
            subcategory: p.subcategory || '',
            image: p.image,
            shortDescription: p.shortDescription || p.title,
            longDescription: p.longDescription || p.shortDescription || '',
            tags: JSON.stringify(p.tags || []),
            liveUrl: p.liveUrl || '',
            githubUrl: p.githubUrl || '',
            isFeatured: Boolean(p.isFeatured),
            isPublished: p.isPublished !== false,
            orderIndex: i,
          });
        }
      } else {
        this.memoryProjects = existingProjects.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category as any,
          subcategory: p.subcategory || '',
          image: p.image,
          shortDescription: p.shortDescription,
          longDescription: p.longDescription || '',
          tags: JSON.parse(p.tags || '[]'),
          liveUrl: p.liveUrl || undefined,
          githubUrl: p.githubUrl || undefined,
          isFeatured: p.isFeatured,
          isPublished: p.isPublished,
        }));
      }

      // Seed Pricing if DB empty, else load
      const existingPricing = await db.select().from(pricing);
      if (existingPricing.length === 0) {
        for (let i = 0; i < this.memoryPricing.length; i++) {
          const plan = this.memoryPricing[i];
          await db.insert(pricing).values({
            id: plan.id,
            category: plan.category,
            tier: plan.tier,
            title: plan.title,
            price: plan.price,
            deliveryTime: plan.deliveryTime,
            revisions: plan.revisions,
            description: plan.description,
            features: JSON.stringify(plan.features || []),
            popular: Boolean(plan.popular),
            isPublished: plan.isPublished !== false,
            orderIndex: i,
          });
        }
      } else {
        this.memoryPricing = existingPricing.map((pr) => ({
          id: pr.id,
          category: pr.category as any,
          tier: pr.tier as any,
          title: pr.title,
          price: pr.price,
          deliveryTime: pr.deliveryTime,
          revisions: pr.revisions,
          description: pr.description,
          features: JSON.parse(pr.features || '[]'),
          popular: pr.popular,
          isPublished: pr.isPublished,
        }));
      }

      // Seed Tech Stack if empty, else load
      const existingTech = await db.select().from(techStack);
      if (existingTech.length === 0) {
        for (let i = 0; i < this.memoryTech.length; i++) {
          const t = this.memoryTech[i];
          await db.insert(techStack).values({
            id: t.id,
            name: t.name,
            category: t.category,
            subtitle: t.subtitle || '',
            experienceLevel: t.experienceLevel || 'Intermediate (Proficient)',
            isPublished: t.isPublished !== false,
            orderIndex: i,
          });
        }
      } else {
        this.memoryTech = existingTech.map((t) => ({
          id: t.id,
          name: t.name,
          category: t.category,
          subtitle: t.subtitle || '',
          experienceLevel: t.experienceLevel,
          isPublished: t.isPublished,
        }));
      }

      // Seed Timeline if empty, else load
      const existingTimeline = await db.select().from(timelineMilestones);
      if (existingTimeline.length === 0) {
        for (let i = 0; i < this.memoryTimeline.length; i++) {
          const item = this.memoryTimeline[i];
          await db.insert(timelineMilestones).values({
            id: item.id,
            period: item.year,
            title: item.title,
            description: item.desc,
            isPublished: item.isPublished !== false,
            orderIndex: i,
          });
        }
      } else {
        this.memoryTimeline = existingTimeline.map((tm) => ({
          id: tm.id,
          year: tm.period,
          title: tm.title,
          desc: tm.description,
          isPublished: tm.isPublished,
        }));
      }

      console.log('[SM DIGITAL STUDIO] PostgreSQL Database connected and synchronized.');
      this.persistToDisk();
    } catch (error: any) {
      this.isDbAvailable = false;
      console.warn(
        `[SM DIGITAL STUDIO] Database offline or pending configuration. Persistent file store active.`
      );
    }
  }

  // ==========================================
  // AUDIT TRAIL LOGGING
  // ==========================================
  async recordAuditLog(log: {
    actor: string;
    action: string;
    entityType: string;
    entityId: string;
    oldValue?: any;
    newValue?: any;
    details?: string;
  }) {
    const logItem: AuditLogItem = {
      id: Date.now(),
      actor: log.actor || 'Sangamithran (Admin)',
      action: log.action,
      entityType: log.entityType,
      entityId: log.entityId,
      oldValue: log.oldValue ? (typeof log.oldValue === 'object' ? JSON.stringify(log.oldValue) : String(log.oldValue)) : undefined,
      newValue: log.newValue ? (typeof log.newValue === 'object' ? JSON.stringify(log.newValue) : String(log.newValue)) : undefined,
      details: log.details || undefined,
      timestamp: new Date().toISOString(),
    };

    this.memoryAuditLogs.unshift(logItem);
    if (this.memoryAuditLogs.length > 200) this.memoryAuditLogs.pop();
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.insert(auditLogs).values({
          actor: logItem.actor,
          action: logItem.action,
          entityType: logItem.entityType,
          entityId: logItem.entityId,
          oldValue: logItem.oldValue || null,
          newValue: logItem.newValue || null,
          details: logItem.details || '',
        });
      } catch (e) {}
    }
  }

  async getAuditLogs(): Promise<AuditLogItem[]> {
    if (this.isDbAvailable) {
      try {
        const logs = await db.select().from(auditLogs).orderBy(desc(auditLogs.timestamp)).limit(200);
        return logs.map((l) => ({
          id: l.id,
          actor: l.actor,
          action: l.action,
          entityType: l.entityType,
          entityId: l.entityId,
          oldValue: l.oldValue || undefined,
          newValue: l.newValue || undefined,
          details: l.details || undefined,
          timestamp: l.timestamp ? l.timestamp.toISOString() : new Date().toISOString(),
        }));
      } catch (error) {}
    }
    return this.memoryAuditLogs;
  }

  // ==========================================
  // PUBLIC SITE DATA FETCH
  // ==========================================
  async getSiteData() {
    await this.initialize();

    return {
      siteSettings: this.memorySettings.general || {},
      contactInfo: this.memorySettings.contact || {},
      socialLinks: this.memorySettings.social || {},
      projects: this.memoryProjects,
      services: this.memorySettings.services || SERVICES_DATA,
      pricing: this.memoryPricing,
      processSteps: this.memorySettings.process_steps || PROCESS_STEPS,
      faqs: this.memorySettings.faqs || FAQS_DATA,
      testimonials: this.memorySettings.testimonials || TESTIMONIALS_DATA,
      stats: this.memorySettings.stats || STATS_DATA,
      techStack: this.memoryTech,
      timelineMilestones: this.memoryTimeline,
      addOns: this.memorySettings.add_ons || DEFAULT_ADDONS,
    };
  }

  // ==========================================
  // SITE SETTINGS, CONTACT, SOCIAL
  // ==========================================
  async updateSiteSettings(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.general = { ...this.memorySettings.general, ...data };
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'general',
            value: JSON.stringify(this.memorySettings.general),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.general), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_SITE_SETTINGS',
      entityType: 'settings',
      entityId: 'general',
      newValue: data,
      details: 'Global site settings and studio branding updated.',
    });
  }

  async updateContactInfo(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.contact = { ...this.memorySettings.contact, ...data };
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'contact',
            value: JSON.stringify(this.memorySettings.contact),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.contact), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_CONTACT_INFO',
      entityType: 'settings',
      entityId: 'contact',
      newValue: data,
      details: `Contact details updated: Phone: ${data.phone}, Email: ${data.email}`,
    });
  }

  async updateSocialLinks(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.social = { ...this.memorySettings.social, ...data };
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'social',
            value: JSON.stringify(this.memorySettings.social),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.social), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_SOCIAL_LINKS',
      entityType: 'settings',
      entityId: 'social',
      newValue: data,
      details: 'Studio social links updated.',
    });
  }

  // ==========================================
  // PROJECTS CRUD
  // ==========================================
  async addProject(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = data.id || `proj-${Date.now()}`;
    const newProj: ProjectItem = {
      id,
      title: data.title,
      category: data.category,
      subcategory: data.subcategory || '',
      image: data.image,
      shortDescription: data.shortDescription || data.title,
      longDescription: data.longDescription || '',
      tags: data.tags || [],
      galleryImages: data.galleryImages || [],
      liveUrl: data.liveUrl || undefined,
      githubUrl: data.githubUrl || undefined,
      isFeatured: Boolean(data.isFeatured),
      isPublished: data.isPublished !== false,
    };

    this.memoryProjects.unshift(newProj);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.insert(projects).values({
          id,
          title: data.title,
          category: data.category,
          subcategory: data.subcategory || '',
          image: data.image,
          shortDescription: data.shortDescription || data.title,
          longDescription: data.longDescription || '',
          tags: JSON.stringify(data.tags || []),
          liveUrl: data.liveUrl || '',
          githubUrl: data.githubUrl || '',
          isFeatured: Boolean(data.isFeatured),
          isPublished: data.isPublished !== false,
          orderIndex: 0,
        });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_PROJECT',
      entityType: 'projects',
      entityId: id,
      newValue: data,
      details: `Created new project '${data.title}' in ${data.category}.`,
    });
    return newProj;
  }

  async updateProject(id: string, data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const idx = this.memoryProjects.findIndex((p) => p.id === id);
    if (idx !== -1) {
      this.memoryProjects[idx] = { ...this.memoryProjects[idx], ...data };
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(projects)
          .set({
            title: data.title,
            category: data.category,
            subcategory: data.subcategory || '',
            image: data.image,
            shortDescription: data.shortDescription,
            longDescription: data.longDescription || '',
            tags: JSON.stringify(data.tags || []),
            liveUrl: data.liveUrl || '',
            githubUrl: data.githubUrl || '',
            isFeatured: Boolean(data.isFeatured),
            isPublished: data.isPublished !== false,
            updatedAt: new Date(),
          })
          .where(eq(projects.id, id));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_PROJECT',
      entityType: 'projects',
      entityId: id,
      newValue: data,
      details: `Project '${data.title || id}' updated.`,
    });
  }

  async deleteProject(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryProjects = this.memoryProjects.filter((p) => p.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(projects).where(eq(projects.id, id));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_PROJECT',
      entityType: 'projects',
      entityId: id,
      details: `Deleted project #${id}.`,
    });
  }

  async syncProjects(items: ProjectItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryProjects = items;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(projects);
        for (let i = 0; i < items.length; i++) {
          const p = items[i];
          await db.insert(projects).values({
            id: p.id,
            title: p.title,
            category: p.category,
            subcategory: p.subcategory || '',
            image: p.image,
            shortDescription: p.shortDescription || p.title,
            longDescription: p.longDescription || '',
            tags: JSON.stringify(p.tags || []),
            liveUrl: p.liveUrl || '',
            githubUrl: p.githubUrl || '',
            isFeatured: Boolean(p.isFeatured),
            isPublished: p.isPublished !== false,
            orderIndex: i,
          });
        }
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'SYNC_PROJECTS',
      entityType: 'projects',
      entityId: 'all',
      details: `Synced ${items.length} projects.`,
    });
  }

  // ==========================================
  // SERVICES CRUD
  // ==========================================
  async addService(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = data.id || `serv-${Date.now()}`;
    const newServ: ServiceDetail = {
      id,
      title: data.title,
      category: data.category || 'Websites',
      iconName: data.iconName || 'Code2',
      shortDesc: data.shortDesc || data.tagline || '',
      fullDesc: data.fullDesc || data.longDescription || data.shortDesc || '',
      deliverables: data.deliverables || data.features || [],
      technologies: data.technologies || [],
      idealFor: data.idealFor || [],
      isPublished: data.isPublished !== false,
    };

    const cur = this.memorySettings.services || SERVICES_DATA;
    this.memorySettings.services = [newServ, ...cur];
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'services',
            value: JSON.stringify(this.memorySettings.services),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.services), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_SERVICE',
      entityType: 'services',
      entityId: id,
      newValue: data,
      details: `Added service '${data.title}'.`,
    });
    return newServ;
  }

  async updateService(id: string, data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.services || SERVICES_DATA;
    this.memorySettings.services = cur.map((s: ServiceDetail) => (s.id === id ? { ...s, ...data } : s));
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'services',
            value: JSON.stringify(this.memorySettings.services),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.services), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_SERVICE',
      entityType: 'services',
      entityId: id,
      newValue: data,
      details: `Updated service '${data.title || id}'.`,
    });
  }

  async deleteService(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.services || SERVICES_DATA;
    this.memorySettings.services = cur.filter((s: ServiceDetail) => s.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'services',
            value: JSON.stringify(this.memorySettings.services),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.services), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_SERVICE',
      entityType: 'services',
      entityId: id,
      details: `Deleted service #${id}.`,
    });
  }

  async updateServices(items: ServiceDetail[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.services = items;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'services',
            value: JSON.stringify(this.memorySettings.services),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.services), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'SYNC_SERVICES',
      entityType: 'services',
      entityId: 'all',
      details: `Updated all services (${items.length} total).`,
    });
  }

  // ==========================================
  // PRICING PLANS CRUD
  // ==========================================
  async addPricing(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = data.id || `plan-${Date.now()}`;
    const newPlan: PricingPlan = {
      id,
      category: data.category || 'Websites',
      tier: data.tier || 'Standard',
      title: data.title,
      price: data.price,
      deliveryTime: data.deliveryTime || '3-5 Days',
      revisions: data.revisions || '3 Rounds',
      description: data.description || '',
      features: data.features || [],
      popular: Boolean(data.popular),
      isPublished: data.isPublished !== false,
    };

    this.memoryPricing.unshift(newPlan);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.insert(pricing).values({
          id,
          category: newPlan.category,
          tier: newPlan.tier,
          title: newPlan.title,
          price: newPlan.price,
          deliveryTime: newPlan.deliveryTime,
          revisions: newPlan.revisions,
          description: newPlan.description,
          features: JSON.stringify(newPlan.features || []),
          popular: Boolean(newPlan.popular),
          isPublished: newPlan.isPublished !== false,
          orderIndex: 0,
        });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_PRICING_PLAN',
      entityType: 'pricing',
      entityId: id,
      newValue: data,
      details: `Added pricing tier '${data.title}' for ${data.price}.`,
    });
    return newPlan;
  }

  async updatePricing(id: string, data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const idx = this.memoryPricing.findIndex((p) => p.id === id);
    if (idx !== -1) {
      this.memoryPricing[idx] = { ...this.memoryPricing[idx], ...data };
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(pricing)
          .set({
            title: data.title,
            category: data.category,
            tier: data.tier,
            price: data.price,
            deliveryTime: data.deliveryTime,
            revisions: data.revisions,
            description: data.description,
            features: JSON.stringify(data.features || []),
            popular: Boolean(data.popular),
            isPublished: data.isPublished !== false,
            updatedAt: new Date(),
          })
          .where(eq(pricing.id, id));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_PRICING_PLAN',
      entityType: 'pricing',
      entityId: id,
      newValue: data,
      details: `Updated package '${data.title || id}' price to ${data.price}.`,
    });
  }

  async deletePricing(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryPricing = this.memoryPricing.filter((p) => p.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(pricing).where(eq(pricing.id, id));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_PRICING_PLAN',
      entityType: 'pricing',
      entityId: id,
      details: `Deleted pricing plan #${id}.`,
    });
  }

  async updateAllPricing(plans: PricingPlan[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryPricing = plans;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(pricing);
        for (let i = 0; i < plans.length; i++) {
          const plan = plans[i];
          await db.insert(pricing).values({
            id: plan.id,
            category: plan.category,
            tier: plan.tier,
            title: plan.title,
            price: plan.price,
            deliveryTime: plan.deliveryTime,
            revisions: plan.revisions,
            description: plan.description,
            features: JSON.stringify(plan.features || []),
            popular: Boolean(plan.popular),
            isPublished: plan.isPublished !== false,
            orderIndex: i,
          });
        }
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'SYNC_PRICING_PLANS',
      entityType: 'pricing',
      entityId: 'all',
      details: `Synced ${plans.length} pricing plans.`,
    });
  }

  // ==========================================
  // FAQS CRUD
  // ==========================================
  async addFaq(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = data.id || `faq-${Date.now()}`;
    const newFaq: FaqItem = {
      id,
      category: data.category || 'General',
      question: data.question,
      answer: data.answer,
      isPublished: data.isPublished !== false,
    };

    const cur = this.memorySettings.faqs || FAQS_DATA;
    this.memorySettings.faqs = [newFaq, ...cur];
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'faqs',
            value: JSON.stringify(this.memorySettings.faqs),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.faqs), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_FAQ',
      entityType: 'faqs',
      entityId: id,
      newValue: data,
      details: `Added FAQ: "${data.question.slice(0, 50)}..."`,
    });
    return newFaq;
  }

  async updateFaq(id: string, data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.faqs || FAQS_DATA;
    this.memorySettings.faqs = cur.map((f: FaqItem) => (f.id === id ? { ...f, ...data } : f));
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'faqs',
            value: JSON.stringify(this.memorySettings.faqs),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.faqs), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_FAQ',
      entityType: 'faqs',
      entityId: id,
      newValue: data,
      details: `Updated FAQ #${id}`,
    });
  }

  async deleteFaq(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.faqs || FAQS_DATA;
    this.memorySettings.faqs = cur.filter((f: FaqItem) => f.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'faqs',
            value: JSON.stringify(this.memorySettings.faqs),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.faqs), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_FAQ',
      entityType: 'faqs',
      entityId: id,
      details: `Deleted FAQ #${id}`,
    });
  }

  async updateFaqs(items: FaqItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.faqs = items;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'faqs',
            value: JSON.stringify(this.memorySettings.faqs),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.faqs), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'SYNC_FAQS',
      entityType: 'faqs',
      entityId: 'all',
      details: `Updated all FAQs (${items.length} total).`,
    });
  }

  // ==========================================
  // TESTIMONIALS CRUD
  // ==========================================
  async addTestimonial(data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = data.id || `test-${Date.now()}`;
    const newItem: TestimonialItem = {
      id,
      name: data.name || data.clientName || 'Anonymous',
      role: data.role || '',
      company: data.company || '',
      content: data.content,
      rating: data.rating || 5,
      avatar: data.avatar || '',
      projectType: data.projectType || data.serviceCategory || 'Websites',
      isPublished: data.isPublished !== false,
    };

    const cur = this.memorySettings.testimonials || TESTIMONIALS_DATA;
    this.memorySettings.testimonials = [newItem, ...cur];
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'testimonials',
            value: JSON.stringify(this.memorySettings.testimonials),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.testimonials), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_TESTIMONIAL',
      entityType: 'testimonials',
      entityId: id,
      newValue: data,
      details: `Added review from '${newItem.name}'.`,
    });
    return newItem;
  }

  async updateTestimonial(id: string, data: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.testimonials || TESTIMONIALS_DATA;
    this.memorySettings.testimonials = cur.map((t: TestimonialItem) => (t.id === id ? { ...t, ...data } : t));
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'testimonials',
            value: JSON.stringify(this.memorySettings.testimonials),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.testimonials), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_TESTIMONIAL',
      entityType: 'testimonials',
      entityId: id,
      newValue: data,
      details: `Updated review #${id}.`,
    });
  }

  async deleteTestimonial(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.testimonials || TESTIMONIALS_DATA;
    this.memorySettings.testimonials = cur.filter((t: TestimonialItem) => t.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'testimonials',
            value: JSON.stringify(this.memorySettings.testimonials),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.testimonials), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_TESTIMONIAL',
      entityType: 'testimonials',
      entityId: id,
      details: `Deleted review #${id}.`,
    });
  }

  async updateTestimonials(items: TestimonialItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.testimonials = items;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'testimonials',
            value: JSON.stringify(this.memorySettings.testimonials),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.testimonials), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'SYNC_TESTIMONIALS',
      entityType: 'testimonials',
      entityId: 'all',
      details: `Updated all testimonials (${items.length} total).`,
    });
  }

  // ==========================================
  // PROCESS STEPS, STATS, TECH STACK, TIMELINE
  // ==========================================
  async updateProcessSteps(steps: ProcessStepItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.process_steps = steps;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'process_steps',
            value: JSON.stringify(this.memorySettings.process_steps),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.process_steps), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_PROCESS_STEPS',
      entityType: 'process',
      entityId: 'steps',
      details: `Updated ${steps.length} process steps.`,
    });
  }

  async updateStats(statsList: StatItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.stats = statsList;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'stats',
            value: JSON.stringify(this.memorySettings.stats),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.stats), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_STATS',
      entityType: 'stats',
      entityId: 'metrics',
      details: 'Studio performance metrics updated.',
    });
  }

  async updateTechStack(stack: TechItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryTech = stack;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(techStack);
        for (let i = 0; i < stack.length; i++) {
          const t = stack[i];
          await db.insert(techStack).values({
            id: t.id,
            name: t.name,
            category: t.category,
            subtitle: t.subtitle || '',
            experienceLevel: t.experienceLevel || 'Intermediate (Proficient)',
            isPublished: t.isPublished !== false,
            orderIndex: i,
          });
        }
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_TECH_STACK',
      entityType: 'tech',
      entityId: 'all',
      details: `Tech stack updated (${stack.length} technologies).`,
    });
  }

  async updateTimeline(milestones: TimelineMilestone[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memoryTimeline = milestones;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.delete(timelineMilestones);
        for (let i = 0; i < milestones.length; i++) {
          const item = milestones[i];
          await db.insert(timelineMilestones).values({
            id: item.id,
            period: item.year,
            title: item.title,
            description: item.desc,
            isPublished: item.isPublished !== false,
            orderIndex: i,
          });
        }
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_TIMELINE',
      entityType: 'timeline',
      entityId: 'all',
      details: `Studio timeline milestones updated (${milestones.length} milestones).`,
    });
  }

  // ==========================================
  // ADD-ONS CRUD
  // ==========================================
  async getAddOns(): Promise<OrderAddOnItem[]> {
    await this.initialize();
    return this.memorySettings.add_ons || DEFAULT_ADDONS;
  }

  async updateAddOns(items: OrderAddOnItem[], actor = 'Sangamithran (Admin)') {
    await this.initialize();
    this.memorySettings.add_ons = items;
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'add_ons',
            value: JSON.stringify(this.memorySettings.add_ons),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.add_ons), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_ADDONS',
      entityType: 'addons',
      entityId: 'all',
      details: `Updated checkout add-ons (${items.length} items).`,
    });
    return this.memorySettings.add_ons;
  }

  async addAddOn(item: Omit<OrderAddOnItem, 'id'> & { id?: string }, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const id = item.id || `addon-${Date.now()}`;
    const newAddOn: OrderAddOnItem = {
      id,
      name: item.name || (item as any).title || 'Custom Add-On',
      description: item.description || '',
      bestFor: item.bestFor || undefined,
      includes: Array.isArray(item.includes) ? item.includes : undefined,
      price: Number(item.price) || 0,
      priceINR: item.priceINR || Number(item.price) || 0,
      category: item.category || 'General',
      isActive: item.isActive !== false,
    };

    const cur = this.memorySettings.add_ons || DEFAULT_ADDONS;
    this.memorySettings.add_ons = [newAddOn, ...cur];
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'add_ons',
            value: JSON.stringify(this.memorySettings.add_ons),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.add_ons), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'ADD_ADDON',
      entityType: 'addons',
      entityId: id,
      newValue: item,
      details: `Added new add-on '${newAddOn.name}' (${newAddOn.price}).`,
    });
    return newAddOn;
  }

  async updateAddOn(id: string, updates: Partial<OrderAddOnItem>, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.add_ons || DEFAULT_ADDONS;
    this.memorySettings.add_ons = cur.map((a: OrderAddOnItem) => (a.id === id ? { ...a, ...updates } : a));
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'add_ons',
            value: JSON.stringify(this.memorySettings.add_ons),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.add_ons), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_ADDON',
      entityType: 'addons',
      entityId: id,
      newValue: updates,
      details: `Updated add-on '${updates.name || (updates as any).title || id}'.`,
    });
    return this.memorySettings.add_ons.find((a: OrderAddOnItem) => a.id === id);
  }

  async deleteAddOn(id: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const cur = this.memorySettings.add_ons || DEFAULT_ADDONS;
    this.memorySettings.add_ons = cur.filter((a: OrderAddOnItem) => a.id !== id);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'add_ons',
            value: JSON.stringify(this.memorySettings.add_ons),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: { value: JSON.stringify(this.memorySettings.add_ons), updatedAt: new Date() },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'DELETE_ADDON',
      entityType: 'addons',
      entityId: id,
      details: `Deleted add-on #${id}.`,
    });
  }

  // ==========================================
  // BACKUP, SYNC ALL & RESET
  // ==========================================
  async syncAllData(payload: any, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    if (payload.siteSettings) this.memorySettings.general = payload.siteSettings;
    if (payload.contactInfo) this.memorySettings.contact = payload.contactInfo;
    if (payload.socialLinks) this.memorySettings.social = payload.socialLinks;
    if (Array.isArray(payload.projects)) this.memoryProjects = payload.projects;
    if (Array.isArray(payload.services)) this.memorySettings.services = payload.services;
    if (Array.isArray(payload.pricing)) this.memoryPricing = payload.pricing;
    if (Array.isArray(payload.processSteps)) this.memorySettings.process_steps = payload.processSteps;
    if (Array.isArray(payload.faqs)) this.memorySettings.faqs = payload.faqs;
    if (Array.isArray(payload.testimonials)) this.memorySettings.testimonials = payload.testimonials;
    if (Array.isArray(payload.stats)) this.memorySettings.stats = payload.stats;
    if (Array.isArray(payload.techStack)) this.memoryTech = payload.techStack;
    if (Array.isArray(payload.timelineMilestones)) this.memoryTimeline = payload.timelineMilestones;
    if (Array.isArray(payload.addOns)) this.memorySettings.add_ons = payload.addOns;

    this.persistToDisk();

    await this.recordAuditLog({
      actor,
      action: 'IMPORT_FULL_BACKUP',
      entityType: 'system',
      entityId: 'all',
      details: 'Full studio database import & sync completed.',
    });

    return { success: true };
  }

  async resetDatabase(actor = 'Sangamithran (Admin)') {
    this.memoryProjects = [...PROJECTS_DATA];
    this.memoryPricing = [...PRICING_DATA];
    this.memoryTech = [...TECH_GRID];
    this.memoryTimeline = [...TIMELINE_DATA];
    this.memorySettings.services = SERVICES_DATA;
    this.memorySettings.faqs = FAQS_DATA;
    this.memorySettings.testimonials = TESTIMONIALS_DATA;
    this.memorySettings.stats = STATS_DATA;
    this.memorySettings.process_steps = PROCESS_STEPS;
    this.memorySettings.add_ons = DEFAULT_ADDONS;

    this.persistToDisk();

    await this.recordAuditLog({
      actor,
      action: 'RESET_DATABASE_DEFAULTS',
      entityType: 'system',
      entityId: 'all',
      details: 'Reset all studio data to initial system defaults.',
    });

    return { success: true };
  }

  // ==========================================
  // COUPON VALIDATION
  // ==========================================
  validateCoupon(code: string, subtotal: number) {
    const cleanCode = (code || '').toUpperCase().trim();
    if (!cleanCode) {
      return { valid: false, error: 'Please enter a coupon code.' };
    }

    const coupons: Record<string, { discountPercent?: number; discountFlat?: number; description: string }> = {
      SMSTUDIO10: { discountPercent: 10, description: '10% Launch Discount on all packages' },
      WELCOME2026: { discountPercent: 15, description: '15% Welcome Offer for new clients' },
      LAUNCH20: { discountPercent: 20, description: '20% Grand Opening Studio Discount' },
      SUMMER2026: { discountFlat: 1000, description: 'Flat ₹1,000 off custom services' },
      FIRST50: { discountPercent: 50, description: '50% VIP Inaugural Partner Offer' },
    };

    const found = coupons[cleanCode];
    if (!found) {
      return { valid: false, error: 'Invalid coupon code. Try "SMSTUDIO10" or "WELCOME2026".' };
    }

    let discountAmount = 0;
    if (found.discountPercent) {
      discountAmount = Math.round((subtotal * found.discountPercent) / 100);
    } else if (found.discountFlat) {
      discountAmount = Math.min(found.discountFlat, subtotal);
    }

    return {
      valid: true,
      coupon: {
        code: cleanCode,
        description: found.description,
      },
      discountAmount,
    };
  }

  // ==========================================
  // INQUIRIES & LEADS
  // ==========================================
  async addInquiry(data: any) {
    await this.initialize();
    const id = Date.now();
    const newInquiry = {
      id,
      type: data.type || 'contact',
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      services: Array.isArray(data.services) ? JSON.stringify(data.services) : data.services || null,
      budget: data.budget || null,
      message: data.message || '',
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    this.memoryInquiries.unshift(newInquiry);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        const result = await db
          .insert(inquiries)
          .values({
            type: newInquiry.type,
            name: newInquiry.name,
            email: newInquiry.email,
            phone: newInquiry.phone,
            services: newInquiry.services,
            budget: newInquiry.budget,
            message: newInquiry.message,
            status: newInquiry.status,
            createdAt: new Date(),
          })
          .returning();
        if (result && result[0]) {
          newInquiry.id = result[0].id;
        }
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor: `${data.name} (Client)`,
      action: 'SUBMIT_INQUIRY',
      entityType: 'inquiries',
      entityId: String(newInquiry.id),
      newValue: data,
      details: `New inquiry submitted by ${data.name} (${data.email}).`,
    });

    return newInquiry;
  }

  async getInquiries() {
    await this.initialize();
    if (this.isDbAvailable) {
      try {
        return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
      } catch (e) {}
    }
    return this.memoryInquiries;
  }

  async updateInquiryStatus(id: number, status: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const item = this.memoryInquiries.find((inq) => inq.id === id);
    if (item) {
      item.status = status;
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_INQUIRY_STATUS',
      entityType: 'inquiries',
      entityId: String(id),
      oldValue: item?.status,
      newValue: status,
      details: `Inquiry #${id} marked as ${status}`,
    });
  }

  // ==========================================
  // ORDERS & CHECKOUT LIFECYCLE
  // ==========================================
  async createOrder(data: any) {
    await this.initialize();
    const orderId = data.id || `SMD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const totalAmountNum =
      typeof data.totalAmount === 'number'
        ? data.totalAmount
        : parseFloat(String(data.totalAmount || data.basePrice || '0').replace(/[^0-9.]/g, '')) || 0;

    const totalAmountStr = `₹${totalAmountNum.toLocaleString('en-IN')}`;

    const rawOrder = {
      id: orderId,
      customerName: data.customer?.fullName || data.customerName || 'Client',
      email: data.customer?.email || data.email || '',
      phone: data.customer?.phone || data.phone || '',
      category: data.category || 'Websites',
      planTitle: data.serviceTitle || data.planTitle || 'Custom Project',
      tier: data.tier || 'Standard',
      totalAmount: totalAmountStr,
      paymentType: data.paymentStructure === 'advance_50' ? '50% Advance' : '100% Upfront',
      status: 'Order Created',
      notes: data.requirements?.details || data.notes || '',
      deadline: data.requirements?.timeline || data.deadline || 'Standard Delivery',
      screenshotUrl: null,
      utrNumber: null,
      deliverables: JSON.stringify(data.addOns || []),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.memoryOrders.set(orderId, rawOrder);
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db.insert(orders).values({
          id: rawOrder.id,
          customerName: rawOrder.customerName,
          email: rawOrder.email,
          phone: rawOrder.phone,
          category: rawOrder.category,
          planTitle: rawOrder.planTitle,
          tier: rawOrder.tier,
          totalAmount: rawOrder.totalAmount,
          paymentType: rawOrder.paymentType,
          status: rawOrder.status,
          notes: rawOrder.notes,
          deadline: rawOrder.deadline,
          screenshotUrl: null,
          utrNumber: null,
          deliverables: rawOrder.deliverables,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor: `${rawOrder.customerName} (Checkout)`,
      action: 'CREATE_ORDER',
      entityType: 'orders',
      entityId: orderId,
      newValue: { orderId, amount: totalAmountStr, plan: rawOrder.planTitle },
      details: `New order ${orderId} created for ${rawOrder.planTitle} (${totalAmountStr})`,
    });

    return await this.getOrderById(orderId);
  }

  async getOrderById(id: string) {
    await this.initialize();
    let ord = this.memoryOrders.get(id);

    if (this.isDbAvailable && !ord) {
      try {
        const result = await db.select().from(orders).where(eq(orders.id, id));
        if (result.length > 0) {
          ord = result[0];
          this.memoryOrders.set(id, ord);
        }
      } catch (e) {}
    }

    if (!ord) return null;

    const baseAmount = parseFloat(String(ord.totalAmount).replace(/[^0-9.]/g, '')) || 0;

    return {
      id: ord.id,
      serviceTitle: ord.planTitle,
      category: ord.category as any,
      tier: ord.tier || 'Standard',
      quantity: 1,
      basePrice: baseAmount,
      addOns: typeof ord.deliverables === 'string' ? JSON.parse(ord.deliverables || '[]') : ord.deliverables || [],
      subtotal: baseAmount,
      discountAmount: 0,
      taxRate: 0,
      taxAmount: 0,
      totalAmount: baseAmount,
      currency: 'INR',
      customer: {
        fullName: ord.customerName,
        email: ord.email,
        phone: ord.phone,
        companyName: '',
        city: '',
        country: 'India',
      },
      requirements: {
        projectTitle: ord.planTitle,
        details: ord.notes || '',
        timeline: ord.deadline || 'Standard Timeline',
        attachedFiles: ord.screenshotUrl ? [{ name: 'Payment Proof', url: ord.screenshotUrl }] : [],
      },
      payment: {
        method: 'upi' as any,
        status: ord.status.includes('Paid') ? 'paid' : ord.status.includes('Verification') ? 'pending' : 'pending',
        gateway: 'upi_direct',
        paymentScreenshotUrl: ord.screenshotUrl || undefined,
        bankReference: ord.utrNumber || undefined,
      },
      orderStatus: ord.status as any,
      adminNotes: ord.notes || '',
      createdAt: ord.createdAt instanceof Date ? ord.createdAt.toISOString() : String(ord.createdAt || new Date().toISOString()),
      updatedAt: ord.updatedAt instanceof Date ? ord.updatedAt.toISOString() : String(ord.updatedAt || new Date().toISOString()),
    };
  }

  async getAllOrders() {
    await this.initialize();
    if (this.isDbAvailable) {
      try {
        const all = await db.select().from(orders).orderBy(desc(orders.createdAt));
        return all.map((ord) => ({
          id: ord.id,
          customerName: ord.customerName,
          email: ord.email,
          phone: ord.phone,
          category: ord.category,
          planTitle: ord.planTitle,
          tier: ord.tier,
          totalAmount: ord.totalAmount,
          paymentType: ord.paymentType,
          status: ord.status,
          notes: ord.notes,
          deadline: ord.deadline,
          screenshotUrl: ord.screenshotUrl,
          utrNumber: ord.utrNumber,
          deliverables: ord.deliverables ? JSON.parse(ord.deliverables) : [],
          createdAt: ord.createdAt ? ord.createdAt.toISOString() : new Date().toISOString(),
          updatedAt: ord.updatedAt ? ord.updatedAt.toISOString() : new Date().toISOString(),
        }));
      } catch (e) {}
    }

    return Array.from(this.memoryOrders.values()).map((ord) => ({
      id: ord.id,
      customerName: ord.customerName,
      email: ord.email,
      phone: ord.phone,
      category: ord.category,
      planTitle: ord.planTitle,
      tier: ord.tier,
      totalAmount: ord.totalAmount,
      paymentType: ord.paymentType,
      status: ord.status,
      notes: ord.notes,
      deadline: ord.deadline,
      screenshotUrl: ord.screenshotUrl,
      utrNumber: ord.utrNumber,
      deliverables: typeof ord.deliverables === 'string' ? JSON.parse(ord.deliverables || '[]') : ord.deliverables || [],
      createdAt: ord.createdAt instanceof Date ? ord.createdAt.toISOString() : String(ord.createdAt),
      updatedAt: ord.updatedAt instanceof Date ? ord.updatedAt.toISOString() : String(ord.updatedAt),
    }));
  }

  async submitPaymentProof(
    orderId: string,
    data: { utrNumber: string; screenshotUrl?: string; upiId?: string; amount?: string }
  ) {
    await this.initialize();
    const ord = this.memoryOrders.get(orderId);
    const newStatus: OrderLifecycleStage = 'Payment Verification';

    if (ord) {
      ord.utrNumber = data.utrNumber || ord.utrNumber;
      ord.screenshotUrl = data.screenshotUrl || ord.screenshotUrl;
      ord.status = newStatus;
      ord.updatedAt = new Date().toISOString();
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(orders)
          .set({
            utrNumber: data.utrNumber,
            screenshotUrl: data.screenshotUrl,
            status: newStatus,
            updatedAt: new Date(),
          })
          .where(eq(orders.id, orderId));

        await db.insert(payments).values({
          orderId,
          upiId: data.upiId || 'Sangamithran.s2008@oksbi',
          amount: data.amount || ord?.totalAmount || '₹0',
          utrNumber: data.utrNumber,
          screenshotUrl: data.screenshotUrl || null,
          status: 'pending_verification',
        });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor: `${ord?.customerName || 'Client'} (Client)`,
      action: 'SUBMIT_PAYMENT_PROOF',
      entityType: 'payments',
      entityId: orderId,
      newValue: { utrNumber: data.utrNumber, screenshotUrl: data.screenshotUrl, orderStatus: newStatus },
      details: `Client submitted payment proof for Order ${orderId} (UTR: ${data.utrNumber}). Status: ${newStatus}.`,
    });

    return { success: true, orderId, status: newStatus };
  }

  async verifyCheckoutPayment(orderId: string, paymentMethod: string, paymentDetails: any) {
    await this.initialize();
    const ord = this.memoryOrders.get(orderId);
    const isDirectConfirm = paymentMethod === 'card' || paymentMethod === 'netbanking';
    const newStatus: OrderLifecycleStage = isDirectConfirm ? 'Paid / Confirmed' : 'Payment Verification';

    if (ord) {
      ord.status = newStatus;
      ord.utrNumber = paymentDetails?.transactionId || paymentDetails?.bankReference || ord.utrNumber;
      ord.screenshotUrl = paymentDetails?.paymentScreenshotUrl || ord.screenshotUrl;
      ord.updatedAt = new Date().toISOString();
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(orders)
          .set({
            status: newStatus,
            utrNumber: ord?.utrNumber,
            screenshotUrl: ord?.screenshotUrl,
            updatedAt: new Date(),
          })
          .where(eq(orders.id, orderId));
      } catch (e) {}
    }

    const updated = await this.getOrderById(orderId);
    return { success: true, order: updated };
  }

  async verifyPayment(orderId: string, action: 'verify' | 'reject', actor = 'Sangamithran (Admin)', notes?: string) {
    await this.initialize();
    const ord = this.memoryOrders.get(orderId);
    const oldStatus = ord?.status || 'Payment Verification';
    const newStatus: OrderLifecycleStage = action === 'verify' ? 'Paid / Confirmed' : 'Payment Pending';

    if (ord) {
      ord.status = newStatus;
      ord.notes = notes ? `${ord.notes || ''}\n[Payment Note]: ${notes}` : ord.notes;
      ord.updatedAt = new Date().toISOString();
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(orders)
          .set({
            status: newStatus,
            updatedAt: new Date(),
          })
          .where(eq(orders.id, orderId));

        await db
          .update(payments)
          .set({
            status: action === 'verify' ? 'verified' : 'rejected',
            verifiedBy: actor,
            verifiedAt: new Date(),
          })
          .where(eq(payments.orderId, orderId));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: action === 'verify' ? 'VERIFY_PAYMENT_CONFIRMED' : 'REJECT_PAYMENT_PROOF',
      entityType: 'payments',
      entityId: orderId,
      oldValue: oldStatus,
      newValue: newStatus,
      details:
        action === 'verify'
          ? `Payment verified & confirmed by ${actor} for Order ${orderId}.`
          : `Payment proof rejected by ${actor} for Order ${orderId}. Reason: ${notes || 'UTR not verified.'}`,
    });

    return { success: true, orderId, status: newStatus };
  }

  async updateOrderStatus(
    orderId: string,
    newStatus: OrderLifecycleStage,
    actor = 'Sangamithran (Admin)',
    notes?: string
  ) {
    await this.initialize();
    const ord = this.memoryOrders.get(orderId);
    const oldStatus = ord?.status || 'Order Created';

    if (ord) {
      ord.status = newStatus;
      if (notes) ord.notes = notes;
      ord.updatedAt = new Date().toISOString();
    }
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .update(orders)
          .set({
            status: newStatus,
            notes: notes || undefined,
            updatedAt: new Date(),
          })
          .where(eq(orders.id, orderId));
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_ORDER_LIFECYCLE',
      entityType: 'orders',
      entityId: orderId,
      oldValue: oldStatus,
      newValue: newStatus,
      details: `Order ${orderId} stage changed: '${oldStatus}' → '${newStatus}'.`,
    });

    return { success: true, orderId, status: newStatus };
  }

  // Media saving
  saveUploadedMedia(base64Data: string, filename?: string): string {
    const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    let extension = 'png';
    let buffer: Buffer;

    if (matches && matches.length === 3) {
      const mimeType = matches[1];
      if (mimeType.includes('jpeg') || mimeType.includes('jpg')) extension = 'jpg';
      else if (mimeType.includes('png')) extension = 'png';
      else if (mimeType.includes('webp')) extension = 'webp';
      else if (mimeType.includes('pdf')) extension = 'pdf';
      buffer = Buffer.from(matches[2], 'base64');
    } else {
      buffer = Buffer.from(base64Data, 'base64');
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const uniqueName = `upload-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${extension}`;
    const filePath = path.join(UPLOADS_DIR, uniqueName);
    fs.writeFileSync(filePath, buffer);
    const publicUrl = `/uploads/${uniqueName}`;

    // Store in persistent media store for zero-data-loss across container restarts
    this.mediaStore[publicUrl] = base64Data;
    this.persistToDisk();

    return publicUrl;
  }

  getMediaStoreItem(urlOrFilename: string): string | null {
    const clean = urlOrFilename.startsWith('/uploads/') ? urlOrFilename : `/uploads/${urlOrFilename}`;
    return this.mediaStore[clean] || null;
  }

  // Auth password verification
  async verifyAdminPass(pass: string): Promise<boolean> {
    await this.initialize();
    if (this.isDbAvailable) {
      try {
        const row = await db.select().from(siteSettings).where(eq(siteSettings.key, 'admin_auth'));
        if (row.length > 0) {
          const authData = JSON.parse(row[0].value);
          return verifyPassword(pass, authData.hash, authData.salt);
        }
      } catch (e) {}
    }

    const authData = this.memorySettings.admin_auth;
    if (authData && authData.hash && authData.salt) {
      return verifyPassword(pass, authData.hash, authData.salt);
    }
    return pass === 'admin123';
  }

  async updateAdminPassword(newPass: string, actor = 'Sangamithran (Admin)') {
    await this.initialize();
    const newAuth = hashPassword(newPass);
    this.memorySettings.admin_auth = { ...newAuth, lastUpdated: new Date().toISOString() };
    this.persistToDisk();

    if (this.isDbAvailable) {
      try {
        await db
          .insert(siteSettings)
          .values({
            key: 'admin_auth',
            value: JSON.stringify(this.memorySettings.admin_auth),
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: siteSettings.key,
            set: {
              value: JSON.stringify(this.memorySettings.admin_auth),
              updatedAt: new Date(),
            },
          });
      } catch (e) {}
    }

    await this.recordAuditLog({
      actor,
      action: 'UPDATE_ADMIN_PASSWORD',
      entityType: 'auth',
      entityId: 'admin_passcode',
      details: 'Administrator passcode changed.',
    });
  }
}

export const dbManager = new DatabaseManager();
