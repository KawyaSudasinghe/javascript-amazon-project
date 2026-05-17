import{renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//runs all the code inside the file
//import '../data/cart-oop.js';
//import '../data/cart-class.js'
//import '../data/back-end-practice.js'

//array of promises
//these promisses runs at the same time
Promise.all([
    new Promise((resolve)=>{
    loadProducts(()=>{
        //resolve made the code to wait untill loadProducts() finishes to run this code
        resolve('value1');
    });
    }),

    new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    })

]).then((values)=>{
    //values will be save in an array
    console.log(values);
    renderOrderSummary();
    renderPaymentSummary();   
});

/*
//promise runs the inner function immediately
//promsises allows JS tto multiple things at the same time
new Promise((resolve)=>{
    loadProducts(()=>{
        //resolve made the code to wait untill loadProducts() finishes to run this code
        resolve('value1');
    });

}).then((value)=>{
    console.log(value);
    return new Promise((resolve)=>{
        loadCart(()=>{
            resolve();
        });
    });

}).then(()=>{
    renderOrderSummary();
    renderPaymentSummary();    
});
*/

/*
loadProducts(()=>{
    loadCart(()=>{
        renderOrderSummary();
        renderPaymentSummary();
    });
});
*/
