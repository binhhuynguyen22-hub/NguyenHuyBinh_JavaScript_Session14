const products = [
  { id: 1, name: "Bánh chưng", price: 150000 },
  { id: 2, name: "Giò lụa", price: 180000 },
  { id: 3, name: "Cành đào", price: 500000 },
  { id: 4, name: "Mứt tết", price: 120000 },
  { id: 5, name: "Bao lì xì", price: 25000 },
  { id: 6, name: "Dưa hấu Tết", price: 80000 }
];

const productList = document.getElementById("product-list");

products.forEach((product) => {

  const div = document.createElement("div");
  div.className = "product";

  div.innerText = product.name + " - " + product.price + " VND";

  const li = document.createElement("li");

  li.appendChild(div);

  productList.appendChild(li);

});