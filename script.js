// =====================
// PRODUCTS
// =====================
let products = [
    { name: "Handmade Bag", price: 500, image: "images/bag1.jpg" },
    { name: "Fruit Bag", price: 450, image: "images/bag2.jpg" },
    { name: "Decor Item", price: 80, image: "images/decor-item1.jpg" },
    { name: "Necklace", price: 50, image: "images/necklace1.jpg" }
];

// =====================
// CART (shared between pages)
// =====================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =====================
// INIT
// =====================
window.addEventListener("load", () => {

    loadTheme();

    renderProducts();   // فقط اگر صفحه products باشد
    renderCart();       // فقط اگر cart page باشد
    updateCartCount();  // همه صفحات
});

// =====================
// SHOW PRODUCTS (only on products page)
// =====================
function renderProducts() {
    let container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = "";

    products.forEach((p, i) => {
        container.innerHTML += `
        <div class="col-md-3">
            <div class="card text-center p-2">
                <img src="${p.image}" class="card-img-top">
                <h5>${p.name}</h5>
                <p>$${p.price}</p>
                <button class="btn btn-primary" onclick="addToCart(${i})">
                    Add to Cart
                </button>
            </div>
        </div>
       ` ;
    });
}

// =====================
// ADD TO CART
// =====================
function addToCart(index) {

    let product = products[index];

    let exist = cart.find(item => item.name === product.name);

    if (exist) {
        exist.quantity++;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
}

// =====================
// RENDER CART (only cart page)
// =====================
function renderCart() {

    let container = document.getElementById("cart");
    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, i) => {

        total += item.price * item.quantity;

        container.innerHTML += `
        <div class="d-flex justify-content-between border-bottom p-2">
            <div>
                ${item.name} (${item.quantity})
            </div>

            <div>
                <button class="btn btn-success btn-sm" onclick="changeQty(${i},1)">+</button>
                <button class="btn btn-danger btn-sm" onclick="changeQty(${i},-1)">-</button>
                <button class="btn btn-dark btn-sm" onclick="removeItem(${i})">X</button>
            </div>
        </div>
        `;
    });

    let totalBox = document.getElementById("total");
    if (totalBox) {
        totalBox.innerText = "Total: $" + total;
    }
}

// =====================
// CHANGE QUANTITY
// =====================
function changeQty(i, amount) {

    cart[i].quantity += amount;

    if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
    }

    saveCart();
    renderCart();
    updateCartCount();
}

// =====================
// REMOVE ITEM
// =====================
function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
    renderCart();
    updateCartCount();
}

// =====================
// SAVE CART
// =====================
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// =====================
// CART COUNT (all pages)
// =====================
function updateCartCount() {
    let box = document.getElementById("cart-count");
    if (!box) return;

    let count = cart.reduce((sum, item) => sum + item.quantity, 0);
    box.innerText = count;
}

// =====================
// DARK MODE
// =====================
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// =====================
// LOAD THEME (all pages)
// =====================
function loadTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
}
