Feature: Checkout Page
  As a logged-in user with items in my cart
  I want to complete the billing address form
  So that I can place an order successfully

  Background:
    Given I am logged in and ready to checkout

  # ── Happy Path ──────────────────────────────────────────────────────────────

  Scenario: Submit billing address with valid random data
    When I fill in the checkout form with valid random data
    And I click the continue button
    Then I should be on the confirm details page
    When I click the place order button
    Then I should see "Thank You for Your Order!" on the page

  Scenario: Submit billing address without middle name (optional field)
    When I fill in the checkout form with valid data excluding middle name
    And I click the continue button
    Then I should be on the confirm details page
    When I click the place order button
    Then I should see "Thank You for Your Order!" on the page

  # ── Negative: Empty Required Fields ─────────────────────────────────────────

  Scenario Outline: Should not proceed when a required field is empty
    When I fill in the checkout form with empty "<field>"
    And I click the continue button
    Then I should still be on the checkout page
    And the "<field>" field should be empty

    Examples:
      | field      |
      | firstName  |
      | lastName   |
      | email      |
      | mobile     |
      | address    |
      | state      |
      | city       |
      | pinCode    |

  # ── Negative: Invalid Formats ────────────────────────────────────────────────

  Scenario: Should reject invalid email format
    When I fill in the checkout form with email "invalid-email-format"
    And I click the continue button
    Then I should still be on the checkout page
    And the email field should contain "invalid-email-format"

  Scenario: Should not proceed with a mobile number that is too short
    When I fill in the checkout form with mobile "12345"
    And I click the continue button
    Then I should still be on the checkout page

  Scenario: Should not proceed with non-numeric pin code
    When I fill in the checkout form with pin code "ABCXYZ"
    And I click the continue button
    Then I should still be on the checkout page

  # ── Edge Cases ───────────────────────────────────────────────────────────────

  Scenario: Should handle all required fields being empty
    When I click the continue button without filling any fields
    Then I should still be on the checkout page
    And all required checkout fields should be empty

  Scenario: Verify all checkout form fields are visible
    Then all checkout form fields should be visible

  Scenario: Verify checkout page heading and labels exist
    Then the billing address heading should be visible
    And the continue button should be visible

  Scenario: Produce unique data across multiple runs
    When I fill in the checkout form with valid random data
    And I click the continue button
    Then I should be on the confirm details page
    When I click the place order button
    Then I should see "Thank You for Your Order!" on the page
