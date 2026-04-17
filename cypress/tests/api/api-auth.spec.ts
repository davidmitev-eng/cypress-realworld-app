import { User } from "../../../src/models";

const apiUrl = Cypress.env("apiUrl");

describe("Authentication & Authorization API", function () {
  beforeEach(function () {
    cy.task("db:seed");
  });

  context("Unauthenticated requests (no session)", function () {
    // Do NOT call cy.loginByApi() — these tests verify 401 without auth

    it("GET /users returns 401 when not authenticated", function () {
      cy.request({
        method: "GET",
        url: `${apiUrl}/users`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(401);
        expect(response.body).to.have.property("error", "Unauthorized");
      });
    });

    it("GET /transactions returns 401 when not authenticated", function () {
      cy.request({
        method: "GET",
        url: `${apiUrl}/transactions`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });

    it("GET /checkAuth returns 401 when not authenticated", function () {
      cy.request({
        method: "GET",
        url: `${apiUrl}/checkAuth`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(401);
        expect(response.body).to.have.property("error");
      });
    });

    it("GET /notifications returns 401 when not authenticated", function () {
      cy.request({
        method: "GET",
        url: `${apiUrl}/notifications`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });

    it("GET /bankaccounts returns 401 when not authenticated", function () {
      cy.request({
        method: "GET",
        url: `${apiUrl}/bankaccounts`,
        failOnStatusCode: false,
      }).then((response) => {
        expect(response.status).to.eq(401);
      });
    });
  });

  context("Cross-user authorization", function () {
    it("GET /users/:userId returns 401 for a different user's ID", function () {
      cy.database("filter", "users").then((users: User[]) => {
        const authenticatedUser = users[0];
        const otherUser = users[1];

        cy.loginByApi(authenticatedUser.username).then(() => {
          cy.request({
            method: "GET",
            url: `${apiUrl}/users/${otherUser.id}`,
            failOnStatusCode: false,
          }).then((response) => {
            expect(response.status).to.eq(401);
            expect(response.body).to.have.property("error", "Unauthorized");
          });
        });
      });
    });
  });
});
