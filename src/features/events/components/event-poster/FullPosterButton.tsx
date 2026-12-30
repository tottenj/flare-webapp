'use client';

import { faExpand } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Modal } from '@heroui/react';
import Image from 'next/image';
import HeroButton from '@/components/buttons/heroButton/HeroButton';

type FullPosterButtonProps = {
  title: string;
  imageUrl: string;
  className?: string;
};

export default function FullPosterButton({ title, imageUrl, className }: FullPosterButtonProps) {
  return (
    <Modal>
      <HeroButton variant="ghost" size="sm" className={className}>
        <FontAwesomeIcon icon={faExpand} aria-hidden="true" />
        View full poster
      </HeroButton>
      <Modal.Backdrop>
        <Modal.Container size="cover">
          <Modal.Dialog aria-label={`${title} poster`}>
            <Modal.CloseTrigger />
            <Modal.Body className="relative min-h-0 flex-1">
              {/* Shows the whole poster, whatever its shape. */}
              <Image
                fill
                sizes="100vw"
                className="object-contain"
                src={imageUrl}
                alt={`${title} poster`}
              />
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
