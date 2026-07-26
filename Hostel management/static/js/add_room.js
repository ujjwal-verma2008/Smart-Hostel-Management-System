// ===============================
// Hostel Lists
// ===============================

const boysHostels = [
    "Hydrangea",
    "Topaz",
    "Sapphire",
    "Sunstone"
];

const girlsHostels = [
    "Larimar",
    "Jasmine",
    "Camellia",
    "Magnolia"
];

// ===============================
// Elements
// ===============================

const hostelType = document.getElementById("hostelType");
const hostelName = document.getElementById("hostelName");
const capacity = document.querySelector("input[name='capacity']");
const availableBeds = document.getElementById("availableBeds");
const form = document.querySelector("form");

// ===============================
// Change Hostel List
// ===============================

hostelType.addEventListener("change", function () {

    hostelName.innerHTML =
        '<option value="">Select Hostel Name</option>';

    let list = [];

    if (this.value === "boys") {

        list = boysHostels;

    }

    else if (this.value === "girls") {

        list = girlsHostels;

    }

    list.forEach(function (hostel) {

        const option = document.createElement("option");

        option.value = hostel;
        option.textContent = hostel;

        hostelName.appendChild(option);

    });

});

// ===============================
// Auto Available Beds
// ===============================

capacity.addEventListener("input", function () {

    if (this.value === "") {

        availableBeds.value = 0;

    }

    else {

        availableBeds.value = this.value;

    }

});

// ===============================
// Form Validation
// ===============================

form.addEventListener("submit", function (e) {

    const roomNo =
        document.querySelector("input[name='room_no']").value.trim();

    if (roomNo === "") {

        alert("Please enter Room Number.");

        e.preventDefault();

        return;

    }

    if (capacity.value <= 0) {

        alert("Capacity must be greater than 0.");

        e.preventDefault();

        return;

    }

});

// ===============================
// Reset Handler
// ===============================

form.addEventListener("reset", function () {

    hostelName.innerHTML =
        '<option value="">Select Hostel Name</option>';

    availableBeds.value = 0;

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function () {

    console.log("Add Room Page Loaded Successfully.");

});