const API = "https://fakestoreapi.com/products";

let allProducts = [];
let cartCount = 0;

// FETCH PRODUCTS
async function fetchProducts() {
  try {
    document.getElementById("products").innerHTML = "<h3>Loading...</h3>";

    const response = await fetch(API);
    const data = await response.json();

    allProducts = data;

    renderProducts(data);
    loadCategories(data);

  } catch (error) {
    document.getElementById("products").innerHTML =
      "<h3 class='text-danger'>Failed to load products</h3>";
  }
}

fetchProducts();

// RENDER PRODUCTS
function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="col-lg-3 col-md-4 col-sm-6 mb-4">
        <div class="card h-100 p-2">
          <img src="${product.image}" height="200" style="object-fit:contain">

          <div class="card-body">
            <h6>${product.title.slice(0, 40)}...</h6>
            <p><b>$${product.price}</b></p>

            <button class="btn btn-primary btn-sm" onclick="addToCart()">Add to Cart</button>
            <button class="btn btn-info btn-sm" onclick='showDetails(${JSON.stringify(product)})'>View</button>
          </div>
        </div>
      </div>
    `;
  });
}

// LOAD CATEGORIES
function loadCategories(products) {
  const categories = [...new Set(products.map(p => p.category))];
  const dropdown = document.getElementById("category");

  categories.forEach(cat => {
    dropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

// 🔥 COMBINED FILTER FUNCTION
function applyFilters() {
  let filtered = [...allProducts];

  // SEARCH

    const searchValue = document.getElementById("search").value.toLowerCase();
    if (searchValue) {
     filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchValue)
  );
}

  // CATEGORY
  const categoryValue = document.getElementById("category").value;
  if (categoryValue !== "all") {
    filtered = filtered.filter(p => p.category === categoryValue);
  }

  // SORT
  const sortValue = document.getElementById("sort").value;
  if (sortValue === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

// CONNECT EVENTS
document.getElementById("search").addEventListener("input", applyFilters);
document.getElementById("category").addEventListener("change", applyFilters);
document.getElementById("sort").addEventListener("change", applyFilters);

// CLEAR FILTERS
function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("category").value = "all";
  document.getElementById("sort").value = "";
  renderProducts(allProducts);
}

// CART
function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
}

// PRODUCT DETAILS
function showDetails(product) {
  const details = document.getElementById("details");

  details.innerHTML = `
    <div class="card p-3">
      <h4>${product.title}</h4>
      <img src="${product.image}" height="200" style="object-fit:contain;">
      <p class="mt-2">${product.description}</p>
      <p><b>Price:</b> $${product.price}</p>
      <p><b>Rating:</b> ${product.rating.rate}</p>
    </div>
  `;
}