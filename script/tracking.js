import {loadAmazonHeader} from "./AmazonHeader/header.js";
//{id: 'c12e8155-1f51-482e-95f5-2423c3c3c599', orderTime: '2026-12-20T06:05:47.442Z', totalCostCents: 2305, products: Array(1)}
//{productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d', quantity: 1, estimatedDeliveryTime: '2026-12-27T06:05:47.442Z', variation: null}

function loadTrackingPage()
{
    loadAmazonHeader();
    let selectMain = document.querySelector('.main');

    const url = new URL(window.location.href);
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');

    console.log(orderId, productId);
    selectMain.innerHTML =  `
                                <div class="order-tracking">
                                    <a class="back-to-orders-link link-primary" href="orders.html">
                                        View all orders
                                    </a>

                                    <div class="delivery-date">
                                        Arriving on Monday, June 13
                                    </div>

                                    <div class="product-info">
                                        Black and Gray Athletic Cotton Socks - 6 Pairs
                                    </div>

                                    <div class="product-info">
                                        Quantity: 1
                                    </div>

                                    <img class="product-image" src="images/products/athletic-cotton-socks-6-pairs.jpg">

                                    <div class="progress-labels-container">
                                        <div class="progress-label">
                                            Preparing
                                        </div>
                                        <div class="progress-label current-status">
                                            Shipped
                                        </div>
                                        <div class="progress-label">
                                            Delivered
                                        </div>
                                    </div>

                                    <div class="progress-bar-container">
                                        <div class="progress-bar"></div>
                                    </div>
                                </div>
                            `;
}
loadTrackingPage();