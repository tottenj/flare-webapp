'use client';

import { faBookmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { toast } from '@heroui/react';
import { unstable_rethrow } from 'next/navigation';
import { useState, useTransition } from 'react';
import HeroButton from '@/components/buttons/heroButton/HeroButton';
import saveEvent from '@/lib/serverActions/userActions/saveEvent/saveEvent';

type SaveEventButtonProps = {
  eventId: string;
  isInitiallySaved: boolean;
  fullWidth?: boolean;
};

// The free icon set only has a solid bookmark, so draw just its outline until the event is saved.
const outlineIconClasses =
  'overflow-visible [&>path]:fill-none [&>path]:stroke-current [&>path]:[stroke-width:48]';

export default function SaveEventButton({
  eventId,
  isInitiallySaved,
  fullWidth,
}: SaveEventButtonProps) {
  const [isSaved, setIsSaved] = useState(isInitiallySaved);
  const [isPending, startTransition] = useTransition();

  const toggleSaved = () =>
    startTransition(async () => {
      try {
        const result = await saveEvent({ eventId, save: !isSaved });
        if (result.ok) setIsSaved(!isSaved);
        else toast.danger(result.error.message);
      } catch (error) {
        // Lets Next.js send signed-out visitors to the sign-in page.
        unstable_rethrow(error);
        toast.danger("We couldn't update your saved events. Please try again.");
      }
    });

  return (
    <HeroButton
      variant="tertiary"
      size="lg"
      fullWidth={fullWidth}
      isPending={isPending}
      onPress={toggleSaved}
      aria-label={isSaved ? 'Saved, press to remove' : 'Save event'}
    >
      <FontAwesomeIcon
        icon={faBookmark}
        aria-hidden="true"
        className={isSaved ? undefined : outlineIconClasses}
      />
      {isSaved ? 'Saved' : 'Save'}
    </HeroButton>
  );
}
