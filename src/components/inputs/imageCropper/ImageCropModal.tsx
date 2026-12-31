'use client';

import { Label, Modal, Slider } from '@heroui/react';
import { type RefObject, useEffect, useEffectEvent, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import { getCroppedImage } from './getCroppedImage';

const MAX_ZOOM = 3;

type ImageCropModalProps = Omit<CropEditorProps, 'onClose'> & {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

/** Lets people move and zoom an image inside a frame, and gives back what is in the frame. */
export default function ImageCropModal({
  isOpen,
  onOpenChange,
  ...editorProps
}: ImageCropModalProps) {
  return (
    // A stray click outside while dragging shouldn't lose the crop.
    <Modal.Backdrop isOpen={isOpen} onOpenChange={onOpenChange} isDismissable={false}>
      <Modal.Container>
        <Modal.Dialog>
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading>Crop image</Modal.Heading>
          </Modal.Header>
          <CropEditor {...editorProps} onClose={() => onOpenChange(false)} />
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

type CropEditorProps = {
  imageUrl: string;
  /** Width divided by height. */
  aspect: number;
  maxWidth: number;
  /** Where the frame starts, in percentages, to continue from an earlier crop. */
  initialArea?: Area;
  onCrop: (image: Blob, area: Area) => void;
  onError: () => void;
  onClose: () => void;
  /** Runs once the modal has left the page. */
  onExited: () => void;
};

// Separate from the modal so that each opening starts fresh.
function CropEditor({
  imageUrl,
  aspect,
  maxWidth,
  initialArea,
  onCrop,
  onError,
  onClose,
  onExited,
}: CropEditorProps) {
  const handleExited = useEffectEvent(onExited);
  useEffect(() => () => handleExited(), []);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [imageRef, setImageRef] = useState<RefObject<HTMLImageElement | null> | null>(null);
  const [selection, setSelection] = useState<{ percentages: Area; pixels: Area } | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    const image = imageRef?.current;
    if (!image || !selection) return;

    setIsSaving(true);
    const cropped = await getCroppedImage(image, selection.pixels, maxWidth);
    if (cropped) onCrop(cropped, selection.percentages);
    else onError();
    onClose();
  };

  return (
    <>
      <Modal.Body className="flex flex-col gap-4">
        <div className="bg-surface-secondary relative h-[50vh] max-h-112 overflow-hidden rounded-md">
          <Cropper
            image={imageUrl}
            crop={crop}
            zoom={zoom}
            maxZoom={MAX_ZOOM}
            aspect={aspect}
            initialCroppedAreaPercentages={initialArea}
            setImageRef={setImageRef}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(percentages, pixels) => setSelection({ percentages, pixels })}
            mediaProps={{
              onError: () => {
                onError();
                onClose();
              },
            }}
            cropperProps={{
              role: 'group',
              'aria-label': 'Crop area. Use the arrow keys to move the image.',
            }}
          />
        </div>
        <Slider
          value={zoom}
          minValue={1}
          maxValue={MAX_ZOOM}
          step={0.01}
          formatOptions={{ style: 'percent' }}
          onChange={(next) => {
            if (typeof next === 'number') setZoom(next);
          }}
        >
          <Label>Zoom</Label>
          <Slider.Output />
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb />
          </Slider.Track>
        </Slider>
      </Modal.Body>
      <Modal.Footer>
        <HeroButton variant="tertiary" onPress={onClose}>
          Cancel
        </HeroButton>
        <HeroButton isDisabled={!selection} isPending={isSaving} onPress={() => void handleSave()}>
          Use image
        </HeroButton>
      </Modal.Footer>
    </>
  );
}
