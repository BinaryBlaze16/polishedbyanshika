import { useEffect } from 'react';

const DEFAULT_TITLE = 'Polished By Anshika | Handcrafted Custom Press-On Nails India';
const DEFAULT_DESCRIPTION =
  'Shop luxury handcrafted custom press-on nails in India—Bridal, Minimalist, Y2K & Festive sets with a free prep kit. Applied in minutes, lasts for weeks.';
const DEFAULT_CANONICAL = 'https://polishedbyanshika.in/';

/**
 * Updates document <title>, meta description, canonical <link>, and injects
 * a route-scoped JSON-LD <script> in <head>, restoring defaults on unmount.
 */
export function useSeoMeta({ title, description, canonical, schema }) {
  const schemaJson = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    const prevTitle = document.title;
    if (title) document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : DEFAULT_DESCRIPTION;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    if (description) metaDesc.setAttribute('content', description);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonicalLink ? canonicalLink.getAttribute('href') : DEFAULT_CANONICAL;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    if (canonical) canonicalLink.setAttribute('href', canonical);

    let scriptEl = null;
    if (schemaJson) {
      // Remove any stale dynamic schema before inserting
      document
        .querySelectorAll('script[type="application/ld+json"][data-seo-schema="dynamic"]')
        .forEach((el) => el.remove());

      scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute('data-seo-schema', 'dynamic');
      scriptEl.textContent = schemaJson;
      document.head.appendChild(scriptEl);
    }

    return () => {
      document.title = prevTitle || DEFAULT_TITLE;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonicalLink && prevCanonical) canonicalLink.setAttribute('href', prevCanonical);
      if (scriptEl && scriptEl.parentNode) {
        scriptEl.parentNode.removeChild(scriptEl);
      }
    };
  }, [title, description, canonical, schemaJson]);
}

