import { useEffect } from 'react';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead({ seo = {} }) {
  useEffect(() => {
    if (seo.metaTitle) document.title = seo.metaTitle;
    if (seo.metaDescription) setMetaTag('name', 'description', seo.metaDescription);
    if (seo.metaKeywords) setMetaTag('name', 'keywords', seo.metaKeywords);

    setMetaTag('property', 'og:type', 'website');
    if (seo.ogTitle || seo.metaTitle) {
      setMetaTag('property', 'og:title', seo.ogTitle || seo.metaTitle);
    }
    if (seo.ogDescription || seo.metaDescription) {
      setMetaTag('property', 'og:description', seo.ogDescription || seo.metaDescription);
    }
    if (seo.ogImage) {
      setMetaTag('property', 'og:image', seo.ogImage);
      setMetaTag('name', 'twitter:image', seo.ogImage);
    }
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    if (seo.ogTitle || seo.metaTitle) {
      setMetaTag('name', 'twitter:title', seo.ogTitle || seo.metaTitle);
    }
    if (seo.ogDescription || seo.metaDescription) {
      setMetaTag('name', 'twitter:description', seo.ogDescription || seo.metaDescription);
    }

    if (seo.canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', seo.canonicalUrl);
    }
  }, [seo]);

  return null;
}
