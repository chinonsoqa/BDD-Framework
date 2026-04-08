/**
 * Common/shared step definitions used across multiple feature files.
 */
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pageObjects/loginPage";
import ShopPage from "../../pageObjects/shopPage";
import KidsWearPage from "../../pageObjects/kidsWearPage";
import CartPage from "../../pageObjects/cartPage";

const loginPage = new LoginPage();
const shopPage = new ShopPage();
const kidsWearPage = new KidsWearPage();
const cartPage = new CartPage();

// ── Authentication ──────────────────────────────────────────────────────────

Given("I am logged in and on the shop page", () => {
  cy.visit(Cypress.env("baseURL"));
  cy.fixture("testData").then((data) => {
    loginPage.login(data.userName, data.password);
  });
});

// ── Shop Navigation ─────────────────────────────────────────────────────────

Then("the shop page should be displayed", () => {
  cy.url().should("include", "/shop");
});

When("I click the shop navigation icon", () => {
  cy.get("div.nav-item > a.nav-link > i.fa").click();
});

Then("the shop navigation should respond", () => {
  // Navigation icon click does not trigger a redirect; simply verify no error
  cy.url().should("include", "/shop");
});

When("I click the category dropdown", () => {
  cy.get(".dropdown-toggle").click();
});

When("I select {string} from the dropdown", (href) => {
  cy.get(`.dropdown-menu > [href="${href}"]`).click();
});

Then("the category page should be active", () => {
  cy.get(".active").should("exist");
});

Then("the URL should include {string}", (path) => {
  cy.url().should("include", path);
});

Then("all navigation links should be present", () => {
  cy.get(".nav-link").should("have.length.not.lessThan", 1);
});

Then("the shop link should exist", () => {
  cy.get('[href*="shop"]').should("exist");
});

Then("the category dropdown should exist", () => {
  cy.get(".dropdown-toggle").should("exist");
});

Then("the dropdown menu should be visible", () => {
  cy.get(".dropdown-menu").should("be.visible");
});

Then("the mens wear option should have a valid href", () => {
  cy.get('.dropdown-menu > [href="mens-wear.php"]')
    .should("be.visible")
    .and("have.attr", "href");
});

// ── Mens Wear Products ───────────────────────────────────────────────────────

When("I navigate to the mens wear section", () => {
  cy.fixture("testData").then((data) => {
    shopPage.clickMenFashionBtn(data.clickMenFashionBtn);
  });
});

When("I add the green pant to the cart", () => {
  cy.fixture("testData").then((data) => {
    shopPage.clickGreenPant(data.getGreenPant);
  });
});

When("I add the blue sports shoes to the cart", () => {
  cy.fixture("testData").then((data) => {
    shopPage.clickBlueSportsShoes(data.blueSportsShoes);
  });
});

// ── Kids Wear Products ───────────────────────────────────────────────────────

When("I navigate to the kids wear section", () => {
  cy.fixture("testData").then((data) => {
    kidsWearPage.clickKidsWearBtn(data.clickKidsWearBtn);
  });
});

When("I add crocks for kids to the cart", () => {
  cy.fixture("testData").then((data) => {
    kidsWearPage.clickCroksForKids(data.crocksForKids);
  });
});

When("I add skirt and top for kids to the cart", () => {
  cy.fixture("testData").then((data) => {
    kidsWearPage.clickSkirtandTopForKids(data.skirtandTopForKids);
  });
});

// ── Cart Count ───────────────────────────────────────────────────────────────

Then("the cart count should be {string}", (count) => {
  cy.get("#cartCount").should("have.text", count);
});

// ── Cart Management ──────────────────────────────────────────────────────────

When("I open the cart", () => {
  cartPage.openCart();
});

When("I go back to shopping", () => {
  cartPage.backToShopping();
});
