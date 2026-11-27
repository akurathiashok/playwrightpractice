Feature: Ecommerce application validation
@Regression
Scenario: Verify the place order

Given Login to the portal with "nstltesting15@gmail.com" and "Test@123"
When "zara coat 3" is added to the cart
Then "zara coat 3" is successfully added to the cart
When provide valid details "nstltesting15@gmail.com" and place the order
Then verify the order details in the orders page

@ErrorValidation
Scenario: Verify the error message

Given Login to the client portal with "nstltesting15@gmail.com" and "Test@123"
Then verify the error message displayed