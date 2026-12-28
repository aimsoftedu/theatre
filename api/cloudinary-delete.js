/**
 * Serverless Function (Vercel / Netlify / Firebase Functions)
 * Securely deletes an unused asset from Cloudinary using server-side credentials.
 * Never expose CLOUDINARY_API_SECRET in frontend VITE_* variables.
 */
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { publicId, resourceType = 'image' } = req.body || {};
  const cloudName = process.env.VITE_CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!publicId) {
    return res.status(400).json({ error: 'publicId is required' });
  }
  if (!cloudName || !apiKey || !apiSecret) {
    return res.status(501).json({
      error: 'Server-side Cloudinary credentials not configured. Asset removed from Firestore metadata only.',
    });
  }

  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const signatureBase = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash('sha1').update(signatureBase).digest('hex');

    const body = new URLSearchParams({
      public_id: publicId,
      timestamp: String(timestamp),
      api_key: apiKey,
      signature,
    });

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/destroy`,
      { method: 'POST', body }
    );
    const data = await response.json();
    return res.status(response.ok ? 200 : 400).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
