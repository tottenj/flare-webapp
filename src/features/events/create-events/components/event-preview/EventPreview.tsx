'use client';

import { useWatch } from 'react-hook-form';
import EventDetails from '@/features/events/components/event-details/EventDetails';
import { useObjectUrl } from '@/lib/hooks/useObjectUrl';
import type { EventFormInput } from '../../schemas/eventFormSchema';
import { mapEventFormToPreview } from './mapEventFormToPreview';

/** Shows the event as people will see it, updating as the form around it is filled in. */
export default function EventPreview({ organizerName }: { organizerName: string }) {
  const values = useWatch<EventFormInput>();
  const image = useWatch<EventFormInput, 'image'>({ name: 'image' });
  const imageUrl = useObjectUrl(image);

  return <EventDetails event={mapEventFormToPreview(values, organizerName, imageUrl)} />;
}
