let product = document.getElementById("product");

let qty = document.getElementById("qty");
let btn = document.getElementById("btn");
let result = document.getElementById("result");
let products = {
    apple: 250,
    banana: 260,
    mango: 220,
    watermelon: 290,
    melon: 280,
    apricot: 270
};

btn.addEventListener("click", function () {
    if (
    product.value === "" ||
    
    qty.value === ""

){
    result.innerHTML = `
        <h2 style="color:red;">⚠️ Please fill all fields!</h2>
    `;
    return;
}
     let productName = product.value.toLowerCase();
    let price = products[productName];
    if (!price) {
    result.innerHTML = "❌ Product not available";
    return;
}



   


    
    console.log("Order =", qty.value);

    let order = {
    product: product.value,
    price,
    qty: qty.value
};

    console.log(order);
    let total = price * Number(qty.value);
    result.innerHTML += `
    <div class="order-card">
        <h2>🛒 Order Summary</h2>
        <p>Product: ${order.product}</p>
        <p>Price: ${order.price}</p>
<p>Total: ${total}</p>
        <p>Quantity: ${order.qty}</\p>
        
        <button class="delete-btn">Delete</button>
    </div>
    `;

    // attach delete handlers
    let buttons = document.querySelectorAll(".delete-btn");
    buttons.forEach(function(button){
        button.onclick = function(){
            button.parentElement.remove();
        };
    });

});
