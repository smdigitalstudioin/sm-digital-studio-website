import { Router, Request, Response } from 'express';
import { dbManager } from '../database.ts';
import { generateAuthToken, requireAdminAuth, AuthenticatedRequest } from '../auth.ts';

export const apiRouter = Router();

// ==========================================
// PUBLIC ROUTES (No Auth Required)
// ==========================================

// Health check
apiRouter.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Full site data for instant app hydration
apiRouter.get('/site-data', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.json(data);
  } catch (error: any) {
    console.error('[API] Error fetching site data:', error);
    res.status(500).json({ error: 'Failed to retrieve site data' });
  }
});

// Settings GET/PUT/PATCH routes
apiRouter.get('/settings', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.json(data.siteSettings);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

const handleUpdateSettings = async (req: Request, res: Response) => {
  try {
    await dbManager.updateSiteSettings(req.body, 'System/Admin');
    const data = await dbManager.getSiteData();
    res.json({ success: true, settings: data.siteSettings });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

apiRouter.put('/settings', handleUpdateSettings);
apiRouter.patch('/settings', handleUpdateSettings);

// Public resource getters
apiRouter.get('/services', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.services);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/pricing', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.pricing);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/projects', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.projects);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/stats', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.stats);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/process-steps', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.processSteps);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/faqs', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.faqs);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/testimonials', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json(data.testimonials);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/contact', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json({ contactInfo: data.contactInfo, socialLinks: data.socialLinks });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/about', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    res.json({
      siteSettings: data.siteSettings,
      techStack: data.techStack,
      timelineMilestones: data.timelineMilestones,
    });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Filtered public collections
apiRouter.get('/public/projects', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    const published = data.projects.filter((p) => p.isPublished !== false);
    res.json(published);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

apiRouter.get('/public/pricing', async (req: Request, res: Response) => {
  try {
    const data = await dbManager.getSiteData();
    const published = data.pricing.filter((p) => p.isPublished !== false);
    res.json(published);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

// Public Addons
apiRouter.get('/addons', async (req: Request, res: Response) => {
  try {
    const addons = await dbManager.getAddOns();
    res.json(addons);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Coupon validation
apiRouter.post('/coupons/validate', (req: Request, res: Response) => {
  try {
    const { code, subtotal } = req.body;
    const result = dbManager.validateCoupon(code, Number(subtotal) || 0);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ valid: false, error: error.message });
  }
});

// Public Quote / Contact Inquiry Submission
apiRouter.post('/inquiries', async (req: Request, res: Response) => {
  try {
    const { type, name, email, phone, services, budget, message } = req.body;
    if (!name || !email) {
      res.status(400).json({ error: 'Name and email are required' });
      return;
    }
    const inquiry = await dbManager.addInquiry({
      type: type || 'contact',
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : undefined,
      services: Array.isArray(services) ? services : services ? [services] : undefined,
      budget: budget ? String(budget).trim() : undefined,
      message: message ? String(message).trim() : 'Project Inquiry',
    });
    res.status(201).json({ success: true, inquiry });
  } catch (error: any) {
    console.error('[API] Error submitting inquiry:', error);
    res.status(500).json({ error: 'Failed to record inquiry' });
  }
});

// ==========================================
// PUBLIC ORDER & PAYMENT GATEWAY API ROUTES
// ==========================================

// Create New Order
apiRouter.post('/orders/create', async (req: Request, res: Response) => {
  try {
    const {
      serviceTitle,
      category,
      tier,
      quantity,
      basePrice,
      addOns,
      totalAmount,
      customer,
      requirements,
      paymentStructure,
      paymentMethod,
    } = req.body;

    if (!customer?.fullName || !customer?.email || !customer?.phone) {
      res.status(400).json({ error: 'Customer full name, email address, and phone number are required.' });
      return;
    }

    const order = await dbManager.createOrder({
      serviceTitle: String(serviceTitle || 'Custom Project').trim(),
      category: category || 'Websites',
      tier: tier || 'Standard',
      quantity: Number(quantity) || 1,
      basePrice: Number(basePrice) || 0,
      totalAmount: totalAmount || basePrice || 0,
      addOns: Array.isArray(addOns) ? addOns : [],
      customer: {
        fullName: String(customer.fullName).trim(),
        email: String(customer.email).trim().toLowerCase(),
        phone: String(customer.phone).trim(),
      },
      requirements: {
        projectTitle: requirements?.projectTitle || serviceTitle,
        details: requirements?.details || 'Standard studio delivery.',
        timeline: requirements?.timeline || 'Standard Timeline',
      },
      paymentStructure: paymentStructure || 'full_100',
      paymentMethod: paymentMethod || 'upi',
    });

    res.status(201).json({ success: true, order });
  } catch (error: any) {
    console.error('[API] Error creating order:', error);
    res.status(500).json({ error: error.message || 'Failed to create order' });
  }
});

// Direct Checkout Payment Verification (Card / Netbanking / Direct Confirm)
apiRouter.post('/orders/verify-payment', async (req: Request, res: Response) => {
  try {
    const { orderId, paymentMethod, paymentDetails } = req.body;
    if (!orderId) {
      res.status(400).json({ error: 'Order ID is required.' });
      return;
    }

    const result = await dbManager.verifyCheckoutPayment(orderId, paymentMethod, paymentDetails);
    res.json(result);
  } catch (error: any) {
    console.error('[API] Payment verification error:', error);
    res.status(500).json({ error: error.message || 'Failed to verify payment.' });
  }
});

// Submit Payment Proof with UTR number + Screenshot (Client -> Payment Verification)
apiRouter.post('/orders/submit-payment', async (req: Request, res: Response) => {
  try {
    const { orderId, utrNumber, screenshotUrl, upiId, amount } = req.body;
    if (!orderId || !utrNumber) {
      res.status(400).json({ error: 'Order ID and 12-digit UPI UTR / Reference Number are required.' });
      return;
    }

    const result = await dbManager.submitPaymentProof(String(orderId).trim(), {
      utrNumber: String(utrNumber).trim(),
      screenshotUrl: screenshotUrl ? String(screenshotUrl).trim() : undefined,
      upiId: upiId || 'Sangamithran.s2008@oksbi',
      amount,
    });

    res.json(result);
  } catch (error: any) {
    console.error('[API] Payment submission error:', error);
    res.status(400).json({ error: error.message || 'Failed to submit payment proof' });
  }
});

// Lookup / Retrieve Single Public Order
apiRouter.get('/orders/:id', async (req: Request, res: Response) => {
  try {
    const order = await dbManager.getOrderById(req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ success: true, order });
  } catch (error: any) {
    console.error('[API] Error fetching order:', error);
    res.status(500).json({ error: 'Failed to retrieve order' });
  }
});

// Public Order Tracking
apiRouter.post('/orders/track', async (req: Request, res: Response) => {
  try {
    const { orderId } = req.body;
    if (!orderId) {
      res.status(400).json({ error: 'Please enter your Order ID (e.g. SMD-2026-84912).' });
      return;
    }

    const order = await dbManager.getOrderById(String(orderId).trim());
    if (!order) {
      res.status(404).json({
        error: 'No order matched the provided Order ID. Please check your confirmation details.',
      });
      return;
    }

    res.json({ success: true, order });
  } catch (error: any) {
    console.error('[API] Order tracking error:', error);
    res.status(500).json({ error: 'Failed to track order' });
  }
});

// Upload Attachment for Project Requirements / Payment Proof
apiRouter.post('/orders/upload-requirement', (req: Request, res: Response) => {
  try {
    const { base64Data, filename } = req.body;
    if (!base64Data) {
      res.status(400).json({ error: 'No file data received' });
      return;
    }
    const publicUrl = dbManager.saveUploadedMedia(base64Data, filename);
    res.json({ success: true, url: publicUrl, name: filename || 'attachment' });
  } catch (error: any) {
    console.error('[API] File requirement upload failed:', error);
    res.status(500).json({ error: 'Failed to upload project requirement asset' });
  }
});

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

apiRouter.post('/auth/login', async (req: Request, res: Response) => {
  const { password } = req.body;
  if (!password) {
    res.status(400).json({ error: 'Passcode is required' });
    return;
  }

  const isValid = await dbManager.verifyAdminPass(password.trim());
  if (!isValid) {
    res.status(401).json({ error: 'Invalid administrator passcode' });
    return;
  }

  const token = generateAuthToken({ username: 'Sangamithran (Admin)', role: 'administrator' });
  res.json({ success: true, token });
});

apiRouter.get('/auth/verify', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({ valid: true, user: req.adminUser });
});

apiRouter.post('/auth/change-password', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    res.status(400).json({ error: 'Current password and new password are required' });
    return;
  }

  const isValid = await dbManager.verifyAdminPass(currentPassword.trim());
  if (!isValid) {
    res.status(401).json({ error: 'Current password is incorrect' });
    return;
  }

  await dbManager.updateAdminPassword(newPassword.trim(), req.adminUser?.username || 'Sangamithran (Admin)');
  res.json({ success: true, message: 'Password updated successfully' });
});

// ==========================================
// ADMIN CMS & AUDIT TRAIL CRUD ROUTES (Protected by Bearer Token)
// ==========================================

// Audit Logs
apiRouter.get('/admin/audit-logs', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const logs = await dbManager.getAuditLogs();
    res.json(logs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Orders
apiRouter.get('/admin/orders', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const all = await dbManager.getAllOrders();
    res.json(all);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Payment Verification
apiRouter.put('/admin/orders/:id/verify-payment', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { action, notes } = req.body;
    const result = await dbManager.verifyPayment(
      req.params.id,
      action === 'verify' ? 'verify' : 'reject',
      req.adminUser?.username || 'Sangamithran (Admin)',
      notes
    );
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Admin 13-Stage Lifecycle Update
apiRouter.put('/admin/orders/:id/lifecycle', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { stage, notes } = req.body;
    const result = await dbManager.updateOrderStatus(
      req.params.id,
      stage,
      req.adminUser?.username || 'Sangamithran (Admin)',
      notes
    );
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Inquiries
apiRouter.get('/admin/inquiries', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const list = await dbManager.getInquiries();
    res.json(list);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/inquiries/:id/status', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { status } = req.body;
    await dbManager.updateInquiryStatus(
      Number(req.params.id),
      status,
      req.adminUser?.username || 'Sangamithran (Admin)'
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Site Settings
apiRouter.put('/admin/settings', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateSiteSettings(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Contact Info
apiRouter.put('/admin/contact', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateContactInfo(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Social Links
apiRouter.put('/admin/social', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateSocialLinks(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Projects
apiRouter.post('/admin/projects', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = await dbManager.addProject(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, project: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/projects', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.syncProjects(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/projects/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateProject(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/projects/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deleteProject(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Services
apiRouter.post('/admin/services', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = await dbManager.addService(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, service: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/services', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateServices(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/services/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateService(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/services/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deleteService(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Pricing
apiRouter.post('/admin/pricing', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = await dbManager.addPricing(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, plan: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/pricing', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateAllPricing(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/pricing/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updatePricing(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/pricing/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deletePricing(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// FAQs
apiRouter.post('/admin/faqs', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = await dbManager.addFaq(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, faq: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/faqs', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateFaqs(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/faqs/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateFaq(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/faqs/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deleteFaq(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Testimonials
apiRouter.post('/admin/testimonials', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const created = await dbManager.addTestimonial(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, testimonial: created });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/testimonials', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateTestimonials(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/testimonials/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateTestimonial(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/testimonials/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deleteTestimonial(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Process Steps, Stats, Tech Stack, Timeline
apiRouter.put('/admin/process-steps', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateProcessSteps(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/stats', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateStats(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/tech-stack', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateTechStack(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/timeline', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.updateTimeline(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Add-Ons Admin Routes
apiRouter.get('/admin/addons', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const list = await dbManager.getAddOns();
    res.json({ success: true, data: list });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/addons', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const updated = await dbManager.updateAddOns(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true, data: updated });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.post('/admin/addons', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const item = await dbManager.addAddOn(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.status(201).json({ success: true, data: item });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.put('/admin/addons/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const item = await dbManager.updateAddOn(req.params.id, req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true, data: item });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.delete('/admin/addons/:id', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await dbManager.deleteAddOn(req.params.id, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Media Upload
apiRouter.post('/admin/upload', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  try {
    const { base64Data, filename } = req.body;
    if (!base64Data) {
      res.status(400).json({ error: 'No image file received' });
      return;
    }
    const publicUrl = dbManager.saveUploadedMedia(base64Data, filename);
    res.json({ success: true, url: publicUrl });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Import & Reset
apiRouter.post('/admin/sync-all', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const result = await dbManager.syncAllData(req.body, req.adminUser?.username || 'Sangamithran (Admin)');
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

apiRouter.post('/admin/reset', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const result = await dbManager.resetDatabase(req.adminUser?.username || 'Sangamithran (Admin)');
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
