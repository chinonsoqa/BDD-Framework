class ShopPage {
  clickMenFashionBtn(selector) {
    cy.get(selector).click();
  }

  clickGreenPant(selector) {
    cy.wait(2000);
    cy.get(selector).first().click();
  }

  clickBlueSportsShoes(selector) {
    cy.wait(2000);
    cy.get(selector).first().click();
  }
}

export default ShopPage;
