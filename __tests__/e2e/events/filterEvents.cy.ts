import {
  expectFilterChip,
  expectPearsonDistanceFilteredList,
  expectNoFilterChip,
  expectNightlifePearsonDistanceFilteredList,
} from './filterTestHelpers';
import { seededLocations } from '../constants';

describe('Event Filters', () => {
  beforeEach(() => {
    cy.resetAndSeed();
    cy.seedAuthEmulator();
    cy.seedStorageEmulator();
    cy.visit('/events');
  });

  it('keeps location chip and does not expose distance chip in current distance flow', () => {
    cy.visit(`/events?placeId=${seededLocations.primary.placeId}&distance=25`);

    cy.url().should('include', 'placeId=');
    cy.url().should('include', 'distance=');
    expectFilterChip('placeId');
    expectNoFilterChip('distance');
    expectPearsonDistanceFilteredList();
  });

  it('works with multiple filters applied', () => {
    cy.visit(`/events?category=NIGHTLIFE&placeId=${seededLocations.primary.placeId}&distance=25`);

    cy.url().should('include', 'category=NIGHTLIFE');
    cy.url().should('include', `placeId=${seededLocations.primary.placeId}`);
    cy.url().should('include', 'distance=');
    expectFilterChip('category', 'Nightlife');
    expectFilterChip('placeId');
    expectNoFilterChip('distance');
    expectNightlifePearsonDistanceFilteredList();
  });
});
