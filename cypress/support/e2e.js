import "./commands";
import "allure-cypress/commands";

Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("Script error")) {
    return false;
  }
  if (err.message.includes("owlCarousel is not a function")) {
    return false;
  }
  return true;
});
