Feature: Kids Wear Page
  As a logged-in user
  I want to browse and add kids wear products to the cart
  So that I can purchase items for children

  Background:
    Given I am logged in and on the shop page

  Scenario: Verify login redirects to shop page
    Then the shop page should be displayed
    And the about link should be visible

  Scenario: Click shop navigation link
    When I click the shop navigation icon
    Then the shop navigation should respond

  Scenario: Select kids wear from dropdown
    When I click the category dropdown
    And I select "kids-wear.php" from the dropdown
    Then the category page should be active

  Scenario: Add crocks for kids to the cart
    When I navigate to the kids wear section
    And I add crocks for kids to the cart
    Then the cart count should be "1"

  Scenario: Add skirt and top for kids to the cart
    When I navigate to the kids wear section
    And I add skirt and top for kids to the cart
    Then the cart count should be "1"
