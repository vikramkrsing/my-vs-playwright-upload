import { Expect, type Locator, type Page } from "@playwright/test";
let message2 : string = "Hello";
message2 = "bye";
console.log(message2);

let age2 : number =29;
console.log(age2);
let isActive1 : boolean = false ;

let numbers2 : number[] = [1,2,3]

let data1 : any= "this could be anything";
data1 =42;
function adds(a:number,b:number):number
{
    return a+b;

}
adds(3,4);

let user: {name:string,age:number,location:string}= {name:"vikram",age:29,location:"hyderabd"};
class CartPage
{
    page:Page;
    cartProducts:Locator;
    productsText:Locator;
    cart:Locator;
    orders:Locator;
    checkout:Locator;


constructor(page:any)
{
    this.page = page;
    this.cartProducts = page.locator("div li").first();
    this.productsText = page.locator(".card-body b");
    this.cart =  page.locator("[routerlink*='cart']");
    this.orders = page.locator("button[routerlink*='myorders']");
    this.checkout = page.locator("text=Checkout");

}

}

