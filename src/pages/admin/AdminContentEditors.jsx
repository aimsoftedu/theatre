import React, { useState } from 'react';
import {
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Film,
  Edit3,
  Check,
  X,
} from 'lucide-react';
import { saveCmsDoc, saveProject, deleteProject, saveGalleryItem, deleteGalleryItem } from '../../lib/cmsService';

/* ==================== HERO EDITOR ==================== */
export function HeroEditor({ hero, onSaved, openMediaPicker, notify }) {
  const [form, setForm] = useState({ ...hero });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveCmsDoc('hero', form);
      await onSaved();
      notify('Hero section updated in Firebase.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Hero Section Management</h2>
          <p className="text-xs text-slate-500">
            Control the scroll-synchronised hero video, typography, overlay, CTA buttons, and visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Hero Changes'}
        </button>
      </div>

      {/* Live Preview Card */}
      <div className="relative rounded-3xl overflow-hidden h-64 bg-[#09152B] border border-slate-200 shadow-card flex items-end p-6">
        <img
          src={form.posterUrl || './assets/hero-poster.jpg'}
          alt="Hero Preview"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: form.overlayColor, opacity: form.overlayOpacity }}
        />
        <div
          className={`relative z-10 w-full max-w-xl space-y-2 ${
            form.textAlignment === 'center'
              ? 'mx-auto text-center'
              : form.textAlignment === 'right'
              ? 'ml-auto text-right'
              : 'text-left'
          }`}
          style={{ color: form.textColor }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
            {form.badge}
          </span>
          <h3 className="font-display font-extrabold text-2xl leading-tight">{form.heading}</h3>
          <p className="text-xs opacity-90">{form.subheading}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <span className="text-sm font-bold text-[#0F2347]">Hero Section Visibility</span>
          <button
            type="button"
            onClick={() => setForm((f) => ({ ...f, visible: !f.visible }))}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${
              form.visible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {form.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {form.visible ? 'Visible on Homepage' : 'Hidden'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Hero Video URL</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.videoUrl || ''}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  openMediaPicker('hero', 'video/*', false, (m) => setForm({ ...form, videoUrl: m.url }))
                }
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                <Film className="w-4 h-4 text-[#0099FF]" />
                Upload / Pick
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Poster Fallback Image</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.posterUrl || ''}
                onChange={(e) => setForm({ ...form, posterUrl: e.target.value })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  openMediaPicker('hero', 'image/*', false, (m) => setForm({ ...form, posterUrl: m.url }))
                }
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                <ImageIcon className="w-4 h-4 text-[#0099FF]" />
                Pick
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Badge Label</label>
            <input
              type="text"
              value={form.badge || ''}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Heading</label>
            <input
              type="text"
              value={form.heading || ''}
              onChange={(e) => setForm({ ...form, heading: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Subheading</label>
          <input
            type="text"
            value={form.subheading || ''}
            onChange={(e) => setForm({ ...form, subheading: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
          <textarea
            rows={3}
            value={form.description || ''}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Primary Button Text</label>
            <input
              type="text"
              value={form.primaryButtonText || ''}
              onChange={(e) => setForm({ ...form, primaryButtonText: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Primary Button Link</label>
            <input
              type="text"
              value={form.primaryButtonLink || ''}
              onChange={(e) => setForm({ ...form, primaryButtonLink: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Secondary Button Text</label>
            <input
              type="text"
              value={form.secondaryButtonText || ''}
              onChange={(e) => setForm({ ...form, secondaryButtonText: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Secondary Button Link</label>
            <input
              type="text"
              value={form.secondaryButtonLink || ''}
              onChange={(e) => setForm({ ...form, secondaryButtonLink: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Text Color</label>
            <input
              type="color"
              value={form.textColor || '#FFFFFF'}
              onChange={(e) => setForm({ ...form, textColor: e.target.value })}
              className="w-full h-10 rounded-xl border border-slate-200 cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Text Alignment</label>
            <select
              value={form.textAlignment || 'left'}
              onChange={(e) => setForm({ ...form, textAlignment: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Overlay Color</label>
            <input
              type="color"
              value={form.overlayColor || '#09152B'}
              onChange={(e) => setForm({ ...form, overlayColor: e.target.value })}
              className="w-full h-10 rounded-xl border border-slate-200 cursor-pointer"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              Overlay Opacity ({Math.round((form.overlayOpacity ?? 0.42) * 100)}%)
            </label>
            <input
              type="range"
              min="0"
              max="0.9"
              step="0.02"
              value={form.overlayOpacity ?? 0.42}
              onChange={(e) => setForm({ ...form, overlayOpacity: Number(e.target.value) })}
              className="w-full accent-[#0099FF] mt-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== HOMEPAGE SECTIONS EDITOR ==================== */
export function HomepageSectionsEditor({ sections, onSaved, openMediaPicker, notify }) {
  const [list, setList] = useState([...(sections || [])].sort((a, b) => (a.order || 0) - (b.order || 0)));
  const [editingIdx, setEditingIdx] = useState(null);
  const [saving, setSaving] = useState(false);

  const persist = async (nextList) => {
    setSaving(true);
    try {
      const normalized = nextList.map((s, i) => ({ ...s, order: i + 1 }));
      await saveCmsDoc('homepageSections', { sections: normalized });
      setList(normalized);
      await onSaved();
      notify('Homepage sections saved to Firebase.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const move = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[idx], next[target]] = [next[target], next[idx]];
    setList(next);
  };

  const addCustomSection = () => {
    const newSec = {
      id: `custom-${Date.now()}`,
      type: 'custom',
      enabled: true,
      order: list.length + 1,
      badge: 'New Section',
      heading: 'Custom Smart Theatre Highlight',
      subheading: 'Add a subheading or leave blank.',
      description: 'Enter your section details here.',
      imageUrl: '',
      buttonText: 'Contact Us',
      buttonLink: '/contact',
      bgColor: '#FFFFFF',
      textColor: '#0F172A',
    };
    const next = [...list, newSec];
    setList(next);
    setEditingIdx(next.length - 1);
  };

  const updateSectionField = (idx, key, val) => {
    setList((prev) => prev.map((s, i) => (i === idx ? { ...s, [key]: val } : s)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Homepage Management</h2>
          <p className="text-xs text-slate-500">
            Reorder, show/hide, edit, add, or delete homepage sections and replace temporary images.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={addCustomSection}
            className="btn-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            Add Section
          </button>
          <button
            type="button"
            onClick={() => persist(list)}
            disabled={saving}
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save All Sections'}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {list.map((sec, idx) => (
          <div key={sec.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-100 text-xs font-bold text-slate-600 flex items-center justify-center">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#0F2347]">
                    {sec.heading || sec.id}
                  </h3>
                  <span className="text-[11px] uppercase text-slate-400 font-semibold">{sec.type}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === list.length - 1}
                  className="p-2 rounded-lg hover:bg-slate-100 disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => updateSectionField(idx, 'enabled', !sec.enabled)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    sec.enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {sec.enabled ? 'Visible' : 'Hidden'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingIdx(editingIdx === idx ? null : idx)}
                  className="px-3 py-1.5 rounded-lg bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold"
                >
                  {editingIdx === idx ? 'Close' : 'Edit'}
                </button>
                <button
                  type="button"
                  onClick={() => setList((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                  title="Delete Section"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {editingIdx === idx && (
              <div className="p-5 border-t border-slate-100 bg-slate-50/70 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Badge</label>
                    <input
                      type="text"
                      value={sec.badge || ''}
                      onChange={(e) => updateSectionField(idx, 'badge', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Heading</label>
                    <input
                      type="text"
                      value={sec.heading || ''}
                      onChange={(e) => updateSectionField(idx, 'heading', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Subheading</label>
                  <input
                    type="text"
                    value={sec.subheading || ''}
                    onChange={(e) => updateSectionField(idx, 'subheading', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={sec.description || ''}
                    onChange={(e) => updateSectionField(idx, 'description', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {'imageUrl' in sec && (
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Section Image</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={sec.imageUrl || ''}
                          onChange={(e) => updateSectionField(idx, 'imageUrl', e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openMediaPicker('homepage', 'image/*', false, (m) =>
                              updateSectionField(idx, 'imageUrl', m.url)
                            )
                          }
                          className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                        >
                          Replace
                        </button>
                      </div>
                    </div>
                  )}

                  {'beforeImageUrl' in sec && (
                    <>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                          Before Image (Traditional)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={sec.beforeImageUrl || ''}
                            onChange={(e) => updateSectionField(idx, 'beforeImageUrl', e.target.value)}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openMediaPicker('homepage', 'image/*', false, (m) =>
                                updateSectionField(idx, 'beforeImageUrl', m.url)
                              )
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                          >
                            Replace
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                          After Image (Smart Theatre)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={sec.afterImageUrl || ''}
                            onChange={(e) => updateSectionField(idx, 'afterImageUrl', e.target.value)}
                            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              openMediaPicker('homepage', 'image/*', false, (m) =>
                                updateSectionField(idx, 'afterImageUrl', m.url)
                              )
                            }
                            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                          >
                            Replace
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Button Text</label>
                    <input
                      type="text"
                      value={sec.buttonText || ''}
                      onChange={(e) => updateSectionField(idx, 'buttonText', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Button Link</label>
                    <input
                      type="text"
                      value={sec.buttonLink || ''}
                      onChange={(e) => updateSectionField(idx, 'buttonLink', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Background Color</label>
                    <input
                      type="color"
                      value={sec.bgColor || '#FFFFFF'}
                      onChange={(e) => updateSectionField(idx, 'bgColor', e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Text Color</label>
                    <input
                      type="color"
                      value={sec.textColor || '#0F172A'}
                      onChange={(e) => updateSectionField(idx, 'textColor', e.target.value)}
                      className="w-full h-10 rounded-xl border border-slate-200 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== PROJECTS EDITOR ==================== */
export function ProjectsEditor({ projects, onSaved, openMediaPicker, notify }) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const startNew = () => {
    setEditing({
      id: '',
      slug: '',
      title: '',
      location: '',
      category: 'Smart Auditorium',
      shortDescription: '',
      detailedDescription: '',
      services: ['Smart Theatre Design', 'Acoustic Wall Panels'],
      featuredImage: '',
      images: [],
      videos: [],
      order: (projects?.length || 0) + 1,
      published: true,
      showOnHome: true,
      seo: { metaTitle: '', metaDescription: '', metaKeywords: '', ogTitle: '', ogDescription: '', ogImage: '' },
    });
  };

  const handleSave = async () => {
    if (!editing.title?.trim()) {
      notify('Project title is required.', 'error');
      return;
    }
    setSaving(true);
    try {
      await saveProject(editing);
      await onSaved();
      setEditing(null);
      notify('Project saved to Firebase.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await deleteProject(id);
      await onSaved();
      notify('Project deleted.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  if (editing) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h2 className="font-display font-bold text-xl text-[#0F2347]">
            {editing.id ? `Edit Project: ${editing.title}` : 'Add New Smart Theatre Project'}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn-primary inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Project Title *</label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Location</label>
            <input
              type="text"
              value={editing.location}
              onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
            <input
              type="text"
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Display Order</label>
            <input
              type="number"
              value={editing.order || 1}
              onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 pt-4">
            <input
              type="checkbox"
              checked={editing.published !== false}
              onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              className="w-4 h-4 accent-[#0099FF]"
            />
            Published
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 pt-4">
            <input
              type="checkbox"
              checked={Boolean(editing.showOnHome)}
              onChange={(e) => setEditing({ ...editing, showOnHome: e.target.checked })}
              className="w-4 h-4 accent-[#0099FF]"
            />
            Show on Home Page
          </label>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Short Description</label>
          <textarea
            rows={2}
            value={editing.shortDescription}
            onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Detailed Description</label>
          <textarea
            rows={4}
            value={editing.detailedDescription}
            onChange={(e) => setEditing({ ...editing, detailedDescription: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
            Services Implemented (comma-separated)
          </label>
          <input
            type="text"
            value={(editing.services || []).join(', ')}
            onChange={(e) =>
              setEditing({
                ...editing,
                services: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
              })
            }
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        {/* Featured Image */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Featured Image</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={editing.featuredImage || ''}
              onChange={(e) => setEditing({ ...editing, featuredImage: e.target.value })}
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                openMediaPicker('projects', 'image/*', false, (m) =>
                  setEditing({ ...editing, featuredImage: m.url, isTemporaryMedia: false })
                )
              }
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
            >
              Upload / Replace
            </button>
          </div>
        </div>

        {/* Multiple Images */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase text-slate-500">
              Project Images ({(editing.images || []).length})
            </label>
            <button
              type="button"
              onClick={() =>
                openMediaPicker('projects', 'image/*', true, (items) => {
                  const urls = (Array.isArray(items) ? items : [items]).map((m) => m.url);
                  setEditing((prev) => ({
                    ...prev,
                    images: [...(prev.images || []), ...urls],
                    isTemporaryMedia: false,
                  }));
                })
              }
              className="text-xs font-bold text-[#0099FF] hover:underline"
            >
              + Add Multiple Images via Cloudinary
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(editing.images || []).map((url, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-50">
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() =>
                    setEditing((prev) => ({
                      ...prev,
                      images: prev.images.filter((_, i) => i !== idx),
                    }))
                  }
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Project Videos */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-bold uppercase text-slate-500">
              Project Video URLs (one per line or upload)
            </label>
            <button
              type="button"
              onClick={() =>
                openMediaPicker('projects', 'video/*', false, (m) =>
                  setEditing((prev) => ({ ...prev, videos: [...(prev.videos || []), m.url] }))
                )
              }
              className="text-xs font-bold text-[#0099FF] hover:underline"
            >
              + Upload Video
            </button>
          </div>
          <textarea
            rows={2}
            value={(editing.videos || []).join('\n')}
            onChange={(e) =>
              setEditing({
                ...editing,
                videos: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
              })
            }
            placeholder="https://www.youtube.com/embed/... or Cloudinary video URL"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        {/* Project SEO */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2347]">Project SEO Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Meta Title"
              value={editing.seo?.metaTitle || ''}
              onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaTitle: e.target.value } })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Meta Keywords"
              value={editing.seo?.metaKeywords || ''}
              onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaKeywords: e.target.value } })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Meta Description"
            value={editing.seo?.metaDescription || ''}
            onChange={(e) => setEditing({ ...editing, seo: { ...(editing.seo || {}), metaDescription: e.target.value } })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Projects Management</h2>
          <p className="text-xs text-slate-500">
            Manage Smart Theatre projects, replace temporary images, toggle publishing & homepage visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          Add New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(projects || []).map((p) => (
          <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4 items-center">
            <img
              src={p.featuredImage}
              alt={p.title}
              className="w-24 h-20 rounded-xl object-cover bg-slate-100 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-sm text-[#0F2347] truncate">{p.title}</h3>
              </div>
              <p className="text-xs text-slate-500 truncate">{p.location} · {p.category}</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${p.published !== false ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {p.published !== false ? 'Published' : 'Draft'}
                </span>
                {p.showOnHome && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700">
                    On Homepage
                  </span>
                )}
                {p.isTemporaryMedia && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                    Temp Image
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setEditing(p)}
                className="p-2 rounded-lg bg-slate-100 hover:bg-[#0099FF] hover:text-white transition-colors"
                title="Edit"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== GALLERY EDITOR ==================== */
export function GalleryEditor({ gallery, onSaved, openMediaPicker, notify }) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const startNew = () => {
    setEditing({
      id: '',
      title: '',
      caption: '',
      category: 'Smart Auditorium',
      mediaType: 'image',
      url: '',
      thumbnailUrl: '',
      order: (gallery?.length || 0) + 1,
      published: true,
      showOnHome: true,
    });
  };

  const handleSave = async () => {
    if (!editing.title?.trim() || !editing.url?.trim()) {
      notify('Title and media URL are required.', 'error');
      return;
    }
    setSaving(true);
    try {
      await saveGalleryItem({
        ...editing,
        thumbnailUrl: editing.thumbnailUrl || editing.url,
      });
      await onSaved();
      setEditing(null);
      notify('Gallery item saved.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    try {
      await deleteGalleryItem(id);
      await onSaved();
      notify('Gallery item deleted.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-[#0F2347]">Gallery Management</h2>
          <p className="text-xs text-slate-500">
            Upload images & videos via Cloudinary, manage categories, captions, and homepage visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          Add Gallery Item
        </button>
      </div>

      {editing && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg text-[#0F2347]">
              {editing.id ? 'Edit Gallery Item' : 'New Gallery Item'}
            </h3>
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-1.5 text-xs font-semibold text-slate-500">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
              >
                <Check className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Title *"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <input
              type="text"
              placeholder="Category (e.g. Smart Podium)"
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={editing.mediaType}
              onChange={(e) => setEditing({ ...editing, mediaType: e.target.value })}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Media URL (Image or Video)"
              value={editing.url}
              onChange={(e) => setEditing({ ...editing, url: e.target.value })}
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                openMediaPicker(
                  'gallery',
                  editing.mediaType === 'video' ? 'video/*' : 'image/*',
                  false,
                  (m) =>
                    setEditing({
                      ...editing,
                      url: m.url,
                      thumbnailUrl: editing.mediaType === 'image' ? m.url : editing.thumbnailUrl,
                      publicId: m.publicId || '',
                      isTemporaryMedia: false,
                    })
                )
              }
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
            >
              Upload / Replace
            </button>
          </div>

          <textarea
            rows={2}
            placeholder="Caption / Description"
            value={editing.caption || ''}
            onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
            className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
          />

          <div className="flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-500">Order:</label>
              <input
                type="number"
                value={editing.order || 1}
                onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })}
                className="w-20 px-2.5 py-1 rounded-lg border border-slate-200 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={editing.published !== false}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                className="accent-[#0099FF]"
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={Boolean(editing.showOnHome)}
                onChange={(e) => setEditing({ ...editing, showOnHome: e.target.checked })}
                className="accent-[#0099FF]"
              />
              Show on Home Page
            </label>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(gallery || []).map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="aspect-video bg-slate-100 relative">
              <img
                src={item.thumbnailUrl || item.url}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-slate-950/70 text-white text-[10px] font-bold uppercase">
                {item.mediaType}
              </span>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <h4 className="font-display font-bold text-sm text-[#0F2347]">{item.title}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{item.category}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-sky-600">
                  {item.showOnHome ? 'On Home' : 'Gallery Only'}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#0099FF] hover:text-white"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
