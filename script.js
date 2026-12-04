
// YOUR WHATSAPP NUMBER
// Replace with your actual number, including country code.
const whatsappNumber = "254700000000";

// OPEN WHATSAPP WITH A MESSAGE
function openWhatsApp(message) {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

// SUBSCRIBE BUTTON
function subscribeNow() {
    const message = "Hello FarmSMS! I am interested in subscribing to the SMS Farming Advisory Service at KSh 100 per month. Please help me register.";
    openWhatsApp(message);
}

// CONTACT US BUTTON
function contactWhatsApp() {
    const message = "Hello FarmSMS! I would like to know more about your farming advisory services.";
    openWhatsApp(message);
}

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    const whatsappMessage =
        `Hello FarmSMS!\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;

    openWhatsApp(whatsappMessage);
});

// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});
