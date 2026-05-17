import{renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts, loadProductsFetch } from '../data/products.js';
import { loadCart } from '../data/cart.js';
//runs all the code inside the file
//import '../data/cart-oop.js';
//import '../data/cart-class.js'
//import '../data/back-end-practice.js'

//async makes a function returns a promise
async function loadPage(){
    try{
        //throw 'erorr1';

        //await lets us write asynchronous code likenormal code
        //await can only use with promises inside an async function
        //can use with promiseALL
        await loadProductsFetch();

        const value = await new Promise((resolve, reject)=>{
            //throw 'erorr2';
            loadCart(()=>{
                //reject('error3');
                resolve('value3');
            });
        });
    }catch(error){
        console.log('Unexpected erorr. Please try again later.');
    }
    
    renderOrderSummary();
    renderPaymentSummary(); 

}
loadPage();

/*
//array of promises
//these promisses runs at the same time
Promise.all([
    loadProductsFetch(),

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
*/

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
