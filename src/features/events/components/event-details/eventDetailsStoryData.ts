import type { EventDetailsViewModel } from './mapEventToDetailsViewModel';

/** Sample event shared by the event stories. */
export const storyEvent: EventDetailsViewModel = {
  id: 'event-1',
  title: 'Queer Dance Party',
  description: 'A night of dancing with local DJs.\n\nAll are welcome.',
  tags: ['dance', 'drag', 'live DJ'],
  imageUrl: '/stockEvent.jpg',
  price: { amount: '$20 – $35', currency: 'CAD' },
  ticketLink: 'https://tickets.example.com/event-1',
  canSave: true,
  isSaved: false,
  categoryLabel: 'Nightlife',
  ageLabel: '19+',
  organizer: {
    name: 'Together Toronto',
    description: 'We host community nights across the city.',
    // A path would make the avatar request the picture from storage.
    imagePath: null,
    website: 'https://together.example.com',
  },
  schedule: {
    monthLabel: 'Nov',
    dayLabel: '14',
    dateLabel: 'Saturday, November 14',
    timeLabel: '9:00 PM – 2:00 AM EST',
  },
  location: {
    address: 'Church St & Wellesley St, Toronto, ON',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Toronto',
  },
};
