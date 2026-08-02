document.addEventListener("DOMContentLoaded", function () {

    // ============================
    // Notification Button
    // ============================

    const notificationBtn = document.querySelector(".notification");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", function () {

            alert("No new notifications.");

        });

    }

    // ============================
    // Dashboard Cards
    // ============================

    document.querySelectorAll(".card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    // ============================
    // Quick Action Cards
    // ============================

    document.querySelectorAll(".action-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    // ============================
    // Confirm Logout
    // ============================

    const logoutBtn = document.querySelector(".logout-btn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (e) {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (!confirmLogout) {

                e.preventDefault();

            }

        });

    }

    // ============================
    // Sidebar Active Menu
    // ============================

    const currentPath = window.location.pathname;

    document.querySelectorAll(".sidebar ul li a").forEach(link => {

        if (link.getAttribute("href") === currentPath) {

            document
                .querySelectorAll(".sidebar ul li")
                .forEach(li => li.classList.remove("active"));

            link.parentElement.classList.add("active");

        }

    });

    // ============================
    // Card Counter Animation
    // ============================

    document.querySelectorAll(".card h2").forEach(counter => {

        const target = parseInt(counter.innerText);

        if (isNaN(target)) return;

        let count = 0;

        const speed = Math.max(10, target / 40);

        const updateCounter = () => {

            if (count < target) {

                count += speed;

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

    // ============================
    // Request Table Hover
    // ============================

    document.querySelectorAll(".request-table tbody tr").forEach(row => {

        row.addEventListener("mouseenter", () => {

            row.style.background = "#f1f5f9";

        });

        row.addEventListener("mouseleave", () => {

            row.style.background = "";

        });

    });

    // ============================
    // Notice Cards
    // ============================

    document.querySelectorAll(".notice-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-5px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

});