import React, { useEffect, useState, useCallback } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  Layers,
  FolderKanban,
  Image as ImageIcon,
  HardDrive,
  FileText,
  Settings,
  Inbox,
  Globe,
  LogOut,
  KeyRound,
  ExternalLink,
  Database,
  CloudUpload,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSite } from '../../context/SiteContext';
import {
  fetchEnquiries,
  seedInitialDatabase,
  addMediaRecord,
  replaceMediaUrlEverywhere,
} from '../../lib/cmsService';
import { uploadToCloudinary, isCloudinaryConfigured } from '../../lib/cloudinary';
import { TEMP_MEDIA_SOURCES } from '../../lib/defaultData';
import MediaPickerModal from '../../components/MediaPickerModal';
import {
  HeroEditor,
  HomepageSectionsEditor,
  ProjectsEditor,
  GalleryEditor,
} from './AdminContentEditors';
import {
  MediaLibraryPanel,
  PagesEditor,
  SettingsEditor,
  EnquiriesPanel,
  SeoEditor,
} from './AdminMediaAndSeo';

const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hero', label: 'Hero Section', icon: Film },
  { id: 'homepage', label: 'Homepage', icon: Layers },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'media', label: 'Media Library', icon: HardDrive },
  { id: 'pages', label: 'Pages', icon: FileText },
  { id: 'settings', label: 'Settings & Theme', icon: Settings },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'seo', label: 'SEO Manager', icon: Globe },
];

