// ===============================
// Load Hostels From Database
// ===============================

async function loadHostels() {

    const currentHostel = hostelName.value;

    hostelName.innerHTML = "";

    const hostelTypeValue =
        hostelType.value.toLowerCase();

    try {

        const response = await fetch(
            `/get_hostels/${hostelTypeValue}`
        );

        const hostels = await response.json();

        hostels.forEach(function(hostel){

            const option =
                document.createElement("option");

            option.value = hostel.hostel_name;

            option.textContent =
                hostel.hostel_name;

            if (
                hostel.hostel_name === currentHostel
            ) {

                option.selected = true;

            }

            hostelName.appendChild(option);

        });

    }

    catch(error){

        console.error(
            "Unable to load hostels.",
            error
        );

    }

}

// ===============================
// Elements
// ===============================

const hostelType = document.getElementById("hostelType");
const hostelName = document.getElementById("hostelName");

const capacity = document.getElementById("capacity");
const occupied = document.getElementById("occupied");
const available = document.getElementById("available");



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