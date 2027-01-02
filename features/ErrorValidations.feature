Feature: Ecommerce Validations
@validation
@foo 

Scenario Outline: Placing the order 
Given a login to Ecommerce2 application with "<username>" and "<password>"
Then Verify Error message is displayed  

Examples:

    | username               | password     | 
    | vikramjpiet@gmail.com  | Test@123456  | 
    | hello@123.com           | hello@12    |
