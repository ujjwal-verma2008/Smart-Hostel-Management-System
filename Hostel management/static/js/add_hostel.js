// ===============================
// Elements
// ===============================

const form = document.querySelector("form");

const hostelName = document.querySelector(
    "input[name='hostel_name']"
);

const hostelType = document.querySelector(
    "select[name='hostel_type']"
);

const totalFloors = document.querySelector(
    "input[name='total_floors']"
);

// ===============================
// Remove Extra Spaces
// ===============================

hostelName.addEventListener("input", function () {

    this.value = this.value.replace(/\s{2,}/g, " ");

});

// ===============================
// Capitalize Hostel Name
// ===============================

hostelName.addEventListener("blur", function () {

    let value = this.value.trim();

    if (value.length === 0) return;

    value = value
        .toLowerCase()
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1)
        )
        .join(" ");

    this.value = value;

});

// ===============================
// Floors Validation
// ===============================

totalFloors.addEventListener("input", function () {

    let floors = parseInt(this.value);

    if (floors < 1) {

        this.value = 1;

    }

    if (floors > 50) {

        this.value = 50;

    }

});

// ===============================
// Form Validation
// ===============================

form.addEventListener("submit", function (e) {

    const name = hostelName.value.trim();

    if (name === "") {

        alert("Please enter Hostel Name.");

        hostelName.focus();

        e.preventDefault();

        return;

    }

    if (hostelType.value === "") {

        alert("Please select Hostel Type.");

        hostelType.focus();

        e.preventDefault();

        return;

    }

    const floors = parseInt(totalFloors.value);

    if (isNaN(floors) || floors < 1) {

        alert("Total Floors must be at least 1.");

        totalFloors.focus();

        e.preventDefault();

        return;

    }

});

// ===============================
// Reset Form
// ===============================

form.addEventListener("reset", function () {

    hostelName.value = "";

    hostelType.selectedIndex = 0;

    totalFloors.value = "";

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function () {

    console.log("Add Hostel Module Loaded Successfully.");

});