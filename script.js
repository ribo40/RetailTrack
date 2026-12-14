
document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // 1. SHOPPING BASKET
  // =====================================

  let cartCount = 0;

  const cartCountDisplay = document.getElementById("cart-count");
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  // Add products to basket
  addToCartButtons.forEach(button => {

    button.addEventListener("click", function () {

      // Update basket counter
      cartCount++;

      if (cartCountDisplay) {
        cartCountDisplay.textContent = cartCount;
      }

      // Get product details
      const productCard = button.closest(".product-card");

      if (!productCard) return;

      const productName =
        productCard.querySelector("h3").textContent.trim();

      const productPrice = Number(
        productCard.querySelector("h4")
          .textContent.replace(/[^\d.]/g, "")
      );

      // =====================================
      // 2. GOOGLE TAG MANAGER EVENT TRACKING
      // =====================================

      window.dataLayer = window.dataLayer || [];

      // Clear previous ecommerce information
      window.dataLayer.push({
        ecommerce: null
      });

      // Send add_to_cart event
      window.dataLayer.push({
        event: "add_to_cart",

        ecommerce: {
          currency: "GBP",
          value: productPrice,

          items: [
            {
              item_name: productName,
              price: productPrice,
              quantity: 1
            }
          ]
        }
      });

      // Console confirmation
      console.log("Product added:", productName);
      console.log("Basket count:", cartCount);
      console.log("Product price: £", productPrice);
      console.log("GA4 add_to_cart event pushed to dataLayer");

    });

  });


  // =====================================
  // 3. PRODUCT SEARCH
  // =====================================

  const searchInput = document.getElementById("search-input");
  const productCards = document.querySelectorAll(".product-card");

  if (searchInput) {

    searchInput.addEventListener("input", function () {

      const searchTerm = searchInput.value.toLowerCase().trim();

      productCards.forEach(card => {

        const productName = card.querySelector("h3");

        if (productName) {

          const matches = productName.textContent
            .toLowerCase()
            .includes(searchTerm);

          card.style.display = matches ? "" : "none";

        }

      });

    });

  }


  // =====================================
  // 4. INITIALISATION MESSAGE
  // =====================================

  console.log("RetailTrack JavaScript loaded successfully.");

});
