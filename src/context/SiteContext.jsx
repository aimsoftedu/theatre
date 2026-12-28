import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fetchAllPublicCmsData } from '../lib/cmsService';
import {
  DEFAULT_SETTINGS,
  DEFAULT_HERO,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PAGES,
  DEFAULT_SEO,
  DEFAULT_PROJECTS,
  DEFAULT_GALLERY,
} from '../lib/defaultData';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [data, setData] = useState({
    settings: DEFAULT_SETTINGS,
    hero: DEFAULT_HERO,
    homepageSections: DEFAULT_HOMEPAGE_SECTIONS,
    pages: DEFAULT_PAGES,
    seo: DEFAULT_SEO,
    projects: DEFAULT_PROJECTS,
    gallery: DEFAULT_GALLERY,
    media: [],
    fromFirebase: false,
  });
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(async () => {
    setLoading(true);
    const result = await fetchAllPublicCmsData();
    setData(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Apply dynamic theme settings & favicon from Firebase to document root
  useEffect(() => {
    const theme = data.settings?.theme;
    if (!theme) return;
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primaryColor || '#0F2347');
    root.style.setProperty('--color-accent', theme.accentColor || '#0099FF');
    root.style.setProperty('--color-background', theme.backgroundColor || '#F8FAFC');
    root.style.setProperty('--color-surface', theme.surfaceColor || '#FFFFFF');
    root.style.setProperty('--color-text', theme.textColor || '#0F172A');
    root.style.setProperty('--font-heading', `"${theme.headingFont || 'Plus Jakarta Sans'}", system-ui, sans-serif`);
    root.style.setProperty('--font-body', `"${theme.bodyFont || 'Inter'}", system-ui, sans-serif`);
    root.style.setProperty('--font-size-base', `${theme.baseFontSize || 16}px`);

    const radiusMap = { pill: '9999px', rounded: '12px', sharp: '4px' };
    root.style.setProperty('--btn-radius', radiusMap[theme.buttonStyle] || '9999px');

    if (data.settings?.faviconUrl) {
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = data.settings.faviconUrl;
    }
  }, [data.settings]);

  return (
    <SiteContext.Provider value={{ ...data, loading, refreshData, setData }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
