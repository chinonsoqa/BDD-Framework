Feature: Shop Page
  As a logged-in user
  I want to browse and add products from the shop
  So that I can purchase items

  Background:
    Given I am logged in and on the shop page

  Scenario: Verify login redirects to shop page
    Then the shop page should be displayed
    And the about link should be visible

  Scenario: Click shop navigation link
    When I click the shop navigation icon
    Then the shop navigation should respond

  Scenario: Select mens wear from dropdown
    When I click the category dropdown
    And I select "mens-wear.php" from the dropdown
    Then the category page should be active

  Scenario: Add men fashion green pant to the cart
    When I navigate to the mens wear section
    And I add the green pant to the cart
    Then the cart count should be "1"

  Scenario: Add blue sports shoes to the cart
    When I navigate to the mens wear section
    And I add the blue sports shoes to the cart
    Then the cart count should be "1"

  Scenario: Verify menu items are present
    Then all navigation links should be present
    And the shop link should exist
    And the category dropdown should exist

  Scenario: Verify correct redirection on navigation
    Then the URL should include "/shop"
    When I click the category dropdown
    And I select "mens-wear.php" from the dropdown
    Then the URL should include "mens-wear.php"

  Scenario: Verify dropdown functionality
    When I click the category dropdown
    Then the dropdown menu should be visible
    And the mens wear option should have a valid href
    When I select "mens-wear.php" from the dropdown
    Then the category page should be active
