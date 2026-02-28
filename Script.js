
let totalPrice = 0;
let totalItems = 0;


let fruits = [

{name:"Apple",price:50},
{name:"Banana",price:20},
{name:"Orange",price:40},
{name:"Mango",price:60},
{name:"Pineapple",price:80},
{name:"Watermelon",price:30}

];


let dryfruits = [

{name:"Almonds",price:100},
{name:"Cashew",price:120},
{name:"Dates",price:90},
{name:"Pistachio",price:150},
{name:"Walnuts",price:130},
{name:"Raisins",price:70}

];



function updateCart(){

document.getElementById("count").innerHTML = totalItems;

document.getElementById("total").innerHTML = totalPrice;

}



function addItem(price){

totalItems = totalItems + 1;

totalPrice = totalPrice + price;

updateCart();

}



function showFruits(){

let fruitDiv = document.getElementById("fruits");

for(let i=0;i<fruits.length;i++){

let card = document.createElement("div");

card.className="card";

let name = document.createElement("h3");

name.innerHTML = fruits[i].name;

let price = document.createElement("p");

price.innerHTML = "Price ₹"+fruits[i].price;

let btn = document.createElement("button");

btn.innerHTML="Add To Cart";

btn.onclick=function(){

addItem(fruits[i].price);

};


card.appendChild(name);

card.appendChild(price);

card.appendChild(btn);

fruitDiv.appendChild(card);

}

}



function showDryFruits(){

let dryDiv = document.getElementById("dryfruits");

for(let i=0;i<dryfruits.length;i++){

let card = document.createElement("div");

card.className="card";

let name = document.createElement("h3");

name.innerHTML = dryfruits[i].name;

let price = document.createElement("p");

price.innerHTML = "Price ₹"+dryfruits[i].price;

let btn = document.createElement("button");

btn.innerHTML="Add To Cart";

btn.onclick=function(){

addItem(dryfruits[i].price);

};


card.appendChild(name);

card.appendChild(price);

card.appendChild(btn);

dryDiv.appendChild(card);

}

}




function welcomeMessage(){

console.log("Welcome to Fruits Store");

}

function checkCart(){

if(totalItems==0){

console.log("Cart Empty");

}
else{

console.log("Items in Cart");

}

}



function resetCart(){

totalItems=0;

totalPrice=0;

updateCart();

}



function calculateDiscount(){

let discount=0;

if(totalPrice>500){

discount=50;

}

return discount;

}



function finalAmount(){

let discount=calculateDiscount();

let final=totalPrice-discount;

return final;

}



showFruits();

showDryFruits();

welcomeMessage();

checkCart();