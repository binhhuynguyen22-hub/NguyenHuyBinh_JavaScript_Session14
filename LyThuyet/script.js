// dom

// Element

// atr

// text

console.log({document});
// Element :  Các thẻ

// Cách truy xuất
// cách lấy các thẻ trong js
let itemElement = document.getElementById("item_01");

console.log(itemElement);

let List = document.getElementById("list");

console.log(List);
let listItemElement = document.getElementsByClassName("item");

console.log(listItemElement);

console.log(listItemElement.length);


console.log(Array.from(listItemElement));

Array.from(listItemElement).forEach((element) =>{
    console.log(element.innerText);
    
});

let listDivElement = document.getElementsByTagName("div");

console.log(listDivElement[8]);

// console.log(listDivElement[8].childNodes);

let firstElement = document.querySelector("#item_01");

console.log(firstElement);



listElement = document.getElementById("list");

console.log(listElement.innerText);

console.log(listElement.innerHTML);

console.log(listElement.textContent);


