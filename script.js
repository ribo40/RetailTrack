document.addEventListener("DOMContentLoaded", function () {

  // Shopping basket counter
  let cartCount = 0;

  const cartCountDisplay = document.getElementById("cart-count");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  // Add products to basket
  addToCartButtons.forEach(button => {
    button.addEventListener("click", function () {

      cartCount++;

      if (cartCountDisplay) {
        cartCountDisplay.textContent = cartCount;
      }

      console.log("Product added! Basket:", cartCount);

    });
  });

  // Product search
  const searchInput = document.getElementById("search-input");
  const productCards = document.querySelectorAll(".product-card");

  if (searchInput) {
    searchInput.addEventListener("input", function () {

      const searchTerm = searchInput.value.toLowerCase();

      productCards.forEach(card => {

        const productName = card.querySelector("h3");

        if (productName) {
          card.style.display =
            productName.textContent.toLowerCase().includes(searchTerm)
              ? ""
              : "none";
        }

      });

    });
  }

});
