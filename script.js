// ==========================
// Typing Animation
// ==========================

const typing = document.getElementById("typing");

const words = [
    "Web Developer",
    "Frontend Developer",
    "UI Designer",
    "JavaScript Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    if (!deleting) {
        typing.textContent = currentWord.substring(0, charIndex++);
    } else {
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ==========================
// Dark Mode
// ==========================

const modeBtn = document.getElementById("modeBtn");

let dark = true;

modeBtn.onclick = function () {

    if (dark) {

        document.body.style.background = "#f5f5f5";
        document.body.style.color = "#222";

        document.querySelectorAll(".about-card,.skill,.project,.contact-card")
        .forEach(card => {

            card.style.background = "white";
            card.style.color = "#222";

        });

        document.querySelector("nav").style.background = "white";
        document.querySelector("nav").style.color = "#222";

        document.querySelectorAll("nav a")
        .forEach(link => link.style.color = "#222");

        modeBtn.innerHTML = "☀️";

        dark = false;

    }

    else {

        location.reload();

    }

};


// ==========================
// Back To Top
// ==========================

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// ==========================
// Contact Form Validation
// ==========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const errors = [];

    if (!name) {
        errors.push("Please enter your name.");
    }

    if (!email) {
        errors.push("Please enter your email.");
    } else if (!validateEmail(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (!message) {
        errors.push("Please enter a message.");
    }

    if (errors.length > 0) {
        formMessage.textContent = errors.join(" ");
        formMessage.className = "form-message error";
        return;
    }

    formMessage.textContent = "Thank you! Your message has been submitted successfully.";
    formMessage.className = "form-message success";
    contactForm.reset();
});

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


// ==========================
// Scroll Animation
// ==========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});


// ==========================
// Welcome Button
// ==========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        alert("Welcome to my Portfolio Website!");

    });

});