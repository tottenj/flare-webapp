import { Suspense, type ReactNode } from 'react';
import HeroAvatar, { type HeroAvatarProps } from '@/components/ui/HeroAvatar/HeroAvatar';
import { logger } from '@/lib/logger';
import ImageService from '@/lib/services/imageService/ImageService';

type ImageAvatarProps = Omit<HeroAvatarProps, 'children'> & {
  /** Storage path of the picture, or null when there isn't one. */
  path: string | null;
  /** Shown while the picture loads, and when it is missing or fails to load. */
  fallback: ReactNode;
  /** Leave empty when text beside the avatar already names who it shows. */
  alt?: string;
};

// Server component: it looks up the picture's URL itself, so don't import it in a client component.
export default function ImageAvatar({ path, fallback, alt = '', ...props }: ImageAvatarProps) {
  const fallbackAvatar = (
    <HeroAvatar {...props}>
      <HeroAvatar.Fallback>{fallback}</HeroAvatar.Fallback>
    </HeroAvatar>
  );
  if (!path) return fallbackAvatar;

  return (
    <Suspense fallback={fallbackAvatar}>
      <LoadedAvatar path={path} fallback={fallback} alt={alt} {...props} />
    </Suspense>
  );
}

async function LoadedAvatar({
  path,
  fallback,
  alt,
  ...props
}: ImageAvatarProps & { path: string }) {
  const url = await getImageUrl(path);
  return (
    <HeroAvatar {...props}>
      {url && <HeroAvatar.Image alt={alt} src={url} />}
      <HeroAvatar.Fallback>{fallback}</HeroAvatar.Fallback>
    </HeroAvatar>
  );
}

async function getImageUrl(path: string): Promise<string | null> {
  try {
    return await ImageService.getDownloadUrl(path);
  } catch (error) {
    logger.error('AVATAR_IMAGE_LOAD_FAILED', { path, error });
    return null;
  }
}
