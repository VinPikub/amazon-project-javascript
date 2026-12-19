        import {cart} from "../../data/cartoop.js";
        import { formatCurrency } from "../utils/money.js";

        export function renderPaymentSummary()
        {
            let selectPaymentSummary = document.querySelector('.payment-summary');
            const onlyProductPrice = cart.itemPrice();
            const shippingHandling = cart.itemShipping();
            const totalBeforeTax = cart.itemTotalBeforeTax();
            const estimatedTax = cart.itemTax();
            const total = totalBeforeTax + estimatedTax;
            const items = cart.getCartQuantity();

            let paymentHtml = `<div class="payment-summary-title">
                                    Order Summary
                                </div>

                                <div class="payment-summary-row">
                                    <div>Items (${items}):</div>
                                    <div class="payment-summary-money">$${formatCurrency(onlyProductPrice)}</div>
                                </div>

                                <div class="payment-summary-row">
                                    <div>Shipping &amp; handling:</div>
                                    <div class="payment-summary-money">$${formatCurrency(shippingHandling)}</div>
                                </div>

                                <div class="payment-summary-row subtotal-row">
                                    <div>Total before tax:</div>
                                    <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
                                </div>

                                <div class="payment-summary-row">
                                    <div>Estimated tax (10%):</div>
                                    <div class="payment-summary-money">$${formatCurrency(estimatedTax)}</div>
                                </div>

                                <div class="payment-summary-row total-row">
                                    <div>Order total:</div>
                                    <div class="payment-summary-money">$${formatCurrency(total)}</div>
                                </div>

                                <button class="place-order-button button-primary place-order-js">
                                    Place your order
                                </button>`;
            selectPaymentSummary.innerHTML = paymentHtml;

            let selectplaceOrder = document.querySelector('.place-order-js');

            selectplaceOrder.addEventListener('click', async () => {
                try{
                        let response = await fetch('https://supersimplebackend.dev/orders', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            cart : cart.cartItems.map((cartItem) => {
                                return {    
                                    productId : cartItem.id,
                                    quantity : cartItem.count,
                                    deliveryOptionId : cartItem.deliveryId
                                }
                            })
                        })
                    });
                    addOrder(response);
                    cart.removeCartItem();
                }
                catch(error){
                    console.log('Something wrong happened. Try again!');
                }
                window.location.href = 'orders.html';
            })
        }