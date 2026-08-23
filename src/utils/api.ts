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
  OrderAddOnItem,
} from '../types';

const TOKEN_KEY = 'sm_admin_jwt_token';

export const getAuthToken = (): string | null => {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY);
};

export const setAuthToken = (token: string): void => {
  sessionStorage.setItem(TOKEN_KEY, token);
};

export const clearAuthToken = (): void => {
  sessionStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_KEY);
};

const getHeaders = (isJson = true) => {
  const headers: Record<string, string> = {};
  if (isJson) {
    headers['Content-Type'] = 'application/json';
  }
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// ==========================================
// PUBLIC API CALLS
// ==========================================

export async function fetchSiteData(): Promise<any> {
  const res = await fetch(`/api/site-data?_t=${Date.now()}`, {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch site data: ${res.statusText}`);
  }
  return res.json();
}

export async function submitInquiry(payload: {
  type: 'quote' | 'contact';
  name: string;
  email: string;
  phone?: string;
  category?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  message?: string;
}): Promise<any> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Failed to record inquiry');
  }
  return res.json();
}

// ==========================================
// AUTHENTICATION API CALLS
// ==========================================

export async function loginAdmin(password: string): Promise<{ success: boolean; token?: string; error?: string }> {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (res.ok && data.token) {
      setAuthToken(data.token);
      return { success: true, token: data.token };
    }
    return { success: false, error: data.error || 'Login failed' };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error' };
  }
}

export async function verifyAuth(): Promise<boolean> {
  const token = getAuthToken();
  if (!token) return false;
  try {
    const res = await fetch('/api/auth/verify', {
      headers: getHeaders(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function changeAdminPassword(
  currentPassword: string,
  newPassword: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (res.ok) return { success: true, message: data.message };
    return { success: false, error: data.error };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function resetAdminPasswordDefault(): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (res.ok) return { success: true, message: data.message };
    return { success: false, error: data.error };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

// ==========================================
// ADMIN MUTATIONS (Persisted to Database)
// ==========================================

export async function apiUpdateSiteSettings(settings: Partial<SiteSettings>): Promise<any> {
  const res = await fetch('/api/admin/settings', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(settings),
  });
  if (!res.ok) throw new Error('Failed to update site settings in database');
  return res.json();
}

export async function apiUpdateContactInfo(info: Partial<ContactInfo>): Promise<any> {
  const res = await fetch('/api/admin/contact', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(info),
  });
  if (!res.ok) throw new Error('Failed to update contact information in database');
  return res.json();
}

export async function apiUpdateSocialLinks(links: Partial<SocialLinks>): Promise<any> {
  const res = await fetch('/api/admin/social', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(links),
  });
  if (!res.ok) throw new Error('Failed to update social links in database');
  return res.json();
}

// Projects
export async function apiAddProject(project: Omit<ProjectItem, 'id'> & { id?: string }): Promise<any> {
  const res = await fetch('/api/admin/projects', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(project),
  });
  if (!res.ok) throw new Error('Failed to add project to database');
  return res.json();
}

export async function apiUpdateProject(id: string, updated: Partial<ProjectItem>): Promise<any> {
  const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updated),
  });
  if (!res.ok) throw new Error('Failed to update project in database');
  return res.json();
}

export async function apiDeleteProject(id: string): Promise<any> {
  const res = await fetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete project from database');
  return res.json();
}

export async function apiSyncProjects(projects: ProjectItem[]): Promise<any> {
  const res = await fetch('/api/admin/projects', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(projects),
  });
  if (!res.ok) throw new Error('Failed to sync projects to database');
  return res.json();
}

// Services
export async function apiAddService(service: Omit<ServiceDetail, 'id'> & { id?: string }): Promise<any> {
  const res = await fetch('/api/admin/services', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(service),
  });
  if (!res.ok) throw new Error('Failed to add service to database');
  return res.json();
}

export async function apiUpdateService(id: string, updated: Partial<ServiceDetail>): Promise<any> {
  const res = await fetch(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updated),
  });
  if (!res.ok) throw new Error('Failed to update service in database');
  return res.json();
}

export async function apiDeleteService(id: string): Promise<any> {
  const res = await fetch(`/api/admin/services/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete service from database');
  return res.json();
}

// Pricing
export async function apiAddPricing(plan: Omit<PricingPlan, 'id'> & { id?: string }): Promise<any> {
  const res = await fetch('/api/admin/pricing', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(plan),
  });
  if (!res.ok) throw new Error('Failed to add pricing plan to database');
  return res.json();
}

export async function apiUpdatePricing(id: string, updated: Partial<PricingPlan>): Promise<any> {
  const res = await fetch(`/api/admin/pricing/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updated),
  });
  if (!res.ok) throw new Error('Failed to update pricing plan in database');
  return res.json();
}

export async function apiDeletePricing(id: string): Promise<any> {
  const res = await fetch(`/api/admin/pricing/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete pricing plan from database');
  return res.json();
}

// FAQs
export async function apiAddFaq(faq: Omit<FaqItem, 'id'> & { id?: string }): Promise<any> {
  const res = await fetch('/api/admin/faqs', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(faq),
  });
  if (!res.ok) throw new Error('Failed to add FAQ to database');
  return res.json();
}

export async function apiUpdateFaq(id: string, updated: Partial<FaqItem>): Promise<any> {
  const res = await fetch(`/api/admin/faqs/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updated),
  });
  if (!res.ok) throw new Error('Failed to update FAQ in database');
  return res.json();
}

export async function apiDeleteFaq(id: string): Promise<any> {
  const res = await fetch(`/api/admin/faqs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete FAQ from database');
  return res.json();
}

// Testimonials
export async function apiAddTestimonial(item: Omit<TestimonialItem, 'id'> & { id?: string }): Promise<any> {
  const res = await fetch('/api/admin/testimonials', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error('Failed to add testimonial to database');
  return res.json();
}

export async function apiUpdateTestimonial(id: string, updated: Partial<TestimonialItem>): Promise<any> {
  const res = await fetch(`/api/admin/testimonials/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updated),
  });
  if (!res.ok) throw new Error('Failed to update testimonial in database');
  return res.json();
}

export async function apiDeleteTestimonial(id: string): Promise<any> {
  const res = await fetch(`/api/admin/testimonials/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete testimonial from database');
  return res.json();
}

// Process, Stats, TechStack, Timeline
export async function apiUpdateProcessSteps(steps: ProcessStepItem[]): Promise<any> {
  const res = await fetch('/api/admin/process-steps', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(steps),
  });
  if (!res.ok) throw new Error('Failed to update process steps in database');
  return res.json();
}

export async function apiUpdateStats(stats: StatItem[]): Promise<any> {
  const res = await fetch('/api/admin/stats', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(stats),
  });
  if (!res.ok) throw new Error('Failed to update stats in database');
  return res.json();
}

export async function apiUpdateTechStack(stack: TechItem[]): Promise<any> {
  const res = await fetch('/api/admin/tech-stack', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(stack),
  });
  if (!res.ok) throw new Error('Failed to update tech stack in database');
  return res.json();
}

export async function apiUpdateTimeline(milestones: TimelineMilestone[]): Promise<any> {
  const res = await fetch('/api/admin/timeline', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(milestones),
  });
  if (!res.ok) throw new Error('Failed to update timeline milestones in database');
  return res.json();
}

// Media Upload
export async function apiUploadMedia(base64Data: string, filename?: string): Promise<{ url: string }> {
  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ base64Data, filename }),
  });
  if (!res.ok) throw new Error('Failed to upload image to production storage');
  const data = await res.json();
  return { url: data.url };
}

