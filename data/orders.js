let orders = JSON.parse(localStorage.getItem('orders')) || [];

function saveOrder()
{
    localStorage.setItem('orders', JSON.stringify(orders));
}

export function addOrder(response)
{
    orders.unshift(response.json());
    saveOrder();
}