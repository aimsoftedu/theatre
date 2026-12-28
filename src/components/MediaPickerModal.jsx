import React, { useState } from 'react';
import { X, Upload, Search, Check, Film, Image as ImageIcon, Loader2 } from 'lucide-react';
import { CLOUDINARY_FOLDERS, uploadToCloudinary, isCloudinaryConfigured } from '../lib/cloudinary';
import { addMediaRecord } from '../lib/cmsService';
import { useSite } from '../context/SiteContext';

export default function MediaPickerModal({
  isOpen,
  onClose,
  onSelect,
  defaultFolder = 'assets',
  accept = 'image/*,video/*',
  multiple = false,
}) {
  const { media, refreshData } = useSite();
  const [tab, setTab] = useState('library'); // 'library' | 'upload'
  const [folderFilter, setFolderFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [uploadFolder, setUploadFolder] = useState(defaultFolder);
  const [queuedFiles, setQueuedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const filteredMedia = (media || []).filter((item) => {
    const matchFolder = folderFilter === 'all' || item.folder === folderFilter;
    const matchSearch =
      !search ||
      (item.originalName || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.folder || '').toLowerCase().includes(search.toLowerCase());
    return matchFolder && matchSearch;
  });

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const previews = files.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
      isVideo: file.type.startsWith('video/'),
    }));
    setQueuedFiles(previews);
    setError('');
  };

  const handleUploadAll = async () => {
    if (!queuedFiles.length) return;
    setUploading(true);
    setError('');
    try {
      const uploadedRecords = [];
      for (let i = 0; i < queuedFiles.length; i++) {
        const res = await uploadToCloudinary(queuedFiles[i].file, uploadFolder, (p) => {
          setProgress(Math.round(((i + p / 100) / queuedFiles.length) * 100));
        });
        const record = await addMediaRecord(res);
        uploadedRecords.push(record);
      }
      await refreshData();
      setQueuedFiles([]);
      setProgress(0);
      if (multiple) {
        onSelect(uploadedRecords);
      } else if (uploadedRecords[0]) {
        onSelect(uploadedRecords[0]);
      }
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[86vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-[#0F2347]">
              Cloudinary Media Library
            </h3>
            <p className="text-xs text-slate-500">
              Select existing media or upload optimised images & videos
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 flex items-center gap-2 border-b border-slate-100">
          <button
            type="button"
            onClick={() => setTab('library')}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              tab === 'library'
                ? 'border-[#0099FF] text-[#0F2347]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Media Library ({media?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setTab('upload')}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              tab === 'upload'
                ? 'border-[#0099FF] text-[#0F2347]'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            Upload New Media
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {tab === 'library' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search media by filename or folder..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0099FF]"
                  />
                </div>
                <select
                  value={folderFilter}
                  onChange={(e) => setFolderFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="all">All Folders</option>
                  {CLOUDINARY_FOLDERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              {filteredMedia.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 border-2 border-dashed border-slate-200 rounded-2xl">
                  No uploaded Cloudinary media found yet. Switch to &ldquo;Upload New Media&rdquo; to upload files.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredMedia.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        onSelect(multiple ? [item] : item);
                        onClose();
                      }}
                      className="group text-left rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0099FF] hover:shadow-md transition-all bg-slate-50"
                    >
                      <div className="aspect-[4/3] relative bg-slate-900/5 overflow-hidden flex items-center justify-center">
                        {item.resourceType === 'video' ? (
                          <div className="flex flex-col items-center gap-1 text-slate-600">
                            <Film className="w-8 h-8 text-[#0099FF]" />
                            <span className="text-[11px] font-semibold">Video</span>
                          </div>
                        ) : (
                          <img
                            src={item.url}
                            alt={item.originalName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            loading="lazy"
                          />
                        )}
                        <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0099FF] text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-semibold text-slate-800 truncate">
                          {item.originalName || item.publicId}
                        </p>
                        <p className="text-[11px] text-slate-400 uppercase">{item.folder}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {!isCloudinaryConfigured && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                  Cloudinary credentials are not set in <code>.env</code> yet. Configure{' '}
                  <code>VITE_CLOUDINARY_CLOUD_NAME</code> and <code>VITE_CLOUDINARY_UPLOAD_PRESET</code> to upload live media.
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4">
                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  Destination Folder:
                </label>
                <select
                  value={uploadFolder}
                  onChange={(e) => setUploadFolder(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {CLOUDINARY_FOLDERS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.label} ({f.path})
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex flex-col items-center justify-center gap-2 py-10 px-6 border-2 border-dashed border-slate-300 hover:border-[#0099FF] rounded-2xl cursor-pointer bg-slate-50/70 transition-colors">
                <Upload className="w-8 h-8 text-[#0099FF]" />
                <span className="text-sm font-semibold text-[#0F2347]">
                  Click to choose {multiple ? 'images or videos' : 'an image or video'}
                </span>
                <span className="text-xs text-slate-500">
                  Automatic format (WebP/AVIF) & quality optimisation applied on delivery
                </span>
                <input
                  type="file"
                  accept={accept}
                  multiple={multiple}
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              {queuedFiles.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase text-slate-500">
                    Preview Before Saving ({queuedFiles.length})
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {queuedFiles.map((q, idx) => (
                      <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                        <div className="aspect-video bg-slate-900 flex items-center justify-center">
                          {q.isVideo ? (
                            <video src={q.previewUrl} className="w-full h-full object-cover" muted />
                          ) : (
                            <img src={q.previewUrl} alt={q.file.name} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <p className="p-2 text-xs truncate text-slate-700 flex items-center gap-1.5">
                          {q.isVideo ? <Film className="w-3.5 h-3.5 text-[#0099FF]" /> : <ImageIcon className="w-3.5 h-3.5 text-[#0099FF]" />}
                          {q.file.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl p-3">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!queuedFiles.length || uploading}
                  onClick={handleUploadAll}
                  className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Uploading {progress}%
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Upload & Select
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
