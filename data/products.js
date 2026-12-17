import { formatCurrency } from "../script/utils/money.js";

class Product
{
  id;
  image;
  name;
  rating;
  priceCents;
  keywords;

  constructor(productDetails)
  {
    this.id = productDetails.id;
    this.image = productDetails.image;
    this.name = productDetails.name;
    this.rating = productDetails.rating;
    this.priceCents = productDetails.priceCents;
    this.keywords = productDetails.keywords;
  }
  
  getStarsUrl()
  {
    return `images/ratings/rating-${(this.rating.stars * 10 )}.png`;
  }

  getPrice()
  {
    return formatCurrency(this.priceCents);
  }

  extraInfoHTML()
  {
    return '';
  }
}
class Clothing extends Product{
  sizeChartLink;

  constructor(productDetails)
  {
    super(productDetails);
    this.sizeChartLink = productDetails.sizeChartLink;
  }

  extraInfoHTML()
  {
    return `
    <a href="${this.sizeChartLink}" target="_blank">
      Size chart
    </a>`;
  }
}
class Appliance extends Product{
  instructionsLink;
  warrantyLink;

  constructor(productDetails)
  {
    super(productDetails);
    this.instructionsLink = productDetails.instructionsLink;
    this.warrantyLink = productDetails.warrantyLink;
  }

  extraInfoHTML()
  {
    return `
            <a href=${this.instructionsLink} type="_blank">Instructions\n
            <a href=${this.warrantyLink} type="_blank">Warranty`;
  }
}

export let products = [];

export function loadProductsFetch()
{
  const promise = fetch("https://supersimplebackendfuck.dev/products").then((response) => {
    return response.json();
  }).then((productData) => { //we get productData because javascript automatically passes its resolve value to the next then
    products = productData.map((productDetails) => {
      if(productDetails.type === 'clothing')
        return new Clothing(productDetails);
      
      if(productDetails.type === 'appliance')
        return new Appliance(productDetails);   
      
      return new Product(productDetails);
    });
  }).catch(() => {
    console.log('Something is wrong, Try again!');
  });
  return promise;
}

export function loadProducts(fun)
{
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    products = JSON.parse(xhr.response).map((productDetails) => {
      if(productDetails.type === 'clothing')
        return new Clothing(productDetails);
      
      if(productDetails.type === 'appliance')
        return new Appliance(productDetails);   
      
      return new Product(productDetails);
    });
    //calling callback function after products is loaded
    fun();;
  });
  
  xhr.addEventListener('error', () => {
    console.log('error, something is wrong!');
  });

  xhr.open('GET', 'https://supersimplebackend.dev/products');
  xhr.send();
}

export function getProduct(id)
{
  let obj;
  products.forEach((product) => {
    if(id === product.id)
      obj = product;
  });
  return obj;
}