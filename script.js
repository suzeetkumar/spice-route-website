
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
