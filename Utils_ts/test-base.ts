import{test as baseTest} from '@playwright/test'
interface TestDataForOrder {
    userName: string;
    password: string;
    productName: string;
}

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
        testDataForOrder : {
    userName :"vikramjpiet@gmail.com",
    password :"Test@123456",
    productName: "ZARA COAT 3"

}



    }



)