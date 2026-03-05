const products = [
{ id:1, name:"Bánh Chưng Tranh Khúc", price:150000, img:"img/banhchung.webp"},
{ id:2, name:"Giò Lụa Ước Lễ", price:180000, img:"img/giolua.jpg"},
{ id:3, name:"Cành Đào Nhật Tân", price:500000, img:"img/canhdao.webp"},
{ id:4, name:"Mứt Tết Thập Cẩm", price:120000, img:"img/muttet.webp"},
{ id:5, name:"Lì Xì May Mắn", price:20000, img:"img/lixi.webp"},
{ id:6, name:"Dưa Hấu Khắc Chữ", price:60000, img:"img/duahau.jpg"}
];

let totalMoney = 0;

const productList = document.getElementById("product-list");
const cartList = document.getElementById("cart-list");
const totalPrice = document.getElementById("total-price");

function formatMoney(money){
return money.toLocaleString("vi-VN") + "đ";
}

function renderProducts(){

products.forEach(function(product){

const div = document.createElement("div");

div.classList.add("product-card");

div.innerHTML = `
<img src="${product.img}">
<h3>${product.name}</h3>
<p class="price">${formatMoney(product.price)}</p>
<button class="btn-add">Thêm vào giỏ</button>
`;

productList.appendChild(div);

const btn = div.querySelector(".btn-add");

btn.addEventListener("click",function(){
addToCart(product);
});

});

}

function addToCart(product){

const emptyMsg = document.querySelector(".empty-msg");

if(emptyMsg){
emptyMsg.remove();
}

const li = document.createElement("li");

li.innerHTML = `
<span>${product.name}</span>
<div>
<span>${formatMoney(product.price)}</span>
<button class="btn-remove">X</button>
</div>
`;

cartList.appendChild(li);

const btnRemove = li.querySelector(".btn-remove");

btnRemove.addEventListener("click",function(){

li.remove();

});

}

renderProducts();