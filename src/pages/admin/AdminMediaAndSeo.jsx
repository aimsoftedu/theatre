import React, { useState } from 'react';
import {
  Save,
  Upload,
  Search,
  Trash2,
  RefreshCw,
  Download,
  Film,
  Eye,
  X,
} from 'lucide-react';
import {
  saveCmsDoc,
  deleteMediaRecord,
  replaceMediaUrlEverywhere,
  findMediaReferences,
  updateEnquiryStatus,
  deleteEnquiry,
} from '../../lib/cmsService';
import { CLOUDINARY_FOLDERS } from '../../lib/cloudinary';

/* ==================== MEDIA LIBRARY ==================== */
export function MediaLibraryPanel({ siteData, onSaved, openMediaPicker, notify }) {
  const [search, setSearch] = useState('');
  const [folder, setFolder] = useState('all');

  const items = (siteData.media || []).filter((m) => {
    const matchF = folder === 'all' || m.folder === folder;
    const matchS =
      !search ||
      (m.originalName || '').toLowerCase().includes(search.toLowerCase()) ||
      (m.folder || '').toLowerCase().includes(search.toLowerCase());
    return matchF && matchS;
  });

  const handleReplace = (oldItem) => {
    openMediaPicker(oldItem.folder || 'assets', 'image/*,video/*', false, async (newMedia) => {
      try {
        await replaceMediaUrlEverywhere(oldItem.url, newMedia, siteData);
        await onSaved();
        notify('Media replaced and all Firebase references updated automatically.');
      } catch (err) {
        notify(err.message, 'error');
      }
    });
  };

  const handleDelete = async (item) => {
    const refs = findMediaReferences(item.url, siteData);
    if (refs.length > 0) {
      notify(`Cannot delete: currently used in ${refs.join(', ')}. Replace it first.`, 'error');
      return;
    }
    if (!window.confirm('Delete this unused media file?')) return;
    try {
      await deleteMediaRecord(item, siteData);
      await onSaved();
      notify('Unused media deleted safely.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">
            Cloudinary Media Library
          </h2>
          <p className="text-xs text-slate-500">
            Centralised media hub. Replacing a file automatically updates all Firebase references.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openMediaPicker('assets', 'image/*,video/*', true, () => onSaved())}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Upload className="w-4 h-4" />
          Upload New Media
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
        <select
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
        >
          <option value="all">All Folders</option>
          {CLOUDINARY_FOLDERS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {items.length === 0 ? (
        <div className="py-14 text-center rounded-3xl bg-white border border-dashed border-slate-300 text-sm text-slate-500">
          No Cloudinary media uploaded yet. Upload files here or run &ldquo;Import Temporary Images to Cloudinary&rdquo; from Overview.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const refs = findMediaReferences(item.url, siteData);
            return (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                <div className="aspect-video bg-slate-100 flex items-center justify-center overflow-hidden">
                  {item.resourceType === 'video' ? (
                    <Film className="w-10 h-10 text-[#0099FF]" />
                  ) : (
                    <img src={item.url} alt={item.originalName} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#0F2347] truncate">{item.originalName}</p>
                    <p className="text-[11px] text-slate-400 uppercase">{item.folder}</p>
                    <p className="text-[11px] mt-1 text-slate-500">
                      {refs.length > 0 ? `In use (${refs.length})` : 'Unused — safe to delete'}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleReplace(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0099FF] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ==================== PAGE CONTENT EDITOR ==================== */
export function PagesEditor({ pages, onSaved, notify }) {
  const [form, setForm] = useState(JSON.parse(JSON.stringify(pages || {})));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveCmsDoc('pages', form);
      await onSaved();
      notify('Page headings and descriptions saved.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Page & Content Management</h2>
          <p className="text-xs text-slate-500">Edit page headers and descriptions for Projects, Gallery, and Contact.</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Pages'}
        </button>
      </div>

      {['projects', 'gallery', 'contact'].map((key) => (
        <div key={key} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-display font-bold text-base uppercase tracking-wider text-[#0099FF]">
            {key} Page
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Badge"
              value={form[key]?.badge || ''}
              onChange={(e) => setForm({ ...form, [key]: { ...form[key], badge: e.target.value } })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Page Heading"
              value={form[key]?.heading || ''}
              onChange={(e) => setForm({ ...form, [key]: { ...form[key], heading: e.target.value } })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Page Description"
            value={form[key]?.description || ''}
            onChange={(e) => setForm({ ...form, [key]: { ...form[key], description: e.target.value } })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      ))}
    </div>
  );
}

/* ==================== WEBSITE SETTINGS & THEME ==================== */
export function SettingsEditor({ settings, onSaved, openMediaPicker, notify }) {
  const [form, setForm] = useState(JSON.parse(JSON.stringify(settings || {})));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveCmsDoc('settings', form);
      await onSaved();
      notify('Website settings and theme updated live.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Website Settings & Theme</h2>
          <p className="text-xs text-slate-500">
            Update branding, logo, offices, social links, colors, typography, and button styles.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Brand Identity */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display font-bold text-base text-[#0F2347]">Brand Identity</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Website Name</label>
            <input
              type="text"
              value={form.siteName || ''}
              onChange={(e) => setForm({ ...form, siteName: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Contact Email</label>
            <input
              type="email"
              value={form.email || ''}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Company Logo URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.logoUrl || ''}
                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={() => openMediaPicker('logo', 'image/*', false, (m) => setForm({ ...form, logoUrl: m.url }))}
                className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-semibold"
              >
                Pick
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Favicon URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.faviconUrl || ''}
                onChange={(e) => setForm({ ...form, faviconUrl: e.target.value })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={() => openMediaPicker('logo', 'image/*', false, (m) => setForm({ ...form, faviconUrl: m.url }))}
                className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-semibold"
              >
                Pick
              </button>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Company Description</label>
          <textarea
            rows={2}
            value={form.companyDescription || ''}
            onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Copyright Text</label>
          <input
            type="text"
            value={form.copyrightText || ''}
            onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      </div>

      {/* Theme Appearance */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display font-bold text-base text-[#0F2347]">Colors, Fonts & Button Styles</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            ['primaryColor', 'Primary Color'],
            ['accentColor', 'Accent Color'],
            ['backgroundColor', 'Background'],
            ['surfaceColor', 'Card Surface'],
            ['textColor', 'Body Text'],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">{label}</label>
              <input
                type="color"
                value={form.theme?.[key] || '#0F2347'}
                onChange={(e) =>
                  setForm({ ...form, theme: { ...(form.theme || {}), [key]: e.target.value } })
                }
                className="w-full h-10 rounded-xl border border-slate-200 cursor-pointer"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Heading Font</label>
            <select
              value={form.theme?.headingFont || 'Plus Jakarta Sans'}
              onChange={(e) =>
                setForm({ ...form, theme: { ...(form.theme || {}), headingFont: e.target.value } })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
              <option value="Space Grotesk">Space Grotesk</option>
              <option value="Inter">Inter</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Body Font</label>
            <select
              value={form.theme?.bodyFont || 'Inter'}
              onChange={(e) =>
                setForm({ ...form, theme: { ...(form.theme || {}), bodyFont: e.target.value } })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="Inter">Inter</option>
              <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
              <option value="Space Grotesk">Space Grotesk</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Base Font Size (px)</label>
            <input
              type="number"
              min="14"
              max="19"
              value={form.theme?.baseFontSize || 16}
              onChange={(e) =>
                setForm({
                  ...form,
                  theme: { ...(form.theme || {}), baseFontSize: Number(e.target.value) },
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Button Style</label>
            <select
              value={form.theme?.buttonStyle || 'pill'}
              onChange={(e) =>
                setForm({ ...form, theme: { ...(form.theme || {}), buttonStyle: e.target.value } })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="pill">Pill (Fully Rounded)</option>
              <option value="rounded">Modern Rounded</option>
              <option value="sharp">Architectural Sharp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Office Locations */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display font-bold text-base text-[#0F2347]">Office Addresses & Phones</h3>
        {(form.offices || []).map((office, idx) => (
          <div key={office.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                type="text"
                value={office.region}
                onChange={(e) => {
                  const offices = [...form.offices];
                  offices[idx] = { ...office, region: e.target.value };
                  setForm({ ...form, offices });
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
              <input
                type="text"
                value={office.name}
                onChange={(e) => {
                  const offices = [...form.offices];
                  offices[idx] = { ...office, name: e.target.value };
                  setForm({ ...form, offices });
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
              <input
                type="text"
                value={office.phone}
                onChange={(e) => {
                  const offices = [...form.offices];
                  offices[idx] = { ...office, phone: e.target.value, phoneHref: e.target.value.replace(/\s+/g, '') };
                  setForm({ ...form, offices });
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
              />
            </div>
            <input
              type="text"
              value={office.address}
              onChange={(e) => {
                const offices = [...form.offices];
                offices[idx] = { ...office, address: e.target.value };
                setForm({ ...form, offices });
              }}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
            />
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display font-bold text-base text-[#0F2347]">Social Media Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {['youtube', 'instagram', 'linkedin', 'facebook'].map((platform) => (
            <div key={platform}>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">{platform}</label>
              <input
                type="url"
                placeholder={`https://${platform}.com/...`}
                value={form.socialLinks?.[platform] || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socialLinks: { ...(form.socialLinks || {}), [platform]: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==================== ENQUIRY MANAGEMENT ==================== */
export function EnquiriesPanel({ enquiries, reloadEnquiries, notify }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = (enquiries || []).filter((e) => {
    const matchStatus = statusFilter === 'All' || e.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      (e.name || '').toLowerCase().includes(q) ||
      (e.mobile || '').toLowerCase().includes(q) ||
      (e.organisation || '').toLowerCase().includes(q) ||
      (e.location || '').toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleStatusChange = async (id, status) => {
    try {
      await updateEnquiryStatus(id, status);
      await reloadEnquiries();
      notify('Enquiry status updated.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    try {
      await deleteEnquiry(id);
      await reloadEnquiries();
      setSelected(null);
      notify('Enquiry deleted.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const exportCsv = () => {
    const headers = ['Date', 'Name', 'Mobile', 'Email', 'Organisation', 'Location', 'Status', 'Message'];
    const rows = filtered.map((e) => [
      e.createdAtDate ? e.createdAtDate.toISOString() : '',
      e.name,
      e.mobile,
      e.email,
      e.organisation,
      e.location,
      e.status,
      (e.message || '').replace(/\n/g, ' '),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aimsoft-edu-theatre-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Enquiry Management</h2>
          <p className="text-xs text-slate-500">
            Review customer enquiries stored in Firebase, update lead status, or export CSV.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={!filtered.length}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:opacity-40"
        >
          <Download className="w-4 h-4" />
          Export CSV ({filtered.length})
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, mobile, organisation, or location..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm"
        >
          {['All', 'New', 'In Progress', 'Contacted', 'Closed'].map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-3.5 px-4">Name & Org</th>
              <th className="py-3.5 px-4">Mobile / Email</th>
              <th className="py-3.5 px-4">Location</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-500 text-sm">
                  No enquiries found.
                </td>
              </tr>
            ) : (
              filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-[#0F2347]">{enq.name}</p>
                    <p className="text-xs text-slate-500">{enq.organisation || '—'}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-slate-800">{enq.mobile}</p>
                    <p className="text-xs text-slate-500">{enq.email || '—'}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600">{enq.location || '—'}</td>
                  <td className="py-3.5 px-4">
                    <select
                      value={enq.status || 'New'}
                      onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold bg-white"
                    >
                      {['New', 'In Progress', 'Contacted', 'Closed'].map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelected(enq)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#0099FF] hover:text-white"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(enq.id)}
                        className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[105] bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#0F2347]">Enquiry Details</h3>
              <button type="button" onClick={() => setSelected(null)} className="p-1.5 rounded-full bg-slate-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p><strong>Name:</strong> {selected.name}</p>
              <p><strong>Mobile:</strong> {selected.mobile}</p>
              <p><strong>Email:</strong> {selected.email || '—'}</p>
              <p><strong>Organisation:</strong> {selected.organisation || '—'}</p>
              <p><strong>Location:</strong> {selected.location || '—'}</p>
              <p><strong>Status:</strong> {selected.status}</p>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-2">
                <p className="text-xs font-bold uppercase text-slate-400 mb-1">Message</p>
                <p className="whitespace-pre-line">{selected.message || 'No message provided.'}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== SEO MANAGER ==================== */
export function SeoEditor({ seo, onSaved, openMediaPicker, notify }) {
  const [form, setForm] = useState(JSON.parse(JSON.stringify(seo || {})));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveCmsDoc('seo', form);
      await onSaved();
      notify('SEO metadata saved and applied dynamically.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">SEO Management</h2>
          <p className="text-xs text-slate-500">
            Configure meta titles, descriptions, keywords, canonical URLs, and OpenGraph social cards per page.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save All SEO'}
        </button>
      </div>

      {['home', 'projects', 'gallery', 'contact'].map((pageKey) => (
        <div key={pageKey} className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-display font-bold text-base uppercase tracking-wider text-[#0099FF]">
            {pageKey} Page SEO
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Meta Title"
              value={form[pageKey]?.metaTitle || ''}
              onChange={(e) =>
                setForm({ ...form, [pageKey]: { ...form[pageKey], metaTitle: e.target.value } })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Meta Keywords"
              value={form[pageKey]?.metaKeywords || ''}
              onChange={(e) =>
                setForm({ ...form, [pageKey]: { ...form[pageKey], metaKeywords: e.target.value } })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Meta Description"
            value={form[pageKey]?.metaDescription || ''}
            onChange={(e) =>
              setForm({ ...form, [pageKey]: { ...form[pageKey], metaDescription: e.target.value } })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Social Share Title (og:title)"
              value={form[pageKey]?.ogTitle || ''}
              onChange={(e) =>
                setForm({ ...form, [pageKey]: { ...form[pageKey], ogTitle: e.target.value } })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Canonical URL"
              value={form[pageKey]?.canonicalUrl || ''}
              onChange={(e) =>
                setForm({ ...form, [pageKey]: { ...form[pageKey], canonicalUrl: e.target.value } })
              }
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Social Share Image URL (og:image)"
              value={form[pageKey]?.ogImage || ''}
              onChange={(e) =>
                setForm({ ...form, [pageKey]: { ...form[pageKey], ogImage: e.target.value } })
              }
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                openMediaPicker('assets', 'image/*', false, (m) =>
                  setForm({ ...form, [pageKey]: { ...form[pageKey], ogImage: m.url } })
                )
              }
              className="px-3.5 py-2 rounded-xl bg-slate-100 text-xs font-semibold"
            >
              Pick Image
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
