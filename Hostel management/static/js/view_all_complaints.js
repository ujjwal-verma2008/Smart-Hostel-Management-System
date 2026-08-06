/* ===========================================
   DOM Loaded
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // Search Complaints
    // ==========================================

    const searchInput = document.getElementById("searchInput");

    const table = document.getElementById("complaintTable");

    const rows = table.querySelectorAll("tbody tr");

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        let visibleRows = 0;

        rows.forEach(function (row) {

            const text = row.innerText.toLowerCase();

            if (text.includes(value)) {

                row.style.display = "";

                visibleRows++;

            }

            else {

                row.style.display = "none";

            }

        });

        // ---------------------------------------
        // No Result Message
        // ---------------------------------------

        let noResult = document.getElementById("noResult");

        if (!noResult) {

            noResult = document.createElement("p");

            noResult.id = "noResult";

            noResult.style.textAlign = "center";

            noResult.style.marginTop = "20px";

            noResult.style.fontWeight = "600";

            noResult.style.color = "#64748b";

            noResult.innerHTML = "No complaints found.";

            table.parentNode.appendChild(noResult);

        }

        noResult.style.display = visibleRows === 0 ? "block" : "none";

    });


    // ==========================================
    // Auto Hide Flash Messages
    // ==========================================

    const alerts = document.querySelectorAll(".alert");

    alerts.forEach(function (alert) {

        setTimeout(function () {

            alert.style.transition = ".5s";

            alert.style.opacity = "0";

            alert.style.transform = "translateY(-10px)";

            setTimeout(function () {

                alert.remove();

            }, 500);

        }, 3000);

    });


    // ==========================================
    // Table Row Animation
    // ==========================================

    rows.forEach(function (row, index) {

        row.style.opacity = "0";

        row.style.transform = "translateY(15px)";

        row.style.transition = ".4s";

        setTimeout(function () {

            row.style.opacity = "1";

            row.style.transform = "translateY(0)";

        }, index * 80);

    });

});