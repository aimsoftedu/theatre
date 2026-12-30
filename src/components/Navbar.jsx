import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Navbar() {
  const { settings } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navItems = settings?.navigation || [
    { id: 'home', label: 'Home', path: '/' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'gallery', label: 'Gallery', path: '/gallery' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl h-16 flex items-center justify-between px-4 sm:px-6 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 shadow-pill">
        {/* Official Horizontal Logo */}
        <Link to="/" className="flex items-center shrink-0 group">
          <img
            src={settings?.logoUrl || './assets/logo.png'}
            alt={settings?.siteName || 'AimSoft Edu Theatre'}
            className="h-9 sm:h-11 w-auto object-contain drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)] transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.id || item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--color-primary,#0F2347)] text-white shadow-sm'
                    : 'text-[#0F2347] [text-shadow:0_1px_8px_rgba(255,255,255,0.9)] hover:text-[var(--color-accent,#0099FF)] hover:bg-white/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Enquiry CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Enquire Now</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/40 text-[var(--color-primary,#0F2347)] hover:bg-white/50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-7xl rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/30 shadow-xl p-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.id || item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary,#0F2347)] text-white'
                    : 'text-[#0F2347] [text-shadow:0_1px_8px_rgba(255,255,255,0.9)] hover:bg-white/40'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="btn-primary flex items-center justify-center gap-2 w-full py-3 mt-2 text-sm font-semibold"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Request a Consultation</span>
          </Link>
        </div>
      )}
    </header>
  );
}
