import { loadCart } from '../data/cartbackend.js';
import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProductsFetch } from '../data/products.js';


async function loadPage()
{
        await loadProductsFetch();
        await new Promise((resovle) => {
                loadCart(() => {
                        resovle();
                });
        });

        renderOrderSummary();
        renderPaymentSummary();
}

loadPage();