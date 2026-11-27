Feature: Application Error validation
@ErrorValidation
Scenario: Verify the error message

Given Login to the client portal with "nstltesting15@gmail.com" and "Test@123"
Then verify the error message displayed