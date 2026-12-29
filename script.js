const prices = {
    "Head Phone": 1000,
    "Mobile Phone": 10000,
    "Skin Products": 4000,
    "Leather Bag": 3000
};

let cart = [];

function addToCart(productName) {
    if (!Object.hasOwn(prices, productName)) return;
    cart.push({ name: productName, price: prices[productName] });
    updateCartUI();
}

function removeItem(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    updateCartUI();
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function updateCartUI() {
    const countEl = document.getElementById("cart-count");
    const listEl = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("subtotal");
    const gstEl = document.getElementById("gst");
    const totalEl = document.getElementById("grand-total");

    if (!listEl) return;

    listEl.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price;

        const li = document.createElement("li");
        li.className = "cart-item";

        const label = document.createElement("span");
        label.textContent = `${item.name} - ₹${item.price}`;

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => removeItem(index));

        li.appendChild(label);
        li.appendChild(removeBtn);
        listEl.appendChild(li);
    });

    const gst = subtotal * 0.18;
    const grandTotal = subtotal + gst;

    if (countEl) countEl.textContent = cart.length;
    if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
    if (gstEl) gstEl.textContent = gst.toFixed(2);
    if (totalEl) totalEl.textContent = grandTotal.toFixed(2);
}