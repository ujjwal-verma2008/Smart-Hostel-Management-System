// ==========================================
// Smart Hostel Management System
// Home Page JavaScript
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🏠 Home Page Loaded Successfully");

    // ======================================
    // Hero Section Animation
    // ======================================

    const hero = document.querySelector(".hero-content");

    if (hero) {

        hero.style.opacity = "0";
        hero.style.transform = "translateY(40px)";

        setTimeout(() => {

            hero.style.transition = "all .8s ease";

            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";

        }, 200);

    }

    // ======================================
    // Feature Card Animation
    // ======================================

    const cards = document.querySelectorAll(".feature-card");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all .6s ease";

        observer.observe(card);

    });

    // ======================================
    // Button Ripple Effect
    // ======================================

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(
                this.clientWidth,
                this.clientHeight
            );

            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;

            circle.style.left =
                `${e.clientX - this.getBoundingClientRect().left - radius}px`;

            circle.style.top =
                `${e.clientY - this.getBoundingClientRect().top - radius}px`;

            circle.classList.add("ripple");

            const ripple = this.querySelector(".ripple");

            if (ripple) {

                ripple.remove();

            }

            this.appendChild(circle);

        });

    });

    // ======================================
    // Navbar Title Animation (Optional)
    // ======================================

    const title = document.querySelector("h1");

    if (title) {

        title.addEventListener("mouseenter", () => {

            title.style.transform = "scale(1.03)";
            title.style.transition = ".3s";

        });

        title.addEventListener("mouseleave", () => {

            title.style.transform = "scale(1)";

        });

    }

});