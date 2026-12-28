import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  DEFAULT_SETTINGS,
  DEFAULT_HERO,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_PROJECTS,
  DEFAULT_GALLERY,
  DEFAULT_PAGES,
  DEFAULT_SEO,
} from './defaultData';
import { deleteFromCloudinaryServer } from './cloudinary';

function ensureDb() {
  if (!isFirebaseConfigured || !db) {
    throw new Error(
      'Firebase is not configured yet. Add your VITE_FIREBASE_* keys to .env and rebuild.'
    );
  }
  return db;
}

export async function fetchAllPublicCmsData() {
  if (!isFirebaseConfigured || !db) {
    return {
      settings: DEFAULT_SETTINGS,
      hero: DEFAULT_HERO,
      homepageSections: DEFAULT_HOMEPAGE_SECTIONS,
      pages: DEFAULT_PAGES,
      seo: DEFAULT_SEO,
      projects: DEFAULT_PROJECTS,
      gallery: DEFAULT_GALLERY,
      media: [],
      fromFirebase: false,
    };
  }

  try {
    const [
      settingsSnap,
      heroSnap,
      sectionsSnap,
      pagesSnap,
      seoSnap,
      projectsSnap,
      gallerySnap,
      mediaSnap,
    ] = await Promise.all([
      getDoc(doc(db, 'cms', 'settings')),
      getDoc(doc(db, 'cms', 'hero')),
      getDoc(doc(db, 'cms', 'homepageSections')),
      getDoc(doc(db, 'cms', 'pages')),
      getDoc(doc(db, 'cms', 'seo')),
      getDocs(query(collection(db, 'projects'), orderBy('order', 'asc'))),
      getDocs(query(collection(db, 'gallery'), orderBy('order', 'asc'))),
      getDocs(query(collection(db, 'media'), orderBy('createdAt', 'desc'))),
    ]);

    const projects = projectsSnap.empty
      ? DEFAULT_PROJECTS
      : projectsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const gallery = gallerySnap.empty
      ? DEFAULT_GALLERY
      : gallerySnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    const media = mediaSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

    return {
      settings: settingsSnap.exists()
        ? { ...DEFAULT_SETTINGS, ...settingsSnap.data(), theme: { ...DEFAULT_SETTINGS.theme, ...(settingsSnap.data().theme || {}) } }
        : DEFAULT_SETTINGS,
      hero: heroSnap.exists() ? { ...DEFAULT_HERO, ...heroSnap.data() } : DEFAULT_HERO,
      homepageSections:
        sectionsSnap.exists() && Array.isArray(sectionsSnap.data().sections)
          ? sectionsSnap.data().sections
          : DEFAULT_HOMEPAGE_SECTIONS,
      pages: pagesSnap.exists() ? { ...DEFAULT_PAGES, ...pagesSnap.data() } : DEFAULT_PAGES,
      seo: seoSnap.exists() ? { ...DEFAULT_SEO, ...seoSnap.data() } : DEFAULT_SEO,
      projects,
      gallery,
      media,
      fromFirebase: true,
    };
  } catch (err) {
    console.warn('Firestore fetch fallback to defaults:', err.message);
    return {
      settings: DEFAULT_SETTINGS,
      hero: DEFAULT_HERO,
      homepageSections: DEFAULT_HOMEPAGE_SECTIONS,
      pages: DEFAULT_PAGES,
      seo: DEFAULT_SEO,
      projects: DEFAULT_PROJECTS,
      gallery: DEFAULT_GALLERY,
      media: [],
      fromFirebase: false,
    };
  }
}

