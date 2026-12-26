import { seededEvents } from '../constants';

export function expectFilterChip(key: string, expectedText?: string) {
  const chipSelector = `[data-cy="events-filter-chip-${key}"]`;
  cy.get(chipSelector).should('be.visible');

  if (expectedText) {
    cy.get(chipSelector)
      .invoke('text')
      .then((text) => {
        expect(text.toLowerCase()).to.contain(expectedText.toLowerCase());
      });
  }
}

export function expectNoFilterChip(key: string) {
  cy.get(`[data-cy="events-filter-chip-${key}"]`).should('not.exist');
}

export function expectPearsonDistanceFilteredList() {
  cy.get(`[data-cy="event-row-${seededEvents.verifiedUpcoming.id}"]`, { timeout: 12000 }).should(
    'exist'
  );
  cy.get(`[data-cy="event-row-${seededEvents.verifiedPublished.id}"]`, { timeout: 12000 }).should(
    'exist'
  );
  cy.get(`[data-cy="event-row-${seededEvents.filterSocialHarbourfront.id}"]`, {
    timeout: 12000,
  }).should('exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterCultureNorthYork.id}"]`, {
    timeout: 12000,
  }).should('exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterAdvocacyPearson.id}"]`, {
    timeout: 12000,
  }).should('exist');

  cy.get(`[data-cy="event-row-${seededEvents.filterWellnessScarborough.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterOtherPendingOrg.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
}

export function expectNightlifePearsonDistanceFilteredList() {
  cy.get(`[data-cy="event-row-${seededEvents.verifiedUpcoming.id}"]`, { timeout: 12000 }).should(
    'exist'
  );

  cy.get(`[data-cy="event-row-${seededEvents.verifiedPublished.id}"]`, { timeout: 12000 }).should(
    'not.exist'
  );
  cy.get(`[data-cy="event-row-${seededEvents.filterAdvocacyPearson.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterSocialHarbourfront.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterCultureNorthYork.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterWellnessScarborough.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
  cy.get(`[data-cy="event-row-${seededEvents.filterOtherPendingOrg.id}"]`, {
    timeout: 12000,
  }).should('not.exist');
}
