import { seededEvents } from '../constants';

describe('Save Event', () => {
  beforeEach(() => {
    cy.resetAndSeed();
    cy.seedAuthEmulator();
    cy.seedStorageEmulator();
  });

  it('hides the save button for the owner org viewing its own event', () => {
    cy.loginTestOrg();
    cy.reload();
    cy.visit(`/event/${seededEvents.upcoming.id}?returnTo=/dashboard`);

    cy.get(`[data-cy="${seededEvents.upcoming.title}-event-modal"]`).should('be.visible');
    cy.get('[data-cy="save-event-button"]').should('not.exist');
  });

  it('hides the save button for logged out users', () => {
    cy.visit(`/event/${seededEvents.verifiedPublished.id}?returnTo=/events`);

    cy.get(`[data-cy="${seededEvents.verifiedPublished.title}-event-modal"]`).should('be.visible');
    cy.get('[data-cy="save-event-button"]').should('not.exist');
  });

  it('shows ticket link in read view for published events that have one', () => {
    cy.visit(`/event/${seededEvents.verifiedPublished.id}?returnTo=/events`);

    cy.get(`[data-cy="${seededEvents.verifiedPublished.title}-event-modal"]`).within(() => {
      cy.contains('Get Tickets')
        .should('be.visible')
        .closest('a')
        .should('have.attr', 'href', seededEvents.verifiedPublished.ticketLink);
    });
  });
});
