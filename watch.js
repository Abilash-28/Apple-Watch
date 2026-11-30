// 1. WELCOME MESSAGE

window.addEventListener("load", function () {
    console.log("Welcome to Watch Website!");
});


// 2. DARK MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});


// 3. DIGITAL CLOCK

function updateClock() {

    const clock = document.getElementById("clock");

    const now = new Date();

    clock.textContent = now.toLocaleTimeString();

}

updateClock();

setInterval(updateClock, 1000);


// 4. ADD TO CART

let cart = 0;

function addToCart(productName) {

    cart++;

    document.getElementById("cartCount").textContent =
        "🛒 " + cart;

    alert(productName + " added to your cart!");

}


// 5. WATCH COLOR SELECTION

function changeWatch(color, colorName) {

    const image = document.getElementById("watchImage");

    image.style.border = "8px solid " + color;

    document.getElementById("selectedColor").textContent =
        "Selected: " + colorName;

}


// 6. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// CLOSE MOBILE MENU AFTER CLICKING LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// 7. BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

function scrollToTop() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}