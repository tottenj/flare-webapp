'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import PageHeading from '@/components/ui/PageHeading/PageHeading';
import {
  emptyEventForm,
  eventFormSchema,
  type EventFormInput,
  type EventFormValues,
} from '../../schemas/eventFormSchema';
import EventEditor from '../event-editor/EventEditor';
import EventForm from '../event-form/EventForm';
import EventPreview from '../event-preview/EventPreview';

type NewEventProps = {
  organizerName: string;
  backHref: string;
};

/** Owns the form's values, so the form and its preview share them. */
export default function NewEvent({ organizerName, backHref }: NewEventProps) {
  const methods = useForm<EventFormInput, unknown, EventFormValues>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: emptyEventForm,
    mode: 'onTouched',
  });

  return (
    <FormProvider {...methods}>
      <EventEditor
        title="New event"
        backHref={backHref}
        form={
          <div className="flex flex-col gap-6">
            <PageHeading headingSize="md">Create your event.</PageHeading>
            <EventForm />
          </div>
        }
        preview={<EventPreview organizerName={organizerName} />}
      />
    </FormProvider>
  );
}
