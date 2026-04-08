class KidsWearPage {
  clickKidsWearBtn(selector) {
    cy.get(selector).click();
  }

  clickCroksForKids(selector) {
    cy.wait(2000);
    cy.get(selector).first().click();
  }

  clickSkirtandTopForKids(selector) {
    cy.wait(2000);
    cy.get(selector).first().click();
  }
}

export default KidsWearPage;
