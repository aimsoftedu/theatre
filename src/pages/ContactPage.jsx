import React, { useState } from 'react';
import { MapPin, Phone, ExternalLink, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import { submitEnquiry } from '../lib/cmsService';
import { isFirebaseConfigured } from '../lib/firebase';

export default function ContactPage() {
  const { settings, pages, seo } = useSite();
  const offices = settings?.offices || [];

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    organisation: '',
    location: '',
    message: '',
    websiteHp: '', // Honeypot anti-spam field
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Honeypot spam trap
    if (form.websiteHp) return;

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = form.mobile.replace(/[^0-9+]/g, '');
    if (cleanPhone.length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    // Simple client-side rate limit (30s cooldown)
    const lastSubmit = Number(sessionStorage.getItem('aimsoft_last_enquiry') || 0);
    if (Date.now() - lastSubmit < 30000) {
      setError('Please wait a few seconds before submitting another enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      if (isFirebaseConfigured) {
        await submitEnquiry(form);
      }
      sessionStorage.setItem('aimsoft_last_enquiry', String(Date.now()));
      setSubmitted(true);
      setForm({
        name: '',
        mobile: '',
        email: '',
        organisation: '',
        location: '',
        message: '',
        websiteHp: '',
      });
    } catch (err) {
      setError(err.message || 'Could not submit enquiry. Please call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-luminous-mesh min-h-screen">
      <SeoHead seo={seo?.contact} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
            {pages?.contact?.badge || 'Get in Touch'}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
            {pages?.contact?.heading || 'Plan Your Smart Educational Theatre'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {pages?.contact?.description}
          </p>
        </div>

        {/* Two Separate Office Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offices.map((office) => (
            <div
              key={office.id}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-card overflow-hidden flex flex-col justify-between"
            >
              <div className="p-8 space-y-4">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                  {office.region}
                </span>
                <h2 className="font-display font-extrabold text-2xl text-[var(--color-primary,#0F2347)]">
                  {office.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-[#0099FF] shrink-0 mt-0.5" />
                  <span>{office.address}</span>
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`tel:${office.phoneHref || office.phone}`}
                    className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {office.phone}</span>
                  </a>
                  {office.mapsUrl && (
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {office.embedUrl && (
                <div className="h-56 w-full border-t border-slate-100 bg-slate-100">
                  <iframe
                    src={office.embedUrl}
                    title={office.name}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Enquiry Form */}
        <div className="rounded-[2rem] bg-white border border-slate-200/80 shadow-card p-8 sm:p-12 max-w-4xl mx-auto">
          <div className="space-y-2 mb-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--color-primary,#0F2347)]">
              Send an Enquiry
            </h2>
            <p className="text-sm text-slate-600">
              Share your institution details and room requirements. Our Smart Theatre specialists will respond promptly.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-display font-bold text-xl text-emerald-950">
                Thank You — Enquiry Received
              </h3>
              <p className="text-sm text-emerald-800 max-w-md mx-auto">
                Your enquiry has been recorded securely. Our AimSoft Edu Theatre team will contact you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-primary px-6 py-2.5 text-sm font-semibold mt-2"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Hidden Honeypot */}
              <input
                type="text"
                name="websiteHp"
                value={form.websiteHp}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@institution.edu"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Organisation Name
                  </label>
                  <input
                    type="text"
                    name="organisation"
                    value={form.organisation}
                    onChange={handleChange}
                    placeholder="School / College / University / Company"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="City / District / State"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your classroom or auditorium capacity and requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0099FF] focus:outline-none text-sm resize-y"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
