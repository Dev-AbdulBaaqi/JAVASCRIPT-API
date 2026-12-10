const API_URL = "https://fakestoreapi.com/products";
const productsContainer = document.getElementById("products");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const categoryFilter = document.getElementById("categoryFilter");

let allProducts = [];

async function fetchProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Server said " + response.status);
    }

    const data = await response.json();
    allProducts = data;

    loadingEl.style.display = "none";
    populateCategories(allProducts);
    displayProducts(allProducts);

  } catch (error) {
    loadingEl.style.display = "none";
    errorEl.style.display = "block";
    errorEl.textContent = "Failed to load products. Please check your internet connection and try again.";
    console.error("Fetch error:", error);
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    productsContainer.innerHTML = "<p>No products found in this category.</p>";
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p class="price">$${product.price}</p>
      <span class="category">${product.category}</span>
    `;
    productsContainer.appendChild(card);
  });
}

function populateCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

categoryFilter.addEventListener("change", () => {
  const selected = categoryFilter.value;
  if (selected === "all") {
    displayProducts(allProducts);
  } else {
    const filtered = allProducts.filter(p => p.category === selected);
    displayProducts(filtered);
  }
});

fetchProducts();
