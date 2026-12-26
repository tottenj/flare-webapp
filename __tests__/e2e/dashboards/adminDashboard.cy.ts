import { pendingOrg } from '../constants';
import { SEEDED_TEST_LOCATIONS, SEEDED_TEST_ORGS } from '../../../prisma/seedTest.constants';

const pendingOrgId = SEEDED_TEST_ORGS.pendingOrg.id;

describe('Admin Dashboard', () => {
  beforeEach(() => {
    cy.loginTestAdmin();
    cy.visit('/dashboard');
  });

  it('shows unverified organizations with the proper org card details', () => {
    cy.get('[data-cy="admin-unverified-orgs-section"]').should('be.visible');
    cy.get('[data-cy="admin-unverified-orgs-title"]').should(
      'contain.text',
      'Unverified Organizations'
    );

    cy.get(`[data-cy="admin-org-card-${pendingOrgId}"]`)
      .should('be.visible')
      .within(() => {
        cy.contains(pendingOrg.orgName).should('be.visible');
        cy.contains(SEEDED_TEST_LOCATIONS.primary.address).should('be.visible');
      });
  });

  after(() => {
    cy.clearAllEmulators();
    cy.resetAndSeed();
    cy.seedAuthEmulator();
    cy.seedStorageEmulator();
    cy.then(() => {
      Cypress.session.clearAllSavedSessions();
    });
  });
});
