import type { Area } from 'react-easy-crop';

/** Cuts the area out of a loaded image, shrinks it to fit maxWidth, and returns it as a JPEG. */
export async function getCroppedImage(
  image: HTMLImageElement,
  area: Area,
  maxWidth: number
): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;

  const scale = Math.min(1, maxWidth / area.width);
  canvas.width = Math.round(area.width * scale);
  canvas.height = Math.round(area.height * scale);

  // JPEGs can't be transparent, and see-through areas would turn black.
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = 'high';
  context.drawImage(
    image,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
}
