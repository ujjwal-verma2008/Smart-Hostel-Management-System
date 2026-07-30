// ===============================
// Elements
// ===============================

const roomSelect = document.getElementById("roomSelect");

const hostelName = document.getElementById("hostelName");
const capacity = document.getElementById("capacity");
const occupied = document.getElementById("occupied");
const available = document.getElementById("available");

// ===============================
// Show Room Details
// ===============================

roomSelect.addEventListener("change", function () {

    const selected =
        roomSelect.options[roomSelect.selectedIndex];

    if (roomSelect.value === "") {

        hostelName.textContent = "-";
        capacity.textContent = "-";
        occupied.textContent = "-";
        available.textContent = "-";

        return;

    }

    hostelName.textContent =
        selected.dataset.hostel;

    capacity.textContent =
        selected.dataset.capacity;

    occupied.textContent =
        selected.dataset.occupied;

    available.textContent =
        selected.dataset.available;

});

// ===============================
// Form Validation
// ===============================

document.querySelector("form").addEventListener("submit", function (e) {

    const student =
        document.querySelector("[name='student_id']").value;

    const room =
        roomSelect.value;

    if (student === "") {

        alert("Please select a student.");

        e.preventDefault();

        return;

    }

    if (room === "") {

        alert("Please select a room.");

        e.preventDefault();

        return;

    }

    const beds =
        parseInt(
            roomSelect.options[
                roomSelect.selectedIndex
            ].dataset.available
        );

    if (beds <= 0) {

        alert("This room is already full.");

        e.preventDefault();

    }

});

// ===============================
// Reset Confirmation
// ===============================

document.querySelector(".reset-btn").addEventListener("click", function (e) {

    const confirmReset =
        confirm("Reset all selected values?");

    if (!confirmReset) {

        e.preventDefault();

    }

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function () {

    console.log("Assign Room Module Loaded Successfully.");

});