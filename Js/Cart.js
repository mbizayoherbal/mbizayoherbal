let cart = [];

function addToCart(product){

cart.push(product);

document.getElementById("cart-count").innerHTML = cart.length;

alert(product + " added to cart!");

}