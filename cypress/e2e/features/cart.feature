Feature: Cart Page
  As a logged-in user with items in my cart
  I want to manage my cart items
  So that I can review, update, remove items and proceed to checkout

  Background:
    Given I am logged in with items added to the cart
    And the cart is open

  Scenario: Display cart items with correct quantities
    Then the cart should have 2 items
    And "Green Pant" quantity in cart should be "1"
    And "Blue Sport Shoes" quantity in cart should be "1"

  Scenario: Remove an item from the cart
    When I remove "Green Pant" from the cart
    Then the cart should have 1 item
    And "Blue Sport Shoes" quantity in cart should be "1"

  Scenario: Update item quantities after removing an item and adding kids items
    When I remove "Green Pant" from the cart
    Then the cart should have 1 item
    When I go back to shopping
    And I navigate to the kids wear section
    And I add crocks for kids to the cart
    And I add skirt and top for kids to the cart
    And I open the cart
    And I update "Blue Sport Shoes" quantity to "1"
    And I update "Crocks" quantity to "2"
    And I update "Skirt & Top" quantity to "1"
    Then the cart should have 3 items
    And "Blue Sport Shoes" quantity in cart should be "1"
    And "Crocks" quantity in cart should be "2"
    And "Skirt & Top" quantity in cart should be "1"

  Scenario: Proceed to checkout from cart
    When I click the checkout button
    Then I should be on the checkout page
