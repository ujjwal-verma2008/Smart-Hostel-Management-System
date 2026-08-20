/* ==========================================
   Edit Hostel Module
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Edit Hostel Module Loaded");

    const form = document.querySelector("form");

    const hostelName = document.querySelector(
        'input[name="hostel_name"]'
    );

    const totalFloors = document.querySelector(
        'input[name="total_floors"]'
    );

    const updateButton = document.querySelector(".btn-update");

    /* ==========================================
       Hostel Name Validation
    ========================================== */

    hostelName.addEventListener("blur", function () {

        this.value = this.value.trim();

    });

    /* ==========================================
       Total Floors Validation
    ========================================== */

    totalFloors.addEventListener("input", function () {

        if (this.value < 1) {

            this.value = 1;

        }

    });

    /* ==========================================
       Submit Validation
    ========================================== */

    form.addEventListener("submit", function (e) {

        hostelName.value = hostelName.value.trim();

        if (hostelName.value === "") {

            alert("Hostel Name is required.");

            hostelName.focus();

            e.preventDefault();

            return;

        }

        if (totalFloors.value === "") {

            alert("Please enter total floors.");

            totalFloors.focus();

            e.preventDefault();

            return;

        }

        if (parseInt(totalFloors.value) < 1) {

            alert("Total Floors must be at least 1.");

            totalFloors.focus();

            e.preventDefault();

            return;

        }

        const confirmUpdate = confirm(
            "Do you want to update this hostel?"
        );

        if (!confirmUpdate) {

            e.preventDefault();

            return;

        }

        /* Prevent Double Click */

        updateButton.disabled = true;

        updateButton.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Updating...';

    });

});