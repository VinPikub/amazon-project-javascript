import {orders, orderDeliveryDate} from "../data/orderCart.js";
import { getProduct, loadProducts } from "../data/products.js";
import {loadAmazonHeader} from "./AmazonHeader/header.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { formatCurrency } from "./utils/money.js";
import { cart } from "../data/cartoop.js";

loadProducts(loadOrderPage); //passing a function or callback

function loadOrderPage()
{
    loadAmazonHeader();
    //{id: 'c12e8155-1f51-482e-95f5-2423c3c3c599', orderTime: '2026-12-20T06:05:47.442Z', totalCostCents: 2305, products: Array(1)}
    //{productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d', quantity: 1, estimatedDeliveryTime: '2026-12-27T06:05:47.442Z', variation: null}

    let selectOrderGrid = document.querySelector('.orders-grid');
    let ordersStr = '';

    orders.forEach((order) => {
        const orderPlaced = formatDate(order.orderTime);
        const total = formatCurrency(order.totalCostCents);
        ordersStr += `
                        <div class="order-container">
                            <div class="order-header">
                                <div class="order-header-left-section">
                                    <div class="order-date">
                                        <div class="order-header-label">Order Placed:</div>
                                        <div>${orderPlaced}</div>
                                    </div>
                                    <div class="order-total">
                                        <div class="order-header-label">Total:</div>
                                        <div>$${total}</div>
                                    </div>
                                </div>

                                <div class="order-header-right-section">
                                    <div class="order-header-label">Order ID:</div>
                                    <div>${order.id}</div>
                                </div>
                            </div>
                            <div class="order-details-grid">
                                ${orderProductsDetails(order)}
                            </div>
                        </div>   
                        `;
    })
    selectOrderGrid.innerHTML = ordersStr;

    function orderProductsDetails(order)
    {
        let orderProductsStr = '';
        order.products.forEach((product) => {
                const arrivingDate = orderDeliveryDate(order.orderTime, product.estimatedDeliveryTime);
                const productObject = getProduct(product.productId);
                orderProductsStr += `
                                    <div class="product-image-container">
                                        <img src="${productObject.image}">
                                    </div>
                                    <div class="product-details">
                                        <div class="product-name">
                                            ${productObject.name}
                                        </div>
                                        <div class="product-delivery-date">
                                            Arriving on: ${arrivingDate}
                                        </div>
                                        <div class="product-quantity">
                                            Quantity: ${product.quantity}
                                        </div>
                                        <button class="buy-again-button button-primary" data-product-id= "${product.productId}">
                                            <img class="buy-again-icon" src="images/icons/buy-again.png">
                                            <span class="buy-again-message">Buy it again</span>
                                        </button>
                                    </div>

                                    <div class="product-actions">
                                        <a href="tracking.html?orderId=${order.id}&porductId=${product.productId}">
                                            <button class="track-package-button button-secondary">
                                                Track package
                                            </button>
                                        </a>
                                    </div>
                                    `;
        });
        return orderProductsStr;
    }

    let selectBuyAgain = document.querySelectorAll('.buy-again-button');
    selectBuyAgain.forEach((buy) => {
        buy.addEventListener('click', () => {
            const id = buy.dataset.productId;
            let timeId = localStorage.getItem('timeId') || undefined;
            if(timeId)
                clearTimeout(timeId);

            timeId = setTimeout(() => {
                buy.classList.remove('show-buy-added');
                loadOrderPage();
            }, 2000);

            buy.classList.add('show-buy-added');
            showBuyAdded();
            cart.addToCart(id, 1); 
            loadAmazonHeader();
            localStorage.setItem('timeId', timeId);
        });
    });

    function showBuyAdded()
    {
            let selectShowBuyAdded = document.querySelector('.show-buy-added');
            selectShowBuyAdded.innerHTML =  `
                                                <div>&check; Added</div>
                                            `;
    }

    function formatDate(orderTime)
    {
        let date = dayjs(orderTime);
        return date.format('MMMM D');
    }
}