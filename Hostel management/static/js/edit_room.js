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

const capacity = document.getElementById("capacity");
const occupied = document.getElementById("occupied");
const available = document.getElementById("available");

// ===============================
// Update Hostel Names
// ===============================

function loadHostels() {

    const currentHostel = hostelName.value;

    hostelName.innerHTML = "";

    let list = [];

    if (hostelType.value === "Boys") {

        list = boysHostels;

    }

    else {

        list = girlsHostels;

    }

    list.forEach(function(hostel){

        const option = document.createElement("option");

        option.value = hostel;

        option.textContent = hostel;

        if(hostel === currentHostel){

            option.selected = true;

        }

        hostelName.appendChild(option);

    });

}

loadHostels();

hostelType.addEventListener("change", loadHostels);

// ===============================
// Auto Calculate Available Beds
// ===============================

function calculateAvailable(){

    const total = parseInt(capacity.value) || 0;

    const used = parseInt(occupied.value) || 0;

    available.value = total - used;

}

capacity.addEventListener("input", calculateAvailable);

calculateAvailable();

// ===============================
// Form Validation
// ===============================

document.querySelector("form").addEventListener("submit", function(e){

    if(parseInt(capacity.value) < parseInt(occupied.value)){

        alert("Capacity cannot be less than occupied beds.");

        e.preventDefault();

    }

});

// ===============================
// Reset Confirmation
// ===============================

document.querySelector(".reset-btn").addEventListener("click", function(e){

    const confirmReset = confirm("Reset all changes?");

    if(!confirmReset){

        e.preventDefault();

    }

});

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function(){

    console.log("Edit Room Loaded Successfully.");

});