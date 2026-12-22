        import {cart} from '../data/cartoop.js';
        import {products, loadProducts} from '../data/products.js';
        import { loadAmazonHeader } from './AmazonHeader/header.js';
        
        loadProducts(productGrid);

        function productGrid()
        {
            loadAmazonHeader();
            let str = '';
            let selectgrid = document.querySelector('.products-grid');

            let url = new URL(window.location.href);
            const parameter = url.searchParams.get('search');
            let filteredProducts = products;

            if(parameter)
            {
                filteredProducts = products.filter((product) => {
                    return product.name.includes(parameter);
                });
                if(filteredProducts.length === 0)
                {
                    filteredProducts = products.filter((product) => {
                        return product.keywords.includes(parameter);
                    })
                }
            }

            filteredProducts.forEach((item) => {
                str += `<div class="product-container">
                        <div class="product-image-container">
                            <img class="product-image"
                            src=${item.image}>
                        </div>

                        <div class="product-name limit-text-to-2-lines">
                            ${item.name}
                        </div>

                        <div class="product-rating-container">
                            <img class="product-rating-stars"
                            src="${item.getStarsUrl()}">
                            <div class="product-rating-count link-primary">
                            ${item.rating.count}
                            </div>
                        </div>

                        <div class="product-price">
                            $${item.getPrice()}
                        </div>

                        <div class="product-quantity-container">
                            <select class="select-${item.id}">
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            </select>
                        </div>

                        <div class="product-spacer"></div>
                        ${item.extraInfoHTML()}
                        <div class="added-to-cart added-to-cart-${item.id}">
                            <img src="images/icons/checkmark.png">
                            Added
                        </div>

                        <button class="add-to-cart-button button-primary" data-product-id="${item.id}">
                            Add to Cart
                        </button>
                        </div>`;
            });
            selectgrid.innerHTML = str;
            
            function displayAdded(id)
            {
                let selectAddedToCart = document.querySelector(`.added-to-cart-${id}`);
                selectAddedToCart.classList.add('show-added');
                clearTimeout(selectAddedToCart.timeoutId);

                selectAddedToCart.timeoutId = setTimeout(() => {        //timeoutId attribute of selectAddedToCart object
                    selectAddedToCart.classList.remove('show-added');
                }, 2000);
            }

            let selectaddButt = document.querySelectorAll('.add-to-cart-button');
            selectaddButt.forEach((button) => {
                button.addEventListener('click', () => {
                    let id = button.dataset.productId; //kebab case become camelCase
                    //let {productId} = button.dataset; //using shortcart
                    let fixSelect = document.querySelector(`.select-${id}`);
                    let count = Number(fixSelect.value);

                    cart.addToCart(id, count);
                    displayAdded(id);
                    loadAmazonHeader();
                });
            });
        }