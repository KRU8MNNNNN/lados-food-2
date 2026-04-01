const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cartItems");
const loginModal = document.getElementById("loginModal");

document.addEventListener("click", (e) => {
    if (e.target.id === "burgerIcon") document.getElementById("nav").classList.toggle("active");
    if (e.target.id === "themeBtn") document.body.classList.toggle("dark-mode");
    if (e.target.id === "loginBtn") loginModal.style.display = "block";
    if (e.target.id === "closeMdl") loginModal.style.display = "none";
    if (e.target.id === "submitLogin") login();
    if (e.target.id === "buyBtn") alert("Order Placed!");
    if (e.target.classList.contains("add-btn")) addToCart(e.target.dataset.id, e.target.dataset.price);
    if (e.target.classList.contains("del-btn")) deleteItem(e.target.dataset.id);
});

function login() {
    const phoneNumber = document.getElementById("loginPhone").value;
    const password = document.getElementById("loginPass").value;

    fetch("https://rentcar.stepprojects.ge/api/Users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.token) {
            localStorage.setItem("token", data.token);
            location.reload();
        } else {
            alert("Login Failed");
        }
    });
}

function loadProducts() {
    if (!productsDiv) return;
    fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
        .then(res => res.json())
        .then(data => {
            data.forEach(item => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="${item.image}">
                    <h3>${item.name}</h3>
                    <p>${item.price} $</p>
                    <button class="add-btn" data-id="${item.id}" data-price="${item.price}">Add To Cart</button>
                `;
                productsDiv.appendChild(card);
            });
        });
}

function addToCart(id, price) {
    fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: 1, price: price, productId: id })
    }).then(() => alert("Added!"));
}

function loadCart() {
    if (!cartDiv) return;
    fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
        .then(res => res.json())
        .then(data => {
            cartDiv.innerHTML = "";
            data.forEach(item => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="${item.product.image}">
                    <h4>${item.product.name}</h4>
                    <p>${item.price} $</p>
                    <button class="del-btn" data-id="${item.product.id}" style="background:red">Remove</button>
                `;
                cartDiv.appendChild(card);
            });
        });
}

function deleteItem(id) {
    fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${id}`, { method: "DELETE" })
    .then(() => loadCart());
}

const regForm = document.getElementById("regForm");
if (regForm) {
    regForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const body = {
            firstName: document.getElementById("fName").value,
            lastName: document.getElementById("lName").value,
            email: document.getElementById("email").value,
            phoneNumber: document.getElementById("phone").value,
            password: document.getElementById("pass").value,
            role: "user"
        };
        const resp = await fetch("https://rentcar.stepprojects.ge/api/Users/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        });
        if (resp.ok) {
            alert("Welcome to Lado's Food!");
            location.href = "index.html";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (token) {
        const loginBtn = document.getElementById("loginBtn");
        if (loginBtn) loginBtn.style.display = "none";
    }
    loadProducts();
    loadCart();
});