import { emptyEventForm } from '../../schemas/eventFormSchema';
import { mapEventFormToPreview } from './mapEventFormToPreview';

describe('mapEventFormToPreview', () => {
  it('shows the typed name and description with the organization', () => {
    const preview = mapEventFormToPreview(
      { eventName: ' Queer Dance Party ', eventDescription: 'Three DJs.\n\nOne big floor.' },
      'Together Toronto'
    );

    expect(preview).toMatchObject({
      title: 'Queer Dance Party',
      description: 'Three DJs.\n\nOne big floor.',
      organizer: { name: 'Together Toronto' },
    });
  });

  it.each([emptyEventForm, { eventName: '  ', eventDescription: '\n' }, {}])(
    'uses placeholders when nothing is typed',
    (values) => {
      expect(mapEventFormToPreview(values, 'Together Toronto')).toMatchObject({
        title: 'Your event name',
        description: 'Your description will appear here.',
        categoryLabel: 'Category',
        ageLabel: 'Ages',
        schedule: { dateLabel: 'Date not set', timeLabel: 'Time not set' },
      });
    }
  );

  it('labels the category and ages the way the published event does', () => {
    expect(
      mapEventFormToPreview(
        { category: 'WELLNESS', ageRestriction: 'AGE_19_PLUS' },
        'Together Toronto'
      )
    ).toMatchObject({ categoryLabel: 'Health & Wellness', ageLabel: '19+' });
  });

  it.each([
    [null, '9:00 PM EST'],
    ['2026-11-15T02:00:00-05:00[America/Toronto]', '9:00 PM – 2:00 AM EST'],
  ])('shows the schedule in its own timezone, with or without an end', (endDateTime, timeLabel) => {
    expect(
      mapEventFormToPreview(
        { startDateTime: '2026-11-14T21:00:00-05:00[America/Toronto]', endDateTime },
        'Together Toronto'
      ).schedule
    ).toEqual({
      monthLabel: 'Nov',
      dayLabel: '14',
      dateLabel: 'Saturday, November 14',
      timeLabel,
    });
  });

  it('offers no saving or tickets', () => {
    expect(mapEventFormToPreview(emptyEventForm, 'Together Toronto')).toMatchObject({
      canSave: false,
      ticketLink: null,
    });
  });
});
