document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Rolls Royce", price: 200000 },
    { id: 2, name: "BMW M4", price: 150000 },
    { id: 3, name: "Mercedes", price: 170000 },
    { id: 4, name: "Tesla", price: 10000 },
  ];

  const cart = [];

  const productsList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyMassege = document.getElementById("empty-cart");
  const cartTotalMsg = document.getElementById("cart-total");
  const totalPriceMsg = document.getElementById("total-price");
  const checkoutBtn = document.getElementById("checkout-btn");

  //Render Products
  products.forEach((product) => {
    let productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `<span>${product.name} - $${product.price}</span> <button data-id=${product.id}>Add to Cart</button>`;

    productsList.appendChild(productDiv);
  });

  //Add to cart
  productsList.addEventListener("click", (e) => {
    if (e.target.tagName == "BUTTON") {
      let productId = parseInt(e.target.getAttribute("data-id"));
      let product = products.find((p) => p.id === productId);
      console.log(product);
      cart.push(product);
      renderCart(product);
    }
  });



  //Render Cart
  function renderCart(product) {
    cartItems.innerText = ` `;
    if (cart.length > 0) {
      emptyMassege.classList.add = "hidden";
      cartTotalMsg.classList.remove("hidden");

      let cartDiv = document.createElement("div");
      cartDiv.classList.add("product");
      cartDiv.innerHTML = `<span>${product.name} - $${product.price}`;

      cartItems.appendChild(cartDiv);

      totalPriceMsg.textContent = `${calTotalPrice()}`;
    } else {
      emptyMassege.classList.remove = "hidden";
      cartTotalMsg.classList.add("hidden");
      totalPriceMsg.innerText =    `$00.0`

      return;
    }
  }

  // Calculate Total Cart items price
  function calTotalPrice() {
    let totalPrice = 0;
    cart.forEach((product) => {
      totalPrice += product.price;
    });
    return totalPrice;
  }


  //Ceckout
  checkoutBtn.addEventListener("click", () => {
    cart.length = 0;
    alert("Checkout Successfully!")
    renderCart()
});




});