// Import / Reset / Sync All
export async function apiSyncAllData(payload: any): Promise<any> {
  const res = await fetch('/api/admin/sync-all', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to sync data with database');
  return res.json();
}

export async function apiResetDatabase(): Promise<any> {
  const res = await fetch('/api/admin/reset', {
    method: 'POST',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to reset database');
  return res.json();
}

export async function apiFetchInquiries(): Promise<any[]> {
  const res = await fetch('/api/admin/inquiries', {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch inquiries');
  return res.json();
}

export async function apiFetchAuditLogs(): Promise<any[]> {
  const res = await fetch('/api/admin/audit-logs', {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch audit logs');
  return res.json();
}

// Add-Ons Client API
export async function apiFetchAddOns(): Promise<OrderAddOnItem[]> {
  const res = await fetch('/api/addons');
  if (!res.ok) throw new Error('Failed to fetch add-ons');
  return res.json();
}

export async function apiUpdateAddOns(addOns: OrderAddOnItem[]): Promise<OrderAddOnItem[]> {
  const res = await fetch('/api/admin/addons', {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(addOns),
  });
  if (!res.ok) throw new Error('Failed to update add-ons in database');
  const result = await res.json();
  return result.data;
}

export async function apiAddAddOn(addOn: Omit<OrderAddOnItem, 'id'> & { id?: string }): Promise<OrderAddOnItem> {
  const res = await fetch('/api/admin/addons', {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(addOn),
  });
  if (!res.ok) throw new Error('Failed to create add-on in database');
  const result = await res.json();
  return result.data;
}

export async function apiUpdateAddOn(id: string, updates: Partial<OrderAddOnItem>): Promise<OrderAddOnItem> {
  const res = await fetch(`/api/admin/addons/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error('Failed to update add-on item');
  const result = await res.json();
  return result.data;
}

export async function apiDeleteAddOn(id: string): Promise<boolean> {
  const res = await fetch(`/api/admin/addons/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete add-on item');
  return true;
}
