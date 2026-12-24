const base= require('@playwright/test');


exports.customtest = base.test.extend(
    {
        testDataForOrder : {
    userName :"vikramjpiet@gmail.com",
    password :"Test@123456",
    productName: "ZARA COAT 3"

}



    }



)