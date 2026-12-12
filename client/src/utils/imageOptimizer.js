/**
 * Appends `f_auto,q_auto` optimization transformations to Cloudinary image URLs
 * without duplicating existing transformation parameters.
 *
 * @param {string} url - Original image URL
 * @param {string} [fallback] - Optional fallback URL if url is empty
 * @returns {string} Optimized image URL
 */
export function optimizeCloudinaryUrl(url, fallback = '') {
  if (!url || typeof url !== 'string') return fallback;
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }

  const [beforeUpload, afterUpload] = url.split('/image/upload/');
  if (!afterUpload) return url;

  const firstSegment = afterUpload.split('/')[0] || '';
  const hasFAuto = firstSegment.includes('f_auto');
  const hasQAuto = firstSegment.includes('q_auto');

  if (hasFAuto && hasQAuto) {
    return url;
  }

  return `${beforeUpload}/image/upload/f_auto,q_auto/${afterUpload}`;
}

