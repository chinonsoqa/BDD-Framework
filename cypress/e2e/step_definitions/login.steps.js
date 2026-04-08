import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pageObjects/loginPage";

const loginPage = new LoginPage();

Given("I am on the login page", () => {
  cy.visit(Cypress.env("baseURL"));
});

When("I click the login button without entering any credentials", () => {
  loginPage.clickLogin();
});

When("I enter the username {string}", (username) => {
  loginPage.enterUserName(username);
});

When("I click the login button", () => {
  loginPage.clickLogin();
});

When("I log in with username {string} and password {string}", (username, password) => {
  loginPage.login(username, password);
});

When("I log in with valid credentials", () => {
  cy.fixture("testData").then((data) => {
    loginPage.login(data.userName, data.password);
  });
});

Then("the username error message should be displayed", () => {
  cy.get("#emailerror").should("exist");
});

Then("the password error message should be displayed", () => {
  cy.get("#passerror").should("exist");
});

Then("the login error message should be displayed", () => {
  cy.get("#errorMsg").should("exist");
});

Then("I should be redirected to the shop page", () => {
  cy.url().should("include", "/shop");
});

Then("the about link should be visible", () => {
  cy.get('[href="https://qaautomationlabs.com/about/"]').should("exist");
});
