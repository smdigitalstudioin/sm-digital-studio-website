import React from 'react';

// High-resolution, reliable, permanent Unsplash CDN fallbacks by category and subcategory
export const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  // Posters & Graphic Design
  'Design': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  'Poster': 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
  'Design-Product': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
  'Design-Event': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  'Design-Business': 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80',
  'Design-Promotional': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
  'Design-Social Media': 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
  'Design-Festival': 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  'Design-Food & Restaurant': 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  'Design-Personal Branding': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',

  // Websites
  'Websites': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  'Websites-Restaurant': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  'Websites-Business': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'Websites-Landing Page': 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80',
  'Websites-Portfolio': 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  'Websites-E-Commerce': 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
  'Websites-Custom Web App': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',

  // Dashboards & Analytics
  'Dashboards': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'Dashboards-Sales': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  'Dashboards-Finance': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  'Dashboards-Business': 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
  'Dashboards-Marketing': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
  'Dashboards-KPI & Analytics': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',

  // Video Editing
  'Video Editing': 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
  'Video Editing-Reels': 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
  'Video Editing-Promotional': 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80',
  'Video Editing-Brand': 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
};

/**
 * Returns a guaranteed valid high-resolution image URL for a given category/subcategory
 */
export function getProjectFallbackImage(category?: string, subcategory?: string, title?: string): string {
  const cleanCategory = category || 'Design';
  const cleanSubcategory = subcategory || '';

  // 1. Try category-subcategory combo
  if (cleanSubcategory) {
    const comboKey = `${cleanCategory}-${cleanSubcategory}`;
    if (CATEGORY_FALLBACK_IMAGES[comboKey]) {
      return CATEGORY_FALLBACK_IMAGES[comboKey];
    }
  }

  // 2. Try primary category
  if (CATEGORY_FALLBACK_IMAGES[cleanCategory]) {
    return CATEGORY_FALLBACK_IMAGES[cleanCategory];
  }

  // 3. Global fallback
  return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80';
}

/**
 * Safe image resolver that replaces empty/invalid/temporary URLs with valid images
 */
export function resolveProjectImage(imageUrl?: string | null, category?: string, subcategory?: string, title?: string): string {
  if (!imageUrl || typeof imageUrl !== 'string') {
    return getProjectFallbackImage(category, subcategory, title);
  }

  const trimmed = imageUrl.trim();

  // If someone passed a temporary browser blob URL (which expires when session ends), fall back to permanent asset
  if (trimmed.startsWith('blob:')) {
    return getProjectFallbackImage(category, subcategory, title);
  }

  if (trimmed.length < 5) {
    return getProjectFallbackImage(category, subcategory, title);
  }

  return trimmed;
}

/**
 * Global image error handler to attach to <img> tags: onError={(e) => handleImageError(e, category, subcategory)}
 */
export function handleImageError(
  event: React.SyntheticEvent<HTMLImageElement, Event>,
  category?: string,
  subcategory?: string
) {
  const target = event.currentTarget;
  const fallback = getProjectFallbackImage(category, subcategory);

  // Prevent infinite error loops if fallback itself fails
  if (target.src === fallback) {
    target.style.display = 'none';
    return;
  }

  target.onerror = null; // Detach further error listeners
  target.src = fallback;
}
