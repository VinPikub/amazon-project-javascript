import { loadCart } from '../data/cartbackend.js';
import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import { loadProductsFetch } from '../data/products.js';


async function loadPage()
{
        try{
                throw 'fuck error';
                await loadProductsFetch();
                await new Promise((resovle) => {
                        loadCart(() => {
                                resovle();
                        });
                });

                renderOrderSummary();
                renderPaymentSummary();
        }
        catch(error){
                console.log(error);
                console.log('error, something gone wrong. Try again!');
        }
}

loadPage();