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

  it('offers no saving or tickets', () => {
    expect(mapEventFormToPreview(emptyEventForm, 'Together Toronto')).toMatchObject({
      canSave: false,
      ticketLink: null,
    });
  });
});
