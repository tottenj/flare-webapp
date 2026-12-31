'use client';

import Image from 'next/image';
import { type ChangeEvent, type ReactNode, useId, useRef, useState } from 'react';
import type { Area } from 'react-easy-crop';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import HeroDescription from '../hero/description/HeroDescription';
import HeroFile from '../hero/file/HeroFile';
import Label from '../hero/label/Label';
import ImageCropModal from './ImageCropModal';

type ImageCropperProps = {
  label: string;
  /** The cropped image, as a JPEG that hasn't been uploaded. */
  value?: File | null;
  onChange: (image: File | null) => void;
  /** Width divided by height, such as 2 / 3 for a poster. */
  aspect: number;
  /** Larger crops are shrunk to this many pixels wide. */
  maxWidth?: number;
  description?: ReactNode;
  errorMessage?: string;
};

/** A field for choosing an image and cropping it to a set shape. */
export default function ImageCropper({
  label,
  value,
  onChange,
  aspect,
  maxWidth = 1200,
  description,
  errorMessage,
}: ImageCropperProps) {
  const labelId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [isCropping, setIsCropping] = useState(false);
  // The uncropped file and the last crop, so the crop can be adjusted later.
  const [source, setSource] = useState<File | null>(null);
  const [area, setArea] = useState<Area>();
  const [hasFailed, setHasFailed] = useState(false);
  const sourceUrl = useObjectUrl(source);
  const valueUrl = useObjectUrl(value);
  const error = hasFailed ? 'That image couldn’t be opened. Try another one.' : errorMessage;

  // Choosing and removing swap the controls, which would leave keyboard users at the page's top.
  const keepFocus = () => {
    requestAnimationFrame(() => {
      if (document.activeElement !== document.body) return;
      (inputRef.current ?? resultRef.current)?.focus();
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    // Lets the same file be chosen again after cancelling.
    event.currentTarget.value = '';
    if (!file) return;

    setSource(file);
    setArea(undefined);
    setHasFailed(false);
    setIsCropping(true);
  };

  return (
    <div className="flex w-full flex-col gap-1">
      {valueUrl ? (
        <div
          ref={resultRef}
          role="group"
          tabIndex={-1}
          aria-labelledby={labelId}
          className="flex flex-col gap-1 outline-none"
        >
          <Label id={labelId}>{label}</Label>
          <div className="flex items-end gap-4">
            <div
              className="relative w-28 shrink-0 overflow-hidden rounded-md"
              style={{ aspectRatio: aspect }}
            >
              <Image fill className="object-cover" src={valueUrl} alt="Your cropped image" />
            </div>
            <div className="flex flex-wrap gap-2">
              {sourceUrl && (
                <HeroButton size="sm" variant="tertiary" onPress={() => setIsCropping(true)}>
                  Adjust
                </HeroButton>
              )}
              <HeroButton
                size="sm"
                variant="tertiary"
                onPress={() => {
                  onChange(null);
                  keepFocus();
                }}
              >
                Remove
              </HeroButton>
            </div>
          </div>
        </div>
      ) : (
        <HeroFile
          ref={inputRef}
          label={label}
          accept="image/jpeg,image/png,image/webp"
          aria-invalid={Boolean(error)}
          onChange={handleFileChange}
        />
      )}
      {description != null && <HeroDescription>{description}</HeroDescription>}
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}

      {sourceUrl && (
        <ImageCropModal
          isOpen={isCropping}
          onOpenChange={setIsCropping}
          imageUrl={sourceUrl}
          aspect={aspect}
          maxWidth={maxWidth}
          initialArea={area}
          onCrop={(image, nextArea) => {
            setArea(nextArea);
            const name = (source?.name ?? 'image').replace(/\.[^.]+$/, '');
            onChange(new File([image], `${name}.jpg`, { type: image.type }));
          }}
          onError={() => setHasFailed(true)}
          onExited={keepFocus}
        />
      )}
    </div>
  );
}
