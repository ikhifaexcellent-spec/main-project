// Select menu toggle button and navigation
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

// Toggle show/hide menu on click
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});







// === SIGN-UP SUCCESS MESSAGE ===
const signUpForm = document.querySelector("#signUpForm");
if (signUpForm) {
  signUpForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevents actual form submission
    alert("Sign-in successful");
    signUpForm.reset(); // Optional - clears form
  });
}

// === LOGIN SUCCESS MESSAGE ===
const loginForm = document.querySelector("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Login successful");
    loginForm.reset();
  });
}

// === ADD TO CART MESSAGE ===
// const addToCartButtons = document.querySelectorAll(".add-cart");
// addToCartButtons.forEach((button) => {
//   button.addEventListener("click", () => {
//     alert("Successfully added to cart 🛒");
//   });
// });




// === ADD TO CART COUNTER ===
let cartCount = 0;
const cartCountElement = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-cart");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartCount++;
    cartCountElement.textContent = cartCount; // Update number
    alert("Successfully added to cart 🛒");
  });
});
