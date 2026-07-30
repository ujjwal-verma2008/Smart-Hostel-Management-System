// =========================================
// Student Dashboard JavaScript
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Welcome Message
    // =====================================

    console.log("🎓 Student Dashboard Loaded Successfully");

    // =====================================
    // Cards Animation
    // =====================================

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "0.5s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 150);

    });

    // =====================================
    // Profile Image Hover
    // =====================================

    const profileImage = document.querySelector(".profile-card img");

    if (profileImage) {

        profileImage.addEventListener("mouseenter", function () {

            this.style.transform = "scale(1.08)";
            this.style.transition = "0.3s";

        });

        profileImage.addEventListener("mouseleave", function () {

            this.style.transform = "scale(1)";

        });

    }

    // =====================================
    // Logout Confirmation
    // =====================================

    const logoutBtn = document.querySelector(".logout-btn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (event) {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (!confirmLogout) {

                event.preventDefault();

            }

        });

    }

    // =====================================
    // Header Fade Animation
    // =====================================

    const header = document.querySelector("header");

    if (header) {

        header.style.opacity = "0";
        header.style.transform = "translateY(-20px)";

        setTimeout(() => {

            header.style.transition = "0.5s";

            header.style.opacity = "1";
            header.style.transform = "translateY(0)";

        }, 200);

    }

});