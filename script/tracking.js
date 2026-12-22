import {loadAmazonHeader} from "./AmazonHeader/header.js";
import { getOrder } from "../data/orderCart.js";
import { orderDeliveryDate, getOrderedProduct } from "../data/orderCart.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getProduct, loadProducts } from "../data/products.js";

loadProducts(loadTrackingPage); //using callbacks concept

function loadTrackingPage()
{
    function calculateProgress(ordered, delivered)
    {
        let current = dayjs();

        const total = delivered.diff(ordered);
        const elapsed = current.diff(ordered);

        const progress = Math.min(100, Math.max(0, elapsed/total)*100);
        return progress;
    }

    function addLabel(prepare, ship, delivered)
    {
        if(progress >= 0 && progress <= 49)
            prepare.classList.add('current-status');
        else if(progress >= 50 && progress <= 99)
            shipped.classList.add('current-status');
        else
            delivered.classList.add('current-status');
    }

    loadAmazonHeader();
    let selectMain = document.querySelector('.main');

    const url = new URL(window.location.href);

    const orderId = url.searchParams.get('orderId');
    const order = getOrder(orderId);
    
    const productId = url.searchParams.get('productId');
    const product = getOrderedProduct(order, productId);
    const productBackend = getProduct(productId);

    const arrivingTime = orderDeliveryDate(order.orderTime, product.estimatedDeliveryTime);
    const arrivingDate = arrivingTime.format('dddd, MMMM D');

    const progress = calculateProgress(dayjs(order.orderTime), arrivingTime);

    selectMain.innerHTML =  `
                            <div class="order-tracking">
                                <a class="back-to-orders-link link-primary" href="orders.html">
                                    View all orders
                                </a>

                                <div class="delivery-date">
                                    Arriving on ${arrivingDate}
                                </div>

                                <div class="product-info">
                                    ${productBackend.name}
                                </div>

                                <div class="product-info">
                                    Quantity: ${product.quantity}
                                </div>

                                <img class="product-image" src="${productBackend.image}">

                                <div class="progress-labels-container">
                                    <div class="progress-label preparing-label">
                                        Preparing
                                    </div>
                                    <div class="progress-label shipped-label">
                                        Shipped
                                    </div>
                                    <div class="progress-label delivered-label">
                                        Delivered
                                    </div>
                                </div>

                                <div class="progress-bar-container">
                                    <div class="progress-bar" style="width: ${progress}%"></div>
                                </div>
                            </div>
                        `;
    let selectPreparing = document.querySelector('.preparing-label');
    let selectShipped = document.querySelector('.shipped-label');
    let selectDelivered = document.querySelector('.delivered-label');
    
    addLabel(selectPreparing, selectShipped, selectDelivered);
}