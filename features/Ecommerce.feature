Feature: Ecommerce Validations
@Regression

Scenario: Placing the order 
Given a login to Ecommerce application with "vikramjpiet@gmail.com" and "Test@123456"
When add "ZARA COAT 3" to cart
Then Verify "ZARA COAT 3" is displayed in the cart
When Enter valid details and placed the order 
Then I should have heard "Hello"
Then order is present in the orderHistory page 

@validation

Scenario Outline: Placing the order 
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then Verify Error message is displayed  

Examples:

    | username               | password     | 
    | vikramjpiet@gmail.com  | Test@123456  | 
    | hello@123.com           | hello@12    |
