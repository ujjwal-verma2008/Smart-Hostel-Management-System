// =========================================
// Smart Hostel Management System
// View Rooms JavaScript
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // Elements
    // =========================================

    const searchInput = document.getElementById("searchRoom");

    const rows = document.querySelectorAll("tbody tr");

    // =========================================
    // Live Search
    // =========================================

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const value = this.value.toLowerCase().trim();

            rows.forEach(function (row) {

                const roomNo = row.cells[0].textContent.toLowerCase();

                const hostel = row.cells[1].textContent.toLowerCase();

                if (
                    roomNo.includes(value) ||
                    hostel.includes(value)
                ) {

                    row.style.display = "";

                }

                else {

                    row.style.display = "none";

                }

            });

        });

    }

    // =========================================
    // Delete Confirmation
    // =========================================

    const deleteButtons =
        document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const result = confirm(
                "Are you sure you want to delete this room?"
            );

            if (!result) {

                event.preventDefault();

            }

        });

    });

    // =========================================
    // Table Hover Animation
    // =========================================

    rows.forEach(function (row) {

        row.addEventListener("mouseenter", function () {

            row.style.transition = ".3s";

        });

    });

    // =========================================
    // Progress Bar Animation
    // =========================================

    const progressBars =
        document.querySelectorAll(".progress");

    progressBars.forEach(function (bar) {

        const width = bar.style.width;

        bar.style.width = "0%";

        setTimeout(function () {

            bar.style.width = width;

        }, 200);

    });

    // =========================================
    // Hostel Card Hover Effect
    // =========================================

    const hostelCards =
        document.querySelectorAll(".hostel-card");

    hostelCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transition = ".35s";

        });

    });

    // =========================================
    // Smooth Fade for Table
    // =========================================

    const table =
        document.querySelector(".table-container");

    if (table) {

        table.style.opacity = "0";

        table.style.transform = "translateY(20px)";

        setTimeout(function () {

            table.style.transition = ".5s";

            table.style.opacity = "1";

            table.style.transform = "translateY(0px)";

        }, 150);

    }

    // =========================================
    // Console Message
    // =========================================

    console.log(
        "✅ View Rooms Loaded Successfully"
    );

});