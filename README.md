# AimSoft Edu Theatre — Complete Dynamic Website & Admin CMS

A modern, fully responsive, animation-rich website for **AimSoft Edu Theatre** built with **React 18 + Vite**, **Tailwind CSS**, **GSAP ScrollTrigger**, **Lenis Smooth Scroll**, **Google Firebase (Cloud Firestore + Authentication)**, and **Cloudinary**.

## Key Features

- **Scroll-Controlled Cinematic Hero (`src/components/ScrollHero.jsx`)**: Uses the supplied `Hero Video.mp4` re-encoded with a keyframe every 2 frames (`public/assets/hero-video.mp4`) for flicker-free forward & reverse scroll scrubbing via GSAP ScrollTrigger, with automatic pause on scroll stop, transformation progress indicators, and reduced-motion / poster fallback (`public/assets/hero-poster.jpg`).
- **4 Public Pages**:
  - **Home (`/`)**: Scroll-controlled hero, kinetic marquee, About AimSoft Edu Theatre, Smart Educational Theatre showcase (with interactive Traditional vs. Smart Classroom comparison slider & walkthrough video), Features & Technologies, Applications & Benefits (Schools, Colleges, Universities, Training Centres, Corporate Institutions, Educational Establishments), Featured Projects, Featured Gallery, and Contact CTA. Every section is editable, reorderable, and toggleable via Admin.
  - **Projects (`/#/projects` & `/#/projects/:slug`)**: Smart Theatre portfolio with category filtering, individual project details pages, multi-image full-screen lightbox, video playback popup, and per-project SEO.
  - **Gallery (`/#/gallery`)**: Responsive masonry layout with image/video & category filters, lazy loading, full-screen lightbox, and video playback popup.
  - **Contact (`/#/contact`)**: Dedicated sections for both **India — Head Office (Trivandrum)** and **Kerala — Marketing Office (Chathannoor)** with click-to-call, Google Maps links & embeds, and a spam-protected Enquiry Form saved directly to Firestore.
- **Protected Admin Dashboard (`/#/admin`)**: Accessed via the discreet `Admin` link at the very bottom of the footer (omitted from main navigation). Includes Overview, Hero Manager, Homepage Sections Manager, Projects Manager, Gallery Manager, Centralised Cloudinary Media Library (with automatic global reference replacement & reference-checked safe deletion), Page Content Manager, Website Settings & Live Theme Customizer, Enquiry Manager with CSV Export, and SEO Manager.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env
# Fill in your Firebase & Cloudinary credentials in .env
npm run dev
```

---

## 2. Google Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project (e.g., `aimsoft-edu-theatre`).
2. **Enable Authentication**:
   - Navigate to **Build → Authentication → Sign-in method** and enable **Email/Password**.
   - Go to **Users → Add User** and create your temporary initial admin account, for example:
     - **Temporary Admin Email**: `admin@aimsoftedutheatre.com`
     - **Temporary Admin Password**: Set a strong temporary password (e.g. `AimSoft@2026!Temp`) and change it after first login using the **Change Password** button inside the Admin Dashboard sidebar.
     - *(Passwords are never hardcoded in public source code.)*
3. **Enable Cloud Firestore**:
   - Navigate to **Build → Firestore Database → Create Database** (Production mode).
   - Deploy the included `firestore.rules` and `firestore.indexes.json` via Firebase CLI or paste `firestore.rules` into the Firestore Rules tab.
4. **Register Web App**:
   - Go to **Project Settings → Your apps → Web (`</>`)** and copy the config values into your `.env` file (`VITE_FIREBASE_*`).

### Firestore Database Structure

| Collection / Document | Purpose |
| --- | --- |
| `cms/settings` | Brand name, logo, favicon, description, Trivandrum & Chathannoor offices, social links, navigation, copyright, theme colors/fonts/button styles |
| `cms/hero` | Hero video URL, poster, badge, heading, subheading, description, buttons & links, alignment, overlay color/opacity, visibility |
| `cms/homepageSections` | Ordered array of homepage sections (`about`, `smart_theatre`, `features`, `applications`, `featured_projects`, `featured_gallery`, `contact_cta`, and custom sections) |
| `cms/pages` | Headings, badges, descriptions, and categories for Projects, Gallery, and Contact pages |
| `cms/seo` | Per-page Meta Title, Meta Description, Meta Keywords, OpenGraph & Canonical URL |
| `projects/{projectId}` | Smart Theatre projects with slug, location, category, services, featuredImage, images[], videos[], published, showOnHome, order, and per-project SEO |
| `gallery/{itemId}` | Image & video gallery items with category, caption, mediaType, url, thumbnailUrl, publicId, published, showOnHome, order |
| `media/{mediaId}` | Centralised Cloudinary Media Library metadata (url, publicId, folder, resourceType, originalName) |
| `enquiries/{enquiryId}` | Customer enquiry submissions (name, mobile, email, organisation, location, message, status, createdAt) |

---

## 3. Cloudinary Setup

1. Log in to [Cloudinary](https://cloudinary.com/) and copy your **Cloud Name** into `VITE_CLOUDINARY_CLOUD_NAME`.
2. Go to **Settings → Upload → Upload presets → Add upload preset**:
   - **Upload preset name**: `aimsoft_edu_theatre_unsigned` (set this in `VITE_CLOUDINARY_UPLOAD_PRESET`).
   - **Signing Mode**: `Unsigned`.
   - **Folder**: Leave dynamic so the app organises uploads automatically into:
     - `aimsoft-edu-theatre/logo`
     - `aimsoft-edu-theatre/hero`
     - `aimsoft-edu-theatre/homepage`
     - `aimsoft-edu-theatre/projects`
     - `aimsoft-edu-theatre/gallery`
     - `aimsoft-edu-theatre/assets`
3. **Initial Data & Temporary Media Migration**:
   - Sign in to `/#/admin`, open **Overview**, and click:
     1. **Seed Initial Smart Theatre Data to Firestore**
     2. **Import Temporary Images to Cloudinary** (imports all temporary Smart Theatre images into your Cloudinary account and updates every Firestore URL automatically).
   - You can also upload `public/assets/hero-video.mp4` into Cloudinary via **Hero Section → Upload / Pick**.
4. *(Optional)* For permanent server-side deletion of unused Cloudinary assets, deploy `api/cloudinary-delete.js` (e.g. on Vercel) and set `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` as **server-only** environment variables (never prefixed with `VITE_`).

---

## 4. Deployment

### Option A: GitHub Pages (Included Workflow)
1. Push this repository to GitHub (`main` branch).
2. In GitHub **Settings → Secrets and variables → Actions**, add the `VITE_FIREBASE_*` and `VITE_CLOUDINARY_*` repository secrets.
3. In **Settings → Pages**, set Source to **GitHub Actions**. Every push to `main` automatically builds and deploys via `.github/workflows/deploy.yml`.

### Option B: Vercel (Recommended for Serverless Cloudinary Deletion)
1. Import the repository into [Vercel](https://vercel.com/).
2. Add all `VITE_*` variables plus server-only `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.
3. Deploy — Vercel automatically builds the Vite frontend and serves `api/cloudinary-delete.js`.
