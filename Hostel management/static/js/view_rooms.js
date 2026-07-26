// ===============================
// Elements
// ===============================

const searchInput = document.getElementById("searchRoom");
const hostelFilter = document.getElementById("hostelFilter");
const tableRows = document.querySelectorAll("tbody tr");

// ===============================
// Live Search
// ===============================

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    tableRows.forEach(function (row) {

        const roomNo =
            row.cells[0].textContent.toLowerCase();

        if (roomNo.includes(value)) {

            row.style.display = "";

        }

        else {

            row.style.display = "none";

        }

    });

});

// ===============================
// Hostel Filter
// ===============================

hostelFilter.addEventListener("change", function () {

    const value = this.value.toLowerCase();

    tableRows.forEach(function (row) {

        const hostel =
            row.cells[1].textContent.toLowerCase();

        if (value === "all") {

            row.style.display = "";

        }

        else if (hostel.includes(value)) {

            row.style.display = "";

        }

        else {

            row.style.display = "none";

        }

    });

});

// ===============================
// Delete Confirmation
// ===============================

const deleteButtons =
    document.querySelectorAll(".delete-btn");

deleteButtons.forEach(function (button) {

    button.addEventListener("click", function (e) {

        const confirmDelete =
            confirm("Are you sure you want to delete this room?");

        if (!confirmDelete) {

            e.preventDefault();

        }

    });

});

// ===============================
// Row Hover Animation
// ===============================

tableRows.forEach(function (row) {

    row.addEventListener("mouseenter", function () {

        row.style.transition = ".3s";

    });

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function () {

    console.log("View Rooms Loaded Successfully.");

});