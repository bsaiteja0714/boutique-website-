import { useEffect } from 'react';

export default function SEO({ title, description, keywords }) {
  useEffect(() => {
    // Set Document Title
    document.title = `${title} | Saanjya Fashion - Luxury Bridal Boutique & Custom Tailors`;

    // Helper to update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      if (!content) return;
      const attrName = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attrName}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update essential SEO metas
    updateMetaTag('description', description || 'Saanjya Fashion is a luxury Indian bridal designer boutique offering custom lehengas, bridal gowns, designer blouses, and hand-embroidered maggam work.');
    updateMetaTag('keywords', keywords || 'bridal lehengas, wedding gowns, bridal blouses, maggam work, designer boutique, custom tailoring, royal bridal, couture, Saanjya Fashion');

    // Update Open Graph (Social Sharing)
    updateMetaTag('og:title', `${title} | Saanjya Fashion`, true);
    updateMetaTag('og:description', description || 'Experience the royalty of custom-tailored luxury Indian bridal wear.', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:image', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80', true);

    // Clean up if needed (normally not required since title changes page-to-page)
  }, [title, description, keywords]);

  return null;
}
