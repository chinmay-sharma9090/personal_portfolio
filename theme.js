// script.js - Shared JavaScript for all pages
// Handles form validation, UI feedback & animations

// ================= THEME TOGGLE (DARK / LIGHT) =================
document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    if (themeToggle && themeIcon) {

        // load saved theme
        if (localStorage.getItem("theme") === "light") {
            document.body.classList.add("light-theme");
            themeIcon.textContent = "☀️";
        }

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            if (document.body.classList.contains("light-theme")) {
                themeIcon.textContent = "☀️";
                localStorage.setItem("theme", "light");
            } else {
                themeIcon.textContent = "🌙";
                localStorage.setItem("theme", "dark");
            }
        });
    }
});


// ================= CONTACT FORM VALIDATION =================
function validateForm(event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const status = document.getElementById("form-status");

    if (!name || !email || !message || !status) return;

    const nameVal = name.value.trim();
    const emailVal = email.value.trim();
    const messageVal = message.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    status.textContent = "";
    status.className = "form-status";

    if (!nameVal || !emailVal || !messageVal) {
        showStatus("Please fill in all fields.", "error");
        return;
    }

    if (!emailRegex.test(emailVal)) {
        showStatus("Please enter a valid email address.", "error");
        return;
    }

    showStatus("Message sent successfully! 🚀", "success");
    event.target.reset();
}

function showStatus(message, type) {
    const status = document.getElementById("form-status");
    if (!status) return;

    status.textContent = message;
    status.classList.add(type);
}


// ================= SKILLS ANIMATION =================
function animateSkills() {
    const skillFills = document.querySelectorAll(".skill-fill");
    if (!skillFills.length) return;

    skillFills.forEach(fill => {
        const width = fill.dataset.width;
        if (width) {
            fill.style.width = width;
        }
    });
}


// ================= BUTTON CLICK EFFECT =================
function addButtonEffect() {
    const buttons = document.querySelectorAll("button, .btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            btn.classList.add("clicked");
            setTimeout(() => btn.classList.remove("clicked"), 200);
        });
    });
}


// ================= INIT (SAFE FOR ALL PAGES) =================
document.addEventListener("DOMContentLoaded", () => {

    // contact form
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", validateForm);
    }

    // skills animation
    animateSkills();

    // button animation
    addButtonEffect();
});




