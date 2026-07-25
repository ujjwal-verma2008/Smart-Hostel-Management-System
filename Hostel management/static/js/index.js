/* ==========================================
   SMART HOSTEL MANAGEMENT SYSTEM
   index.js
========================================== */

/* ============================= */
/* WELCOME MESSAGE */
/* ============================= */

window.addEventListener("load", function () {

    console.log("Smart Hostel Management System Loaded Successfully");

});


/* ============================= */
/* SMOOTH SCROLLING */
/* ============================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ============================= */
/* NAVBAR SHADOW ON SCROLL */
/* ============================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.25)";

    }

    else {

        navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,.15)";

    }

});


/* ============================= */
/* BUTTON CLICK */
/* ============================= */

const loginButton = document.querySelector(".login-btn");

if (loginButton) {

    loginButton.addEventListener("click", function () {

        console.log("Login Button Clicked");

    });

}


/* ============================= */
/* CARD HOVER */
/* ============================= */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


/* ============================= */
/* STATISTICS COUNT ANIMATION */
/* ============================= */

const counters = document.querySelectorAll(".stat-box h3");

counters.forEach(counter => {

    const targetText = counter.innerText;

    const target = parseInt(targetText);

    if (isNaN(target)) return;

    let count = 0;

    const speed = Math.max(1, Math.floor(target / 100));

    const updateCounter = () => {

        if (count < target) {

            count += speed;

            counter.innerText = count + "+";

            requestAnimationFrame(updateCounter);

        }

        else {

            counter.innerText = targetText;

        }

    };

    updateCounter();

});


/* ============================= */
/* FADE-IN ANIMATION */
/* ============================= */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0px)";

        }

    });

});

const sections = document.querySelectorAll("section");

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(40px)";

    section.style.transition = "all .8s ease";

    observer.observe(section);

});


/* ============================= */
/* SCROLL TO TOP BUTTON */
/* ============================= */

const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.right = "25px";
topButton.style.bottom = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0d6efd";
topButton.style.color = "white";
topButton.style.fontSize = "20px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    }

    else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});