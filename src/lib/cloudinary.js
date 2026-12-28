const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'y7ekk66i';
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'edutheatre';
const DELETE_ENDPOINT = import.meta.env.VITE_CLOUDINARY_DELETE_ENDPOINT || '/api/cloudinary-delete';

export const CLOUDINARY_FOLDERS = [
  { id: 'logo', label: 'Logo', path: 'aimsoft-edu-theatre/logo' },
  { id: 'hero', label: 'Hero', path: 'aimsoft-edu-theatre/hero' },
  { id: 'homepage', label: 'Homepage', path: 'aimsoft-edu-theatre/homepage' },
  { id: 'projects', label: 'Projects', path: 'aimsoft-edu-theatre/projects' },
  { id: 'gallery', label: 'Gallery', path: 'aimsoft-edu-theatre/gallery' },
  { id: 'assets', label: 'Other Assets', path: 'aimsoft-edu-theatre/assets' },
];

export const isCloudinaryConfigured = Boolean(
  CLOUD_NAME &&
  UPLOAD_PRESET &&
  CLOUD_NAME !== 'your_cloudinary_cloud_name'
);

/**
 * Applies Cloudinary automatic format (f_auto) and quality (q_auto) optimization
 * plus optional responsive width (w_<width>,c_limit) without stretching or cropping.
 */
export function optimizeMediaUrl(url, options = {}) {
  if (!url || typeof url !== 'string') return url;
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;

  const { width, resourceType = 'image' } = options;
  const transforms = resourceType === 'video'
    ? ['q_auto', 'vc_auto']
    : ['f_auto', 'q_auto', ...(width ? [`w_${width}`, 'c_limit'] : [])];

  const transformStr = transforms.join(',');
  // Avoid duplicating f_auto,q_auto if already present
  if (url.includes('/upload/f_auto') || url.includes('/upload/q_auto')) {
    return url;
  }
  return url.replace('/upload/', `/upload/${transformStr}/`);
}

/**
 * Generates responsive srcset for Cloudinary images.
 */
export function buildResponsiveSrcSet(url) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return undefined;
  const widths = [480, 800, 1200, 1600];
  return widths
    .map((w) => `${optimizeMediaUrl(url, { width: w })} ${w}w`)
    .join(', ');
}

/**
 * Uploads a File object OR a remote authorised image URL directly to Cloudinary
 * using an unsigned upload preset (no API secret exposed in client code).
 */
export async function uploadToCloudinary(fileOrUrl, folderId = 'assets', onProgress) {
  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in your .env file.'
    );
  }

  const folderObj = CLOUDINARY_FOLDERS.find((f) => f.id === folderId) || CLOUDINARY_FOLDERS[5];
  const isVideo =
    (fileOrUrl instanceof File && fileOrUrl.type.startsWith('video/')) ||
    (typeof fileOrUrl === 'string' && /\.(mp4|webm|mov)(\?|$)/i.test(fileOrUrl));
  const resourceType = isVideo ? 'video' : 'image';

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`;
  const formData = new FormData();
  formData.append('file', fileOrUrl);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', folderObj.path);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);

    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    });

    xhr.onload = () => {
      try {
        const res = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve({
            url: optimizeMediaUrl(res.secure_url, { resourceType }),
            rawUrl: res.secure_url,
            publicId: res.public_id,
            resourceType,
            folder: folderId,
            width: res.width || null,
            height: res.height || null,
            format: res.format || '',
            bytes: res.bytes || 0,
            originalName:
              fileOrUrl instanceof File
                ? fileOrUrl.name
                : res.original_filename || res.public_id.split('/').pop(),
          });
        } else {
          reject(new Error(res.error?.message || 'Cloudinary upload failed'));
        }
      } catch (err) {
        reject(new Error('Invalid response from Cloudinary'));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading to Cloudinary'));
    xhr.send(formData);
  });
}

/**
 * Attempts server-side deletion via configured serverless endpoint.
 * Never exposes API secret in the browser.
 */
export async function deleteFromCloudinaryServer(publicId, resourceType = 'image') {
  if (!publicId || !DELETE_ENDPOINT) return { skipped: true };
  try {
    const res = await fetch(DELETE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId, resourceType }),
    });
    return await res.json();
  } catch (err) {
    return { skipped: true, reason: err.message };
  }
}
