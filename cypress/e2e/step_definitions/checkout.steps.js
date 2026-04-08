/**
 * Step definitions for the Checkout Page feature.
 */
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pageObjects/loginPage";
import ShopPage from "../../pageObjects/shopPage";
import CartPage from "../../pageObjects/cartPage";
import CheckoutPage from "../../pageObjects/checkoutPage";

const loginPage = new LoginPage();
const shopPage = new ShopPage();
const cartPage = new CartPage();
const checkoutPage = new CheckoutPage();

// ── Random data helpers ──────────────────────────────────────────────────────

function randomString(length = 8) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  return Array.from({ length }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join("");
}

function randomFirstName() {
  const names = ["James", "Maria", "Robert", "Linda", "Ahmed", "Yuki", "Carlos", "Fatima", "Chen", "Olga"];
  return names[Math.floor(Math.random() * names.length)];
}

function randomLastName() {
  const names = ["Smith", "Garcia", "Johnson", "Müller", "Patel", "Tanaka", "Santos", "Kim", "Okafor", "Brown"];
  return names[Math.floor(Math.random() * names.length)];
}

function randomEmail() {
  return `test.${randomString(6)}@mailtest.com`;
}

function randomMobile() {
  return "9" + Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join("");
}

function randomPinCode() {
  return String(100000 + Math.floor(Math.random() * 900000));
}

function randomState() {
  const states = ["Lagos", "California", "Ontario", "Maharashtra", "Bavaria", "Tokyo", "Queensland", "Sao Paulo"];
  return states[Math.floor(Math.random() * states.length)];
}

function randomCity() {
  const cities = ["Ikeja", "Los Angeles", "Toronto", "Mumbai", "Munich", "Shibuya", "Brisbane", "Campinas"];
  return cities[Math.floor(Math.random() * cities.length)];
}

function randomAddress() {
  const num = Math.floor(Math.random() * 9999) + 1;
  const streets = ["Main St", "Cypress Ave", "Oak Blvd", "Elm Drive", "Park Lane", "Test Road", "Automation Way"];
  return `${num} ${streets[Math.floor(Math.random() * streets.length)]}`;
}

function generateCheckoutData() {
  return {
    firstName: randomFirstName(),
    middleName: randomString(5),
    lastName: randomLastName(),
    email: randomEmail(),
    mobile: randomMobile(),
    address: randomAddress(),
    state: randomState(),
    city: randomCity(),
    pinCode: randomPinCode(),
  };
}

// ── Background ───────────────────────────────────────────────────────────────

Given("I am logged in and ready to checkout", () => {
  cy.visit(Cypress.env("baseURL"));
  cy.fixture("testData").then((data) => {
    loginPage.login(data.userName, data.password);
    shopPage.clickMenFashionBtn(data.clickMenFashionBtn);
    shopPage.clickGreenPant(data.getGreenPant);
    cartPage.openCart();
    cartPage.clickCheckoutBtn();
    cy.url().should("include", "/checkout.php");
    cy.contains("Billing Address").should("exist");
  });
});

// ── Happy Path ───────────────────────────────────────────────────────────────

When("I fill in the checkout form with valid random data", () => {
  const checkoutData = generateCheckoutData();
  cy.wrap(checkoutData).as("checkoutData");
  cy.log(`Using: ${checkoutData.firstName} ${checkoutData.lastName}, ${checkoutData.email}`);
  checkoutPage.fillCheckoutForm(checkoutData);
});

When("I fill in the checkout form with valid data excluding middle name", () => {
  const checkoutData = generateCheckoutData();
  checkoutData.middleName = "";
  checkoutPage.fillCheckoutForm(checkoutData);
});

When("I click the continue button", () => {
  checkoutPage.clickContinue();
});

Then("I should be on the confirm details page", () => {
  cy.url().should("include", "/confirm.php");
  cy.contains("Confirm Details").should("exist");
});

When("I click the place order button", () => {
  checkoutPage.clickPlaceOrder();
});

Then("I should see {string} on the page", (text) => {
  cy.contains(text).should("exist");
});

// ── Negative: Empty Required Fields ─────────────────────────────────────────

When("I fill in the checkout form with empty {string}", (field) => {
  const checkoutData = generateCheckoutData();
  checkoutData[field] = "";
  checkoutPage.fillCheckoutForm(checkoutData);
});

Then("I should still be on the checkout page", () => {
  checkoutPage.shouldStillBeOnCheckout();
});

Then("the {string} field should be empty", (field) => {
  cy.get(checkoutPage.selectors[field]).should("have.value", "");
});

// ── Negative: Invalid Formats ────────────────────────────────────────────────

When("I fill in the checkout form with email {string}", (email) => {
  const checkoutData = generateCheckoutData();
  checkoutData.email = email;
  checkoutPage.fillCheckoutForm(checkoutData);
});

Then("the email field should contain {string}", (value) => {
  cy.get(checkoutPage.selectors.email).should("have.value", value);
});

When("I fill in the checkout form with mobile {string}", (mobile) => {
  const checkoutData = generateCheckoutData();
  checkoutData.mobile = mobile;
  checkoutPage.fillCheckoutForm(checkoutData);
});

When("I fill in the checkout form with pin code {string}", (pinCode) => {
  const checkoutData = generateCheckoutData();
  checkoutData.pinCode = pinCode;
  checkoutPage.fillCheckoutForm(checkoutData);
});

// ── Edge Cases ───────────────────────────────────────────────────────────────

When("I click the continue button without filling any fields", () => {
  checkoutPage.clickContinue();
});

Then("all required checkout fields should be empty", () => {
  cy.get(checkoutPage.selectors.firstName).should("have.value", "");
  cy.get(checkoutPage.selectors.lastName).should("have.value", "");
  cy.get(checkoutPage.selectors.email).should("have.value", "");
  cy.get(checkoutPage.selectors.mobile).should("have.value", "");
  cy.get(checkoutPage.selectors.address).should("have.value", "");
});

Then("all checkout form fields should be visible", () => {
  cy.get(checkoutPage.selectors.firstName).should("be.visible");
  cy.get(checkoutPage.selectors.middleName).should("be.visible");
  cy.get(checkoutPage.selectors.lastName).should("be.visible");
  cy.get(checkoutPage.selectors.email).should("be.visible");
  cy.get(checkoutPage.selectors.mobile).should("be.visible");
  cy.get(checkoutPage.selectors.address).should("be.visible");
  cy.get(checkoutPage.selectors.state).should("be.visible");
  cy.get(checkoutPage.selectors.city).should("be.visible");
  cy.get(checkoutPage.selectors.pinCode).should("be.visible");
});

Then("the billing address heading should be visible", () => {
  cy.contains("Billing Address").should("be.visible");
});

Then("the continue button should be visible", () => {
  cy.get(checkoutPage.selectors.continueBtn).should("be.visible");
});
