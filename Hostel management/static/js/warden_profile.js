document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Fade-in Animation
    // ==========================

    const cards = document.querySelectorAll(
        ".profile-card, .info-card, .security-card"
    );

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";

        setTimeout(() => {

            card.style.transition =
                "all 0.5s ease";

            card.style.opacity = "1";
            card.style.transform =
                "translateY(0)";

        }, index * 150);

    });

    // ==========================
    // Profile Photo Hover
    // ==========================

    const photo = document.querySelector(".profile-photo img");

    if (photo) {

        photo.addEventListener("mouseenter", function () {

            this.style.transform = "scale(1.08)";
            this.style.transition = "0.3s";

        });

        photo.addEventListener("mouseleave", function () {

            this.style.transform = "scale(1)";

        });

    }

    // ==========================
    // Card Hover Effect
    // ==========================

    const infoCards = document.querySelectorAll(".info-card");

    infoCards.forEach(card => {

        card.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-5px)";

        });

        card.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    });

    // ==========================
    // Change Password Button
    // ==========================

    const passwordBtn =
        document.querySelector(".password-btn");

    if (passwordBtn) {

        passwordBtn.addEventListener("mouseenter", function () {

            this.style.transform = "scale(1.05)";

        });

        passwordBtn.addEventListener("mouseleave", function () {

            this.style.transform = "scale(1)";

        });

    }

});