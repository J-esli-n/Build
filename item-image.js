import { isItemImage } from './domain.js';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxFileBytes = 10 * 1024 * 1024;

export async function prepareItemImage(file) {
  if (!allowedTypes.includes(file.type)) throw new Error('Choose a JPEG, PNG, or WebP image.');
  if (file.size > maxFileBytes) throw new Error('Choose an image smaller than 10 MB.');

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) throw new Error('Could not read this image.');

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Image processing is unavailable in this browser.');
    let maxSide = 1200;
    while (maxSide >= 150) {
      const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of [0.8, 0.6, 0.4]) {
        const result = canvas.toDataURL('image/webp', quality);
        if (isItemImage(result)) return result;
      }
      maxSide = Math.floor(maxSide * 0.7);
    }
    throw new Error('This image is too large to save. Try a smaller image.');
  } catch (error) {
    if (error.name === 'EncodingError') throw new Error('Could not read this image. Try another file.');
    throw error;
  } finally {
    URL.revokeObjectURL(url);
  }
}
