import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export let orders = JSON.parse(localStorage.getItem('orders')) || [];

function saveOrder()
{
    localStorage.setItem('orders', JSON.stringify(orders));
}

export function addOrder(order)
{
    orders.unshift(order);
    saveOrder();
}

export function orderDeliveryDate(orderTime, deliveryTime)
{
    let order = dayjs(orderTime).add(1, 'days');
    let delivery = dayjs(deliveryTime);

    let deliveryDate = dayjs(deliveryTime);

    while(order.isBefore(delivery) || order.isSame(delivery))
    {
        if(order.format('dddd') === 'Saturday' || order.format('dddd') === 'Sunday')
        {
            deliveryDate = deliveryDate.add(1, 'days');
        }       
        order = order.add(1, 'days');
    }
    return deliveryDate;
}

export function getOrder(id)
{
    let obj;
    orders.forEach((order) => {
        if(order.id === id)
            obj = order;
    });
    return obj;
}

export function getOrderedProduct(order, productId)
{
    let obj;
    order.products.forEach((product) => {
        if(product.productId === productId)
            obj = product;
    });
    return obj;
}