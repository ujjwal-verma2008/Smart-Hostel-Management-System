// ===============================
// View Notice JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Notice Board Loaded Successfully");

    // ===============================
    // Delete Confirmation
    // ===============================

    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            const confirmDelete = confirm(
                "Are you sure you want to delete this notice?"
            );

            if (!confirmDelete) {

                event.preventDefault();

            }

        });

    });

    // ===============================
    // Highlight Table Row
    // ===============================

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(row => {

        row.addEventListener("mouseenter", () => {

            row.style.transition = "0.3s";

            row.style.transform = "scale(1.01)";

        });

        row.addEventListener("mouseleave", () => {

            row.style.transform = "scale(1)";

        });

    });

});