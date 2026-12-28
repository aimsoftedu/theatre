import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings } = useSite();
  const offices = settings?.offices || [];
  const navItems = settings?.navigation || [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'gallery', label: 'Gallery', path: '/gallery' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ];
  const socials = Object.entries(settings?.socialLinks || {}).filter(([, url]) => Boolean(url));

  return (
    <footer className="bg-white border-t border-slate-200/80 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/70">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={settings?.logoUrl || './assets/logo.png'}
                alt={settings?.siteName || 'AimSoft Edu Theatre'}
                className="h-12 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-display font-extrabold text-lg text-[var(--color-primary,#0F2347)]">
                  AIMSOFT
                </span>
                <span className="text-[11px] font-bold tracking-[0.22em] text-[var(--color-accent,#0099FF)] uppercase">
                  EDU THEATRE
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm">
              {settings?.companyDescription}
            </p>
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-primary,#0F2347)] hover:text-[var(--color-accent,#0099FF)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--color-accent,#0099FF)]" />
                {settings.email}
              </a>
            )}
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socials.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold capitalize text-slate-700 hover:bg-[var(--color-accent,#0099FF)] hover:text-white transition-colors"
                  >
                    {platform}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[var(--color-primary,#0F2347)]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id || item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-slate-600 hover:text-[var(--color-accent,#0099FF)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {offices.map((office) => (
              <div
                key={office.id}
                className="rounded-2xl bg-slate-50/90 border border-slate-200/70 p-5 space-y-2.5"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent,#0099FF)]">
                  {office.region}
                </span>
                <h4 className="font-display font-bold text-sm text-[var(--color-primary,#0F2347)]">
                  {office.name}
                </h4>
                <p className="text-xs leading-relaxed text-slate-600 flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                  <span>{office.address}</span>
                </p>
                <a
                  href={`tel:${office.phoneHref || office.phone}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary,#0F2347)] hover:text-[var(--color-accent,#0099FF)] transition-colors pt-1"
                >
                  <Phone className="w-4 h-4 text-[var(--color-accent,#0099FF)]" />
                  {office.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Discreet Admin Link */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>{settings?.copyrightText}</p>
          <Link
            to="/admin"
            className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
