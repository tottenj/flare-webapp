import { EventDto } from '@/features/events/schemas/eventDtoSchema';

export function expectOnlyEventIds(events: EventDto[], expectedIds: string[]) {
  const actualIds = events.map((event) => event.id).sort();
  expect(actualIds).toEqual([...expectedIds].sort());
}
