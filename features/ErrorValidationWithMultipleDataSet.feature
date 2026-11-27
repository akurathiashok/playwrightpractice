Feature: Application Error validation
@MultipleDataSetValidation
Scenario Outline: Verify the error message

Given Login to the client portal with "<Username>" and "<Password>"
Then verify the error message displayed

Examples:
    | Username                 | Password | 
    | nstltesting15@gmail.com  | Test@123  |
    | nstltesting14@gmail.com  | Test@123  |
    | nstltesting13@gmail.com  | Test@123  |
    | nstltesting12@gmail.com  | Test@123  |