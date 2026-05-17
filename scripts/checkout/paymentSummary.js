import { cart } from "../../data/cart.js";
import { getProduct, products } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import {formatCurrency} from '../utils/money.js'
import { addOrder } from "../../data/orders.js";

export function renderPaymentSummary(){
    let producPriceCents = 0;
    let shippingcostCents = 0;
    cart.forEach((cartItem)=>{
        const product = getProduct(cartItem.productId);
        producPriceCents += product.priceCents * cartItem.quantity;
        const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
        shippingcostCents += deliveryOption.priceCents;
    });
    
    const totalBeforetax = producPriceCents + shippingcostCents;
    const taxcents = totalBeforetax*0.1;
    const totalcents = totalBeforetax + taxcents;

    const paymentSummaryHTML = 
        `
            <div class="payment-summary-title">
                Order Summary
            </div>

            <div class="payment-summary-row">
                <div>Items (3):</div>
                <div class="payment-summary-money">$${formatCurrency(producPriceCents)}</div>
            </div>

            <div class="payment-summary-row">
                <div>Shipping &amp; handling:</div>
                <div class="payment-summary-money">$${formatCurrency(shippingcostCents)}</div>
            </div>

            <div class="payment-summary-row subtotal-row">
                <div>Total before tax:</div>
                <div class="payment-summary-money">$${formatCurrency(totalBeforetax)}</div>
            </div>

            <div class="payment-summary-row">
                <div>Estimated tax (10%):</div>
                <div class="payment-summary-money">$${formatCurrency(taxcents)}</div>
            </div>

            <div class="payment-summary-row total-row">
                <div>Order total:</div>
                <div class="payment-summary-money">$${formatCurrency(totalcents)}</div>
            </div>

            <button class="place-order-button button-primary js-place-order">
                Place your order
            </button>
    `;

    document.querySelector('.js-payment-summary')
        .innerHTML = paymentSummaryHTML;

    document.querySelector('.js-place-order').addEventListener("click", async ()=>{
        try{
            const response = await fetch('https://supersimplebackend.dev/orders', {
            method: 'POST', 
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                cart: cart
            })
            });

            const order = await response.json();
            addOrder(order);

        }catch(erorr){
            console.log('Unexpected erorr. Try again later');
        }

        window.location.href = 'orders.html';
        
    });
}
