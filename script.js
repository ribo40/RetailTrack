
// Shopping basket counter
let cartCount = 0;

// Select HTML elements
const cartCountDisplay = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

// Add products to the basket
addToCartButtons.forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    cartCountDisplay.textContent = cartCount;
  });
});

// Product search functionality
const searchInput = document.getElementById("search-input");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();

  productCards.forEach(card => {
    const productName = card.querySelector("h3")
      .textContent.toLowerCase();

    card.style.display = productName.includes(searchTerm)
      ? ""
      : "none";
  });
});
