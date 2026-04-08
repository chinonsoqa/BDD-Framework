Feature: Login Page
  As a user of the QA Automation Labs shop
  I want to be able to log in to my account
  So that I can access the shopping functionality

  Background:
    Given I am on the login page

  Scenario: Validate empty username field
    When I click the login button without entering any credentials
    Then the username error message should be displayed

  Scenario: Validate empty password field
    When I enter the username "demo@demo.com"
    And I click the login button
    Then the password error message should be displayed

  Scenario: Verify invalid username validation
    When I log in with username "testuser" and password "demo"
    Then the username error message should be displayed

  Scenario: Verify invalid password validation
    When I log in with username "demo@demo.com" and password "testpassword"
    Then the login error message should be displayed

  Scenario: Login with valid credentials
    When I log in with valid credentials
    Then I should be redirected to the shop page
    And the about link should be visible
