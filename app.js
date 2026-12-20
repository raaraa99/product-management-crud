const $ = (id) => document.getElementById(id);

const productForm = $("productForm");
const table = $("productTableBody");
const badge = $("productCountBadge");
const productName = $("productName");
const productPrice = $("productPrice");
const productStock = $("productStock");
const productCategory = $("productCategory");
const editingId = $("editingProductId");
const formTitle = $("formTitle");
const submitBtn = $("submitBtn");
const clearBtn = $("clearBtn");

let products = [
  { name: "Ergonomic Trackball Mouse", price: 38.75, stock: 16, category: "Electronics" },
  { name: "Compact Wireless Keypad", price: 64.0, stock: 11, category: "Electronics" },
  { name: "Linen Overshirt", price: 42.5, stock: 24, category: "Clothing" },
  { name: "Windbreaker Jacket", price: 67.9, stock: 9, category: "Clothing" },
  { name: "Magnetic Cable Organizer", price: 14.25, stock: 37, category: "Accessories" },
  { name: "Slim Cardholder", price: 23.4, stock: 22, category: "Accessories" },
  { name: "Fitness Band Pro", price: 94.5, stock: 13, category: "Electronics" },
  { name: "Heavyweight Hoodie", price: 58.0, stock: 19, category: "Clothing" },
  { name: "Pour-Over Coffee Kettle", price: 49.8, stock: 15, category: "Home" },
  { name: "Rolltop Commuter Bag", price: 73.25, stock: 8, category: "Accessories" },
  { name: "LED Monitor Light Bar", price: 55.6, stock: 17, category: "Home" },
  { name: "Ceramic Aroma Diffuser", price: 31.45, stock: 21, category: "Home" },
];

const getInitials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .map((w) => w[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Display Products
const displayProducts = () => {
  if (!table) return;

  if (products.length === 0) {
    table.innerHTML = `
      <tr>
        <td colspan="6" class="empty">
          No products yet. Add one to get started.
        </td>
      </tr>
    `;
  } else {
    table.innerHTML = products
      .map((product, index) => {
        const initials = getInitials(product.name);
        return `
          <tr>
            <td class="text-center fw-medium">${index + 1}</td>
            <td>
              <div class="d-flex align-items-center gap-2">
                <span class="avatar-badge">${initials}</span>
                <span class="fw-medium text-dark">${product.name}</span>
              </div>
            </td>
            <td class="text-center">$${Number(product.price).toFixed(2)}</td>
            <td class="text-center">${product.stock}</td>
            <td class="text-center">${product.category}</td>
            <td class="text-center text-nowrap">
              <div class="row-actions">
                <button type="button" class="btn btn-edit-action" onclick="editProduct(${index})">Edit</button>
                <button type="button" class="btn btn-delete-action" onclick="deleteProduct(${index})">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  if (badge) {
    badge.textContent = `${products.length} ${products.length === 1 ? "product" : "products"}`;
  }
};

// Add and Update Product
const saveProduct = () => {
  const name = productName.value.trim();
  const price = productPrice.value;
  const stock = productStock.value;
  const category = productCategory.value;

  if (!name || price === "" || stock === "" || !category) {
    alert("Please fill all fields!");
    return;
  }
  if (Number(price) < 0) {
    alert("Price must be 0 or greater!");
    return;
  }
  if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
    alert("Stock must be a whole number 0 or greater!");
    return;
  }

  const product = {
    name,
    price: Number(price),
    stock: Number(stock),
    category,
  };

  if (editingId.value === "") {
    products.push(product);
    alert("Product added successfully!");
  } else {
    products[Number(editingId.value)] = product;
    alert("Product updated successfully!");
  }

  clearForm();
  displayProducts();
};

// Edit Product
const editProduct = (index) => {
  const product = products[index];
  if (!product) return;

  productName.value = product.name;
  productPrice.value = product.price;
  productStock.value = product.stock;
  productCategory.value = product.category;
  editingId.value = index;

  if (formTitle) formTitle.innerText = `Edit Product #${index + 1}`;
  if (submitBtn) submitBtn.innerText = "Update Product";
};

// Delete Product
const deleteProduct = (index) => {
  if (!confirm("Are you sure you want to delete?")) return;

  products.splice(index, 1);
  alert("Product deleted successfully!");
  displayProducts();
  clearForm();
};

// Clear Form
const clearForm = () => {
  if (productForm) productForm.reset();
  if (editingId) editingId.value = "";
  if (formTitle) formTitle.innerText = "Product Details";
  if (submitBtn) submitBtn.innerText = "Add Product";
};

// Events
if (productForm) {
  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveProduct();
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", clearForm);
}

// Initial Display
displayProducts();