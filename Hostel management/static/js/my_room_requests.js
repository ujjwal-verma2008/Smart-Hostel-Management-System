document.addEventListener("DOMContentLoaded", () => {

    // ===========================
    // Live Search
    // ===========================

    const searchInput =
        document.getElementById("searchInput");

    const table =
        document.getElementById("requestTable");

    const rows =
        table.querySelectorAll("tbody tr");

    searchInput.addEventListener("keyup", function () {

        const value =
            this.value.toLowerCase();

        rows.forEach(row => {

            const text =
                row.innerText.toLowerCase();

            if (text.includes(value)) {

                row.style.display = "";

            }

            else {

                row.style.display = "none";

            }

        });

    });

    // ===========================
    // Auto Hide Flash Messages
    // ===========================

    const flashMessages =
        document.querySelectorAll(".flash");

    flashMessages.forEach(message => {

        setTimeout(() => {

            message.style.transition = "0.5s";

            message.style.opacity = "0";

            setTimeout(() => {

                message.remove();

            }, 500);

        }, 4000);

    });

});