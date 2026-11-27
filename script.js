
/* =========================
   SCROLL TO MENU
========================= */

function scrollToMenu() {
    const menuSection = document.getElementById("menu");

    menuSection.scrollIntoView({
        behavior: "smooth"
    });
}


/* =========================
   WHATSAPP ORDER
========================= */

function orderOnWhatsApp(itemName) {

    // Restaurant WhatsApp number
    const phoneNumber = "919876543210";

    // Create the order message
    const message = `Hello Spice Route! I would like to order ${itemName}.`;

    // Convert message into URL-friendly format
    const encodedMessage = encodeURIComponent(message);

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
}


/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }

});


/* CLOSE MENU WHEN A LINK IS CLICKED */

navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";

    });

});


// Shopping Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let appliedPromo = localStorage.getItem("appliedPromo");

function addToCart(itemName, itemPrice) {

    const existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: itemName,
            price: itemPrice,
            quantity: 1
        });
    }

    renderCart();
}




function renderCart() {
    localStorage.setItem("cart", JSON.stringify(cart));

    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const cartCountElement = document.getElementById("cart-count");

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

       cartCountElement.textContent = totalItems;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        cartTotalElement.textContent = 0;
        return;
    }

    let total = 0;
    let cartHTML = "";

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

cartHTML += `
    <div class="cart-item">

        <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>₹${item.price} each</p>

            <div class="quantity-controls">

                <button onclick="decreaseQuantity('${item.name}')">−</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity('${item.name}')">+</button>

            </div>
        </div>

        <div class="cart-item-price">
            ₹${itemTotal}

            <button class="remove-btn"
                onclick="removeItem('${item.name}')">
                Remove
            </button>
        </div>

    </div>
`;
    });

   cartItemsContainer.innerHTML = cartHTML;

let discount = 0;

if (appliedPromo === "SPICE20") {
    discount = Math.round(total * 0.20);
}

let finalTotal = total - discount;

cartTotalElement.innerHTML = `
    <div class="cart-summary">
        <div class="summary-row">
            <span>Subtotal</span>
            <span>₹${total}</span>
        </div>

        ${discount > 0 ? `
        <div class="summary-row discount-row">
            <span>Promo Discount (20%)</span>
            <span>-₹${discount}</span>
        </div>
        ` : ""}

        <div class="summary-row final-total-row">
            <span>Total Amount</span>
            <span>₹${finalTotal}</span>
        </div>
    </div>
`;
}


function increaseQuantity(itemName) {

    const item = cart.find(item => item.name === itemName);

    if (item) {
        item.quantity++;
    }

    renderCart();
}


function decreaseQuantity(itemName) {

    const item = cart.find(item => item.name === itemName);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem => cartItem.name !== itemName);
        }
    }

    renderCart();
}


function removeItem(itemName) {

    cart = cart.filter(item => item.name !== itemName);

    renderCart();
}


function checkoutWhatsApp() {

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton.disabled) {
    return;
}
checkoutButton.disabled = true;
checkoutButton.textContent = "Processing...";

if (cart.length === 0) {
    alert("Your cart is empty. Please add some food first.");

    checkoutButton.disabled = false;
    checkoutButton.textContent = "Order on WhatsApp";

    return;
}
   
    const customerName = document.getElementById("customer-name").value.trim();
const customerAddress = document.getElementById("customer-address").value.trim();
const customerPhone = document.getElementById("customer-phone").value.trim();

if (!customerName || !customerAddress || !customerPhone) {
    alert("Please fill in your name, address, and phone number.");

    checkoutButton.disabled = false;
    checkoutButton.textContent = "Order on WhatsApp";

    return;
}

if (!/^[6-9]\d{9}$/.test(customerPhone)) {
    alert("Please enter a valid 10-digit Indian mobile number.");

    checkoutButton.disabled = false;
    checkoutButton.textContent = "Order on WhatsApp";

    return;
}

  let message = `Hello Spice Route! I would like to place an order.

Customer Details:
Name: ${customerName}
Address: ${customerAddress}
Phone: ${customerPhone}

Order Details:
`; 

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message += `${item.name} × ${item.quantity} = ₹${itemTotal}\n`;
    });

    let discount = 0;

if (appliedPromo === "SPICE20") {
    discount = Math.round(total * 0.20);
}

let finalTotal = total - discount;

message += `\nSubtotal: ₹${total}`;

if (discount > 0) {
    message += `\nPromo Code: SPICE20`;
    message += `\nDiscount: -₹${discount}`;
}

message += `\nFinal Total: ₹${finalTotal}\n\nPlease confirm my order.`;

    const phoneNumber = "919311775381";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
    checkoutButton.disabled = false;
checkoutButton.textContent = "Order on WhatsApp";
}

function clearCart() {
    cart = [];
    appliedPromo = null;

    localStorage.removeItem("appliedPromo");

    const promoInput = document.getElementById("promo-input");
    const promoMessage = document.getElementById("promo-message");

    if (promoInput) {
        promoInput.value = "";
    }

    if (promoMessage) {
        promoMessage.textContent = "";
        promoMessage.className = "";
    }

    renderCart();
}


const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


const filterButtons = document.querySelectorAll(".filter-btn");
console.log("Filter buttons found:", filterButtons.length);
const foodCards = document.querySelectorAll(".food-card");
console.log("Food cards found:", foodCards.length);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        foodCards.forEach(card => {
            const shouldShow =
                filter === "all" || card.classList.contains(filter);

            card.style.display = shouldShow ? "" : "none";
        });
    });
});

function copyPromoCode() {
    navigator.clipboard.writeText("SPICE20")
        .then(() => {
            alert("Promo code SPICE20 copied!");
        })
        .catch(() => {
            alert("Could not copy. Please copy SPICE20 manually.");
        });
}

function applyPromoCode() {
        const promoMessage = document.getElementById("promo-message");

    if (cart.length === 0) {
        promoMessage.textContent = "Add items to your cart before applying a promo code.";
        promoMessage.className = "promo-error";
        return;
    }

    const promoInput = document.getElementById("promo-input");
    

    const code = promoInput.value.trim().toUpperCase();

    if (code === "SPICE20") {
        appliedPromo = "SPICE20";
        localStorage.setItem("appliedPromo", appliedPromo);

   promoMessage.textContent = "✓ SPICE20 applied! You saved 20%.";
promoMessage.className = "promo-success";

        renderCart();
    } else {
        appliedPromo = null;

        promoMessage.textContent = "✕ Invalid promo code. Please try again.";
promoMessage.className = "promo-error";

        renderCart();
    }
}

function removePromoCode() {

    appliedPromo = null;
    localStorage.removeItem("appliedPromo");

    const promoInput = document.getElementById("promo-input");
    const promoMessage = document.getElementById("promo-message");

    promoInput.value = "";

    promoMessage.textContent = "Promo code removed.";
    promoMessage.className = "promo-success";

    renderCart();
}

if (appliedPromo === "SPICE20") {
    const promoInput = document.getElementById("promo-input");
    const promoMessage = document.getElementById("promo-message");

    if (promoInput) {
        promoInput.value = "SPICE20";
    }

    if (promoMessage) {
        promoMessage.textContent = "✓ SPICE20 applied! You saved 20%.";
        promoMessage.className = "promo-success";
    }
}

renderCart();