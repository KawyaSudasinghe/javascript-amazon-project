import{renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
//runs all the code inside the file
//import '../data/cart-oop.js';
//import '../data/cart-class.js'
//import '../data/back-end-practice.js'
loadProducts(()=>{
    renderOrderSummary();
    renderPaymentSummary();
});
