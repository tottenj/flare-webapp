'use client';

import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { toast } from '@heroui/react';
import HeroButton from '@/components/buttons/heroButton/HeroButton';

/** Shares the address of the current page. */
export default function ShareEventButton({ title }: { title: string }) {
  const share = async () => {
    const url = window.location.href;
    try {
      // Not every browser has a share menu, so copy the link where there isn't one.
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied');
      }
    } catch (error) {
      // The person closed the share menu.
      if (error instanceof DOMException && error.name === 'AbortError') return;
      toast.danger("We couldn't share this event. Please try again.");
    }
  };

  return (
    <HeroButton
      isIconOnly
      variant="tertiary"
      className="rounded-full"
      aria-label="Share event"
      onPress={share}
    >
      <FontAwesomeIcon icon={faArrowUpFromBracket} aria-hidden="true" />
    </HeroButton>
  );
}
