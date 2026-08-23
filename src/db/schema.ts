import { pgTable, serial, text, timestamp, boolean, integer } from 'drizzle-orm/pg-core';

// Users table (linked to Firebase Auth)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  name: text('name'),
  role: text('role').default('client').notNull(), // 'admin' | 'client'
  createdAt: timestamp('created_at').defaultNow(),
});

// Client Orders table with 12-stage lifecycle
export const orders = pgTable('orders', {
  id: text('id').primaryKey(), // SMD-YYYY-XXXX
  customerName: text('customer_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  category: text('category').notNull(),
  planTitle: text('plan_title').notNull(),
  tier: text('tier'),
  totalAmount: text('total_amount').notNull(),
  paymentType: text('payment_type').default('100% Upfront').notNull(),
  // 12-Stage Lifecycle Status:
  // Inquiry -> Quote / Estimator -> Checkout -> Order Created -> Payment Pending -> Payment Verification -> Paid / Confirmed -> In Progress -> Client Review -> Revision -> Completed -> Final Files Delivered -> Post-Launch Support
  status: text('status').default('Order Created').notNull(),
  notes: text('notes'),
  deadline: text('deadline'),
  screenshotUrl: text('screenshot_url'),
  utrNumber: text('utr_number'),
  deliverables: text('deliverables'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Payments Table
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  orderId: text('order_id').notNull(),
  upiId: text('upi_id').notNull(),
  amount: text('amount').notNull(),
  utrNumber: text('utr_number'),
  screenshotUrl: text('screenshot_url'),
  status: text('status').default('pending_verification').notNull(), // 'pending_verification' | 'verified' | 'rejected'
  verifiedBy: text('verified_by'),
  verifiedAt: timestamp('verified_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Inquiries / Leads Table
export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  type: text('type').default('contact').notNull(), // 'contact' | 'estimator' | 'quote'
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  services: text('services'),
  budget: text('budget'),
  message: text('message').notNull(),
  status: text('status').default('new').notNull(), // 'new' | 'contacted' | 'in_progress' | 'converted' | 'archived'
  createdAt: timestamp('created_at').defaultNow(),
});

// Projects Portfolio Table
export const projects = pgTable('projects', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  subcategory: text('subcategory'),
  image: text('image').notNull(),
  shortDescription: text('short_description').notNull(),
  longDescription: text('long_description'),
  tags: text('tags').notNull(), // JSON string array
  liveUrl: text('live_url'),
  githubUrl: text('github_url'),
  isFeatured: boolean('is_featured').default(false).notNull(),
  isPublished: boolean('is_published').default(true).notNull(),
  orderIndex: integer('order_index').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Pricing Plans Table
export const pricing = pgTable('pricing', {
  id: text('id').primaryKey(),
  category: text('category').notNull(),
  tier: text('tier').notNull(),
  title: text('title').notNull(),
  price: text('price').notNull(),
  deliveryTime: text('delivery_time').notNull(),
  revisions: text('revisions').notNull(),
  description: text('description').notNull(),
  features: text('features').notNull(), // JSON string array
  popular: boolean('popular').default(false).notNull(),
  isPublished: boolean('is_published').default(true).notNull(),
  orderIndex: integer('order_index').default(0).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Site Settings Table (Key-Value)
export const siteSettings = pgTable('site_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Tech Stack Table
export const techStack = pgTable('tech_stack', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  subtitle: text('subtitle'),
  experienceLevel: text('experience_level').default('Intermediate (Proficient)').notNull(),
  isPublished: boolean('is_published').default(true).notNull(),
  orderIndex: integer('order_index').default(0).notNull(),
});

// Timeline Milestones Table
export const timelineMilestones = pgTable('timeline_milestones', {
  id: text('id').primaryKey(),
  period: text('period').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  isPublished: boolean('is_published').default(true).notNull(),
  orderIndex: integer('order_index').default(0).notNull(),
});

// Audit Trail Logs Table (Comprehensive Activity & Change Tracking)
export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  actor: text('actor').notNull(), // Who changed it (e.g. "Sangamithran (Admin)")
  action: text('action').notNull(), // What was changed (e.g. "UPDATE_ORDER_STATUS", "VERIFY_PAYMENT", "UPDATE_PRICING", "UPDATE_PROJECT")
  entityType: text('entity_type').notNull(), // 'orders' | 'payments' | 'pricing' | 'projects' | 'settings' | 'inquiries'
  entityId: text('entity_id').notNull(),
  oldValue: text('old_value'),
  newValue: text('new_value'),
  details: text('details'),
  timestamp: timestamp('timestamp').defaultNow(),
});
