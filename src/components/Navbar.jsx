import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Navbar() {
  const { settings } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5 px-4 sm:px-6' : 'py-4 px-4 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 transition-all duration-500 rounded-full border ${
          scrolled
            ? 'h-16 bg-white/95 backdrop-blur-xl border-slate-200/80 shadow-pill'
            : 'h-[70px] bg-white/88 backdrop-blur-xl border-white/70 shadow-pill'
        }`}
      >
        {/* Official Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src={settings?.logoUrl || './assets/logo.png'}
            alt={settings?.siteName || 'AimSoft Edu Theatre'}
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-extrabold text-[15px] tracking-tight text-[var(--color-primary,#0F2347)]">
              AIMSOFT
            </span>
            <span className="text-[10px] font-bold tracking-[0.22em] text-[var(--color-accent,#0099FF)] uppercase">
              EDU THEATRE
            </span>
          </div>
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
                    : 'text-slate-700 hover:text-[var(--color-accent,#0099FF)] hover:bg-slate-100/80'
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
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-[var(--color-primary,#0F2347)] hover:bg-slate-200 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-7xl rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-xl p-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => (
            <NavLink
              key={item.id || item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-2xl text-base font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary,#0F2347)] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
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
