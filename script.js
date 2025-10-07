const API_URL = "https://fakestoreapi.com/products";
let products = [];
let categories = [];

// Fetch products from API
async function fetchProducts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    products = await response.json();
    console.log("Fetched data:", products);

    // Extract unique categories
    categories = [...new Set(products.map((product) => product.category))];

    // Populate category filter
    populateCategoryFilter();

    // Display products
    displayProducts(products);
  } catch (error) {
    console.error("Error fetching data:", error);
    displayError("Failed to load products. Please try again later.");
  }
}

// Populate category dropdown
function populateCategoryFilter() {
  const categoryFilter = document.getElementById("categoryFilter");

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    categoryFilter.appendChild(option);
  });
}

// Display products in the product list
function displayProducts(productsToDisplay) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  if (productsToDisplay.length === 0) {
    container.innerHTML =
      '<div class="error">No products found matching your criteria.</div>';
    return;
  }

  productsToDisplay.forEach((product) => {
    const productElement = document.createElement("div");
    productElement.classList.add("card");

    // Generate star rating HTML
    const fullStars = Math.floor(product.rating.rate); //4.5
    let starsHTML = "";

    for (let i = 0; i < 5; i++) {
      //4<5 true
      if (i < fullStars) {
        // 4<4 true
        starsHTML += "★"; // ****
      } else {
        starsHTML += "☆";
      }
    }

    productElement.innerHTML = `
      <div class="productImage">
        <img src="${product.image}" alt="${product.title}" />
      </div>
      <div class="title">
        <p>${product.title}</p>
      </div>
      <div class="description">
        ${product.description}
      </div>
      <div class="category">${product.category}</div>
      <div class="rating">
        <span>${starsHTML}</span> (${product.rating.count})
      </div>
      <div class="price">${product.price} ETB</div>
      <div class="btn">Add to cart </div>
    `;

    container.appendChild(productElement);
  });
}

// Filter products based on search and category
function filterProducts() {
  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  const selectedCategory = document.getElementById("categoryFilter").value;

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProducts(filteredProducts);
}

// Display error message
function displayError(message) {
  const container = document.getElementById("productList");
  container.innerHTML = `<div class="error">${message}</div>`;
}

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  fetchProducts();

  // Add event listeners for filtering
  document
    .getElementById("searchInput")
    .addEventListener("input", filterProducts);
  document
    .getElementById("categoryFilter")
    .addEventListener("change", filterProducts);
});
