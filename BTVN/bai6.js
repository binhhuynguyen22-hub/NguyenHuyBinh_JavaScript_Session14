const products = [
  { id: 1, name: "Bánh chưng", price: 150000 },
  { id: 2, name: "Giò lụa", price: 180000 },
  { id: 3, name: "Cành đào", price: 500000 },
  { id: 4, name: "Mứt tết", price: 120000 },
  { id: 5, name: "Bao lì xì", price: 25000 },
  { id: 6, name: "Dưa hấu Tết", price: 80000 }
];

const productList = document.getElementById("product-list");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const form = document.getElementById("product-form");
const sortAsc = document.getElementById("sort-asc");
const sortDesc = document.getElementById("sort-desc");

function formatPrice(price) {
  return Number(price).toLocaleString("vi-VN") + " VND";
}

function renderProduct(product) {
  const li = document.createElement("li");
  li.className = "product-item";

  const span = document.createElement("span");
  span.innerText = product.name + " - " + formatPrice(product.price);

  const editBtn = document.createElement("button");
  editBtn.className = "edit-price-btn";
  editBtn.innerText = "Sửa giá";

  editBtn.addEventListener("click", function () {
    const newPrice = prompt("Nhập giá mới (VND):");
    if (newPrice === null || newPrice.trim() === "") return;
    product.price = Number(newPrice);
    span.innerText = product.name + " - " + formatPrice(product.price);
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerText = "Xóa";

  deleteBtn.addEventListener("click", function () {
    const confirmed = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (confirmed) {
      products.splice(products.indexOf(product), 1);
      li.remove();
    }
  });

  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  productList.appendChild(li);
}

function renderAll() {
  productList.innerHTML = "";
  products.forEach(renderProduct);
}

renderAll();

sortAsc.addEventListener("click", function () {
  products.sort(function (a, b) { return a.price - b.price; });
  renderAll();
});

sortDesc.addEventListener("click", function () {
  products.sort(function (a, b) { return b.price - a.price; });
  renderAll();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (!name || !price) return;

  const newProduct = {
    id: Date.now(),
    name: name,
    price: Number(price)
  };

  products.push(newProduct);
  renderAll();

  nameInput.value = "";
  priceInput.value = "";
});