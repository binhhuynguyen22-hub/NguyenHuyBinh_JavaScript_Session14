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

function renderProduct(product) {
  const li = document.createElement("li");
  li.className = "product-item";
  li.innerText = product.name + " - " + product.price + " VND";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerText = "Xóa";

  deleteBtn.addEventListener("click", function () {
    const confirmed = confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (confirmed) {
      li.remove();
    }
  });

  li.appendChild(deleteBtn);
  productList.appendChild(li);
}

products.forEach(renderProduct);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = priceInput.value.trim();

  if (!name || !price) return;

  const newProduct = {
    id: Date.now(),
    name: name,
    price: price
  };

  products.push(newProduct);
  renderProduct(newProduct);

  nameInput.value = "";
  priceInput.value = "";
});