export async function saveCmsDoc(docId, data) {
  const firestore = ensureDb();
  await setDoc(doc(firestore, 'cms', docId), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

export async function saveProject(project) {
  const firestore = ensureDb();
  const id = project.id || project.slug || `project-${Date.now()}`;
  const slug =
    project.slug ||
    project.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  const payload = { ...project, id, slug, updatedAt: serverTimestamp() };
  await setDoc(doc(firestore, 'projects', id), payload, { merge: true });
  return payload;
}

export async function deleteProject(projectId) {
  const firestore = ensureDb();
  await deleteDoc(doc(firestore, 'projects', projectId));
}

export async function saveGalleryItem(item) {
  const firestore = ensureDb();
  const id = item.id || `gallery-${Date.now()}`;
  const payload = { ...item, id, updatedAt: serverTimestamp() };
  await setDoc(doc(firestore, 'gallery', id), payload, { merge: true });
  return payload;
}

export async function deleteGalleryItem(itemId) {
  const firestore = ensureDb();
  await deleteDoc(doc(firestore, 'gallery', itemId));
}

export async function addMediaRecord(mediaObj) {
  const firestore = ensureDb();
  const docRef = await addDoc(collection(firestore, 'media'), {
    ...mediaObj,
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, ...mediaObj };
}

/**
 * Checks whether a given media URL is currently referenced anywhere in the website
 * so shared media is never accidentally deleted.
 */
export function findMediaReferences(url, siteData) {
  const refs = [];
  if (!url) return refs;

  if (siteData.settings?.logoUrl === url) refs.push('Website Logo');
  if (siteData.settings?.faviconUrl === url) refs.push('Favicon');
  if (siteData.hero?.videoUrl === url) refs.push('Hero Video');
  if (siteData.hero?.posterUrl === url) refs.push('Hero Poster');

  (siteData.homepageSections || []).forEach((s) => {
    const str = JSON.stringify(s);
    if (str.includes(url)) refs.push(`Homepage Section: ${s.heading || s.id}`);
  });

  (siteData.projects || []).forEach((p) => {
    if (p.featuredImage === url || (p.images || []).includes(url) || (p.videos || []).includes(url)) {
      refs.push(`Project: ${p.title}`);
    }
  });

  (siteData.gallery || []).forEach((g) => {
    if (g.url === url || g.thumbnailUrl === url) {
      refs.push(`Gallery: ${g.title}`);
    }
  });

  return refs;
}

/**
 * Replaces an old media URL across settings, hero, homepage sections, projects, and gallery
 * automatically when an admin replaces a media asset in the Media Library.
 */
export async function replaceMediaUrlEverywhere(oldUrl, newMedia, siteData) {
  const firestore = ensureDb();
  const newUrl = newMedia.url;

  const replaceInValue = (val) => {
    if (typeof val === 'string') return val === oldUrl ? newUrl : val;
    if (Array.isArray(val)) return val.map(replaceInValue);
    if (val && typeof val === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(val)) {
        out[k] = replaceInValue(v);
      }
      return out;
    }
    return val;
  };

  if (JSON.stringify(siteData.settings).includes(oldUrl)) {
    await saveCmsDoc('settings', replaceInValue(siteData.settings));
  }
  if (JSON.stringify(siteData.hero).includes(oldUrl)) {
    await saveCmsDoc('hero', replaceInValue(siteData.hero));
  }
  if (JSON.stringify(siteData.homepageSections).includes(oldUrl)) {
    await saveCmsDoc('homepageSections', {
      sections: replaceInValue(siteData.homepageSections),
    });
  }
  for (const p of siteData.projects || []) {
    if (JSON.stringify(p).includes(oldUrl)) {
      const updated = replaceInValue(p);
      updated.isTemporaryMedia = false;
      await setDoc(doc(firestore, 'projects', p.id), updated, { merge: true });
    }
  }
  for (const g of siteData.gallery || []) {
    if (JSON.stringify(g).includes(oldUrl)) {
      const updated = replaceInValue(g);
      updated.isTemporaryMedia = false;
      if (newMedia.publicId) updated.publicId = newMedia.publicId;
      await setDoc(doc(firestore, 'gallery', g.id), updated, { merge: true });
    }
  }
}

export async function deleteMediaRecord(mediaItem, siteData) {
  const firestore = ensureDb();
  const refs = findMediaReferences(mediaItem.url, siteData);
  if (refs.length > 0) {
    throw new Error(`Cannot delete: media is currently in use by ${refs.join(', ')}.`);
  }
  if (mediaItem.publicId) {
    await deleteFromCloudinaryServer(mediaItem.publicId, mediaItem.resourceType || 'image');
  }
  await deleteDoc(doc(firestore, 'media', mediaItem.id));
}

export async function submitEnquiry(payload) {
  const firestore = ensureDb();
  const docRef = await addDoc(collection(firestore, 'enquiries'), {
    name: payload.name.trim(),
    mobile: payload.mobile.trim(),
    email: (payload.email || '').trim(),
    organisation: (payload.organisation || '').trim(),
    location: (payload.location || '').trim(),
    message: (payload.message || '').trim(),
    status: 'New',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function fetchEnquiries() {
  const firestore = ensureDb();
  const snap = await getDocs(query(collection(firestore, 'enquiries'), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAtDate: d.data().createdAt?.toDate ? d.data().createdAt.toDate() : new Date(),
  }));
}

export async function updateEnquiryStatus(enquiryId, status) {
  const firestore = ensureDb();
  await updateDoc(doc(firestore, 'enquiries', enquiryId), { status, updatedAt: serverTimestamp() });
}

export async function deleteEnquiry(enquiryId) {
  const firestore = ensureDb();
  await deleteDoc(doc(firestore, 'enquiries', enquiryId));
}

export async function seedInitialDatabase() {
  const firestore = ensureDb();
  await Promise.all([
    setDoc(doc(firestore, 'cms', 'settings'), { ...DEFAULT_SETTINGS, updatedAt: serverTimestamp() }),
    setDoc(doc(firestore, 'cms', 'hero'), { ...DEFAULT_HERO, updatedAt: serverTimestamp() }),
    setDoc(doc(firestore, 'cms', 'homepageSections'), {
      sections: DEFAULT_HOMEPAGE_SECTIONS,
      updatedAt: serverTimestamp(),
    }),
    setDoc(doc(firestore, 'cms', 'pages'), { ...DEFAULT_PAGES, updatedAt: serverTimestamp() }),
    setDoc(doc(firestore, 'cms', 'seo'), { ...DEFAULT_SEO, updatedAt: serverTimestamp() }),
    ...DEFAULT_PROJECTS.map((p) =>
      setDoc(doc(firestore, 'projects', p.id), { ...p, updatedAt: serverTimestamp() })
    ),
    ...DEFAULT_GALLERY.map((g) =>
      setDoc(doc(firestore, 'gallery', g.id), { ...g, updatedAt: serverTimestamp() })
    ),
  ]);
}
