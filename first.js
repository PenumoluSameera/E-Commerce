document.addEventListener("DOMContentLoaded", () => {
  const wishlistButtons = document.querySelectorAll(".wishlist");
  const cartButtons = document.querySelectorAll(".cart");

  wishlistButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // prevent default link action
      const card = btn.closest(".product-card");
      const product = getProductData(card);

      // Get current wishlist from sessionStorage
      let wishlist = JSON.parse(sessionStorage.getItem("wishlist")) || [];

      // Avoid duplicates
      if (!wishlist.find(p => p.id === product.id)) {
        wishlist.push(product);
        sessionStorage.setItem("wishlist", JSON.stringify(wishlist));
        showPopup(`${product.title} added to Wishlist ❤️`);
      } else {
        alert("Product already in Wishlist!");
      }
    });
  });

  cartButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".product-card");
      const product = getProductData(card);

      let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

      if (!cart.find(p => p.id === product.id)) {
        cart.push(product);
        sessionStorage.setItem("cart", JSON.stringify(cart));
        showPopup(`${product.title} added to Cart 🛒`);
      } else {
        alert("Product already in Cart!");
      }
    });
  });

});

// Extract product info from card
function getProductData(card) {
  return {
    id: card.dataset.id,
    title: card.querySelector("h3").innerText,
    price: card.querySelector(".price").innerText,
    image: card.querySelector("img").src
  };
}


function showPopup(message) {
  const popup = document.getElementById("popup");
  popup.innerText = message;
  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000); // popup disappears after 2 seconds
}

