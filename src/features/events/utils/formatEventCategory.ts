import type { EventCategory } from '#prisma/generated/enums';

const LABELS: Record<EventCategory, string> = {
  SOCIAL: 'Social',
  NIGHTLIFE: 'Nightlife',
  CULTURE_ARTS: 'Culture & Arts',
  WELLNESS: 'Health & Wellness',
  ADVOCACY_EDUCATION: 'Advocacy & Education',
  OTHER: 'Other',
};

export default function formatEventCategory(category: EventCategory) {
  return LABELS[category];
}
