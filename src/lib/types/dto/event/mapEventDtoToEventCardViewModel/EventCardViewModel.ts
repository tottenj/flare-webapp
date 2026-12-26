export type EventCardViewModel = {
  id: string;
  title: string;
  organizerName: string;
  imageUrl?: string | null;
  tags: string[];

  startDateLabel: string;
  startTimeLabel: string;

  endDateLabel?: string;
  endTimeLabel?: string;
  timezoneLabel: string;

  locationLabel?: string | null;
  priceLabel: string;
  ageRestrictionLabel: string;

  description: string;
  ticketLink?: string;

  canSave: boolean;
  isSaved: boolean;
};
