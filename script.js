// Registration

function registerUser(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "index.html";

}

// Login

function loginUser(event) {

    event.preventDefault();

    let user = JSON.parse(localStorage.getItem("user"));

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (user && user.email === email &&
        user.password === password) {

        localStorage.setItem("loggedIn", "true");

        alert("Login Successful!");

        window.location.href = "catalog.html";

    } else {

        alert("Invalid Email or Password!");

    }
}


// Add to Cart

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added to Cart!");
}


// Display Cart

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let items = document.getElementById("cartItems");

    let total = 0;

    if (!items) return;

    items.innerHTML = "";

    cart.forEach(function(product, index) {

        items.innerHTML += `
            <div class="d-flex justify-content-between
                        align-items-center border-bottom p-3">

                <span>
                    ${product.name} - ₹${product.price}
                </span>

                <button class="btn btn-danger btn-sm"
                        onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

        total += product.price;

    });

    document.getElementById("total").innerHTML =
        "Total Amount: ₹" + total;
}


// Remove Product

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


// Checkout

function checkout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Your Cart is Empty!");

        return;
    }

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    displayCart();
}


// Logout

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";
}


// Automatically Display Cart

if (window.location.pathname.endsWith("cart.html")) {

    displayCart();

}
