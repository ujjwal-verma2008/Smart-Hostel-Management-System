/* ==========================================
   View Hostels Module
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("View Hostels Module Loaded");

    /* ==========================================
       Live Search
    ========================================== */

    const searchInput = document.querySelector(
        'input[name="search"]'
    );

    if (searchInput) {

        searchInput.addEventListener("keyup", function () {

            const value = this.value.toLowerCase();

            const rows = document.querySelectorAll(
                "tbody tr"
            );

            rows.forEach(function (row) {

                const hostelName = row.children[1];

                if (!hostelName) return;

                if (
                    hostelName.textContent
                    .toLowerCase()
                    .includes(value)
                ) {

                    row.style.display = "";

                } else {

                    row.style.display = "none";

                }

            });

        });

    }

    /* ==========================================
       Delete Confirmation
    ========================================== */

    const deleteButtons = document.querySelectorAll(
        ".delete-btn"
    );

    deleteButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const confirmDelete = confirm(
                "Are you sure you want to delete this hostel?\n\nThis action cannot be undone."
            );

            if (!confirmDelete) {

                event.preventDefault();

            }

        });

    });

    /* ==========================================
       Table Hover Effect
    ========================================== */

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(function (row) {

        row.addEventListener("mouseenter", function () {

            this.style.transition = ".25s";

        });

    });

    /* ==========================================
       Future Ready Filter
    ========================================== */

    /*
        Future Features

        - Hostel Type Filter
        - Status Filter
        - Pagination
        - AJAX Search
        - Export CSV
        - Print Table

    */

});