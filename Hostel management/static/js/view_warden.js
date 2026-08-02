document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const table = document.getElementById("wardenTable");
    const rows = table.querySelectorAll("tbody tr");

    // ===========================
    // Live Search
    // ===========================

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        rows.forEach(row => {

            const text = row.innerText.toLowerCase();

            if (text.includes(value)) {

                row.style.display = "";

            } else {

                row.style.display = "none";

            }

        });

    });

    // ===========================
    // Delete Confirmation
    // ===========================

    const deleteButtons =
        document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            const confirmDelete = confirm(
                "Are you sure you want to delete this warden?"
            );

            if (!confirmDelete) {

                e.preventDefault();

            }

        });

    });

});