export default function AdminDashboard() {
  const { user, loading: authLoading, logout, changePassword } = useAuth();
  const siteData = useSite();
  const [activeTab, setActiveTab] = useState('overview');
  const [enquiries, setEnquiries] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [pwdModal, setPwdModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [busyAction, setBusyAction] = useState('');

  const [mediaPicker, setMediaPicker] = useState({
    open: false,
    folder: 'assets',
    accept: 'image/*,video/*',
    multiple: false,
    onSelect: null,
  });

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const reloadEnquiries = useCallback(async () => {
    try {
      const list = await fetchEnquiries();
      setEnquiries(list);
    } catch {
      setEnquiries([]);
    }
  }, []);

  useEffect(() => {
    if (user) reloadEnquiries();
  }, [user, reloadEnquiries]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm font-semibold text-slate-600">
        Verifying admin session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  const openMediaPicker = (folder, accept, multiple, onSelect) => {
    setMediaPicker({ open: true, folder, accept, multiple, onSelect });
  };

  const handleSeedFirestore = async () => {
    setBusyAction('seed');
    try {
      await seedInitialDatabase();
      await siteData.refreshData();
      notify('Initial AimSoft Edu Theatre Smart Theatre content seeded to Firestore.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyAction('');
    }
  };

  const handleImportTempImagesToCloudinary = async () => {
    if (!isCloudinaryConfigured) {
      notify('Configure VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET first.', 'error');
      return;
    }
    setBusyAction('import');
    try {
      let importedCount = 0;
      for (const [key, sourceUrl] of Object.entries(TEMP_MEDIA_SOURCES)) {
        const uploaded = await uploadToCloudinary(sourceUrl, 'homepage');
        await addMediaRecord({ ...uploaded, originalName: `temp-${key}` });
        await replaceMediaUrlEverywhere(sourceUrl, uploaded, siteData);
        importedCount++;
      }
      await siteData.refreshData();
      notify(`Imported ${importedCount} temporary Smart Theatre images into Cloudinary and updated Firebase.`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyAction('');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      notify('Password must be at least 8 characters.', 'error');
      return;
    }
    try {
      await changePassword(newPassword);
      setPwdModal(false);
      setNewPassword('');
      notify('Admin password updated successfully.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const publishedProjectsCount = (siteData.projects || []).filter((p) => p.published !== false).length;
  const publishedGalleryCount = (siteData.gallery || []).filter((g) => g.published !== false).length;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0F2347] text-white flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={siteData.settings?.logoUrl || './assets/logo.png'}
              alt="AimSoft"
              className="h-9 w-auto max-w-[140px] object-contain bg-white rounded-xl px-2 py-1"
            />
            <div>
              <p className="font-display font-bold text-sm leading-tight">AimSoft Admin</p>
              <p className="text-[10px] text-sky-300 uppercase tracking-wider">Edu Theatre CMS</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active ? 'bg-[#0099FF] text-white shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-sky-200 hover:bg-white/10"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={() => setPwdModal(true)}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10"
          >
            <KeyRound className="w-4 h-4" />
            Change Password
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/20"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-bold text-sm text-[#0F2347] capitalize">
              {NAV_TABS.find((t) => t.id === activeTab)?.label}
            </span>
          </div>
          <span className="text-xs text-slate-500 truncate max-w-[200px]">{user.email}</span>
        </header>

        {toast && (
          <div
            className={`fixed bottom-5 right-5 z-[120] flex items-center gap-2.5 px-5 py-3.5 rounded-2xl shadow-xl text-sm font-semibold ${
              toast.type === 'error'
                ? 'bg-red-600 text-white'
                : 'bg-[#0F2347] text-white'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            )}
            <span>{toast.message}</span>
          </div>
        )}

        <main className="p-4 sm:p-8 max-w-6xl w-full mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F2347]">
                  Dashboard Overview
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Manage your AimSoft Edu Theatre content, Cloudinary media, SEO, and customer enquiries.
                </p>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Projects', value: siteData.projects?.length || 0, sub: `${publishedProjectsCount} Published` },
                  { label: 'Gallery Items', value: siteData.gallery?.length || 0, sub: `${publishedGalleryCount} Published` },
                  { label: 'Total Enquiries', value: enquiries.length, sub: `${enquiries.filter((e) => e.status === 'New').length} New` },
                  { label: 'Media Library', value: siteData.media?.length || 0, sub: 'Cloudinary Hosted' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
                    <p className="font-display font-extrabold text-3xl text-[#0F2347] mt-2">{stat.value}</p>
                    <p className="text-xs font-semibold text-[#0099FF] mt-1">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* One-Click Initialization Utilities */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h2 className="font-display font-bold text-lg text-[#0F2347]">
                  Firebase & Cloudinary Setup Utilities
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Use these one-click tools after connecting your Firebase and Cloudinary credentials to populate Firestore with the initial Smart Theatre data and migrate temporary images into your Cloudinary account.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={handleSeedFirestore}
                    className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold disabled:opacity-50"
                  >
                    <Database className="w-4 h-4" />
                    {busyAction === 'seed' ? 'Seeding Firestore...' : 'Seed Initial Smart Theatre Data to Firestore'}
                  </button>
                  <button
                    type="button"
                    disabled={busyAction !== ''}
                    onClick={handleImportTempImagesToCloudinary}
                    className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold disabled:opacity-50"
                  >
                    <CloudUpload className="w-4 h-4" />
                    {busyAction === 'import' ? 'Importing to Cloudinary...' : 'Import Temporary Images to Cloudinary'}
                  </button>
                </div>
              </div>

              {/* Recent Enquiries */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0F2347]">Recent Enquiries</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs font-bold text-[#0099FF] hover:underline"
                  >
                    View All
                  </button>
                </div>
                {enquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No enquiries submitted yet.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {enquiries.slice(0, 5).map((e) => (
                      <div key={e.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-[#0F2347]">{e.name}</p>
                          <p className="text-xs text-slate-500">
                            {e.organisation || e.location || 'Enquiry'} · {e.mobile}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold">
                          {e.status || 'New'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <HeroEditor
              hero={siteData.hero}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'homepage' && (
            <HomepageSectionsEditor
              sections={siteData.homepageSections}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsEditor
              projects={siteData.projects}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'gallery' && (
            <GalleryEditor
              gallery={siteData.gallery}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'media' && (
            <MediaLibraryPanel
              siteData={siteData}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'pages' && (
            <PagesEditor
              pages={siteData.pages}
              onSaved={siteData.refreshData}
              notify={notify}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsEditor
              settings={siteData.settings}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}

          {activeTab === 'enquiries' && (
            <EnquiriesPanel
              enquiries={enquiries}
              reloadEnquiries={reloadEnquiries}
              notify={notify}
            />
          )}

          {activeTab === 'seo' && (
            <SeoEditor
              seo={siteData.seo}
              onSaved={siteData.refreshData}
              openMediaPicker={openMediaPicker}
              notify={notify}
            />
          )}
        </main>
      </div>

      {/* Global Media Picker */}
      <MediaPickerModal
        isOpen={mediaPicker.open}
        defaultFolder={mediaPicker.folder}
        accept={mediaPicker.accept}
        multiple={mediaPicker.multiple}
        onClose={() => setMediaPicker((prev) => ({ ...prev, open: false }))}
        onSelect={(selected) => mediaPicker.onSelect?.(selected)}
      />

      {/* Change Password Modal */}
      {pwdModal && (
        <div className="fixed inset-0 z-[115] bg-slate-950/60 flex items-center justify-center p-4">
          <form onSubmit={handlePasswordSubmit} className="bg-white rounded-3xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-lg text-[#0F2347]">Change Admin Password</h3>
            <input
              type="password"
              required
              minLength={8}
              placeholder="New password (min 8 characters)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPwdModal(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary px-5 py-2 text-xs font-semibold">
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
