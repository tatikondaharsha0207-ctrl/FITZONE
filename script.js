// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(reveal => {
        let windowHeight = window.innerHeight;
        let elementTop = reveal.getBoundingClientRect().top;
        let elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


// ===============================
// BUTTON CLICK ANIMATION (Safe)
// ===============================
const button = document.querySelector(".btn");

if (button) {
    button.addEventListener("click", () => {
        button.innerText = "Welcome!";
        button.style.background =
            "linear-gradient(135deg,#00c853,#64dd17)";
    });
}


// ===============================
// COUNTER ANIMATION (Safe)
// ===============================
const counters = document.querySelectorAll(".counter");
let started = false;

function startCounter() {
    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        const increment = target / 200;

        let count = 0;

        const updateCounter = () => {
            if (count < target) {
                count += increment;
                counter.innerText = Math.ceil(count);
                setTimeout(updateCounter, 10);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });
}

window.addEventListener("scroll", () => {
    const statsSection = document.querySelector(".stats");

    if (statsSection) {
        const sectionTop = statsSection.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight && !started) {
            startCounter();
            started = true;
        }
    }
});

function toggleMenu() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

function toggleProfile(event) {
    event.preventDefault();
    const menu = document.getElementById("profileMenu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// Close dropdown when clicking outside
document.addEventListener("click", function(e) {
    const dropdown = document.querySelector(".profile-dropdown");
    const menu = document.getElementById("profileMenu");

    if (!dropdown.contains(e.target)) {
        menu.style.display = "none";
    }
});

function openPayment(plan, price) {
    document.getElementById("paymentModal").style.display = "flex";
    document.getElementById("planName").innerText = plan + " Plan";
    document.getElementById("planPrice").innerText = "Amount: ₹" + price;
}

function closePayment() {
    document.getElementById("paymentModal").style.display = "none";
}

function processPayment() {
    alert("Payment Successful! 🎉");
    closePayment();
}

// Allow only alphabets for name
document.getElementById("cardName").addEventListener("input", function () {
    this.value = this.value.replace(/[^a-zA-Z ]/g, "");
});

// Allow only numbers for card number
document.getElementById("cardNumber").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Only numbers for MM
document.getElementById("expMonth").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Only numbers for YY
document.getElementById("expYear").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});

// Only numbers for CVV
document.getElementById("cvv").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "");
});


// Validate on Pay
function validatePayment() {

    const name = document.getElementById("cardName").value.trim();
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const month = document.getElementById("expMonth").value.trim();
    const year = document.getElementById("expYear").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    const error = document.getElementById("paymentError");

    if (!name || !cardNumber || !month || !year || !cvv) {
        error.textContent = "Please fill all fields.";
        return;
    }

    if (cardNumber.length !== 16) {
        error.textContent = "Card number must be 16 digits.";
        return;
    }

    if (cvv.length !== 3) {
        error.textContent = "CVV must be 3 digits.";
        return;
    }

    if (month < 1 || month > 12) {
        error.textContent = "Invalid expiry month.";
        return;
    }

    error.style.color = "#00c853";
    error.textContent = "Payment Successful ✔";

    setTimeout(() => {
        error.textContent = "";
    }, 3000);
}

function openPayment(plan, amount) {
    document.getElementById("paymentModal").style.display = "flex";
    document.getElementById("selectedPlan").textContent = plan + " Plan";
    document.getElementById("selectedAmount").textContent = "Amount: ₹" + amount;
}

function closePayment() {
    document.getElementById("paymentModal").style.display = "none";
}
