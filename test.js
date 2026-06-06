let a = 0;
let b = 0;
let cart = [];

function add(itemName, price) {
    a++;
    b += price;

    cart.push({ name: itemName, price: price });
    document.getElementById("cart").innerHTML = a;
    document.getElementById("total").innerHTML = b.toFixed(1) + " Cr";
    
    let ul = document.getElementById("item");
    let li = document.createElement("li");
    li.innerHTML = itemName;
    ul.appendChild(li);
}

function clearCart() {
    a = 0;
    b = 0;
    cart = [];

    document.getElementById("cart").innerHTML = "0";
    document.getElementById("total").innerHTML = "0 Cr";
    document.getElementById("item").innerHTML = "";
}
