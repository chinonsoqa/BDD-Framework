/**
 * Step definitions for the Cart Page feature.
 */
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pageObjects/loginPage";
import ShopPage from "../../pageObjects/shopPage";
import CartPage from "../../pageObjects/cartPage";

const loginPage = new LoginPage();
const shopPage = new ShopPage();
const cartPage = new CartPage();

Given("I am logged in with items added to the cart", () => {
  cy.visit(Cypress.env("baseURL"));
  cy.fixture("testData").then((data) => {
    loginPage.login(data.userName, data.password);
    shopPage.clickMenFashionBtn(data.clickMenFashionBtn);
    shopPage.clickGreenPant(data.getGreenPant);
    shopPage.clickBlueSportsShoes(data.blueSportsShoes);
  });
});

Given("the cart is open", () => {
  cartPage.openCart();
});

Then("the cart should have {int} item", (count) => {
  cartPage.assertCartItemsCount(count);
});

Then("the cart should have {int} items", (count) => {
  cartPage.assertCartItemsCount(count);
});

Then("{string} quantity in cart should be {string}", (productName, qty) => {
  cartPage.assertQtyByName(productName, qty);
});

When("I remove {string} from the cart", (productName) => {
  cartPage.removeItemByName(productName);
});

When("I update {string} quantity to {string}", (productName, qty) => {
  cartPage.updateQtyByName(productName, qty);
});

When("I click the checkout button", () => {
  cartPage.clickCheckoutBtn();
});

Then("I should be on the checkout page", () => {
  cy.url().should("include", "/checkout.php");
});
