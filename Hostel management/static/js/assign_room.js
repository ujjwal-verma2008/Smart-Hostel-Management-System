// ===============================
// Elements
// ===============================

const roomSelect = document.getElementById("roomSelect");

const hostelName = document.getElementById("hostelName");
const capacity = document.getElementById("capacity");
const occupied = document.getElementById("occupied");
const available = document.getElementById("available");

// ===============================
// Filter Elements
// ===============================

const genderFilter =
    document.getElementById("genderFilter");

const courseFilter =
    document.getElementById("courseFilter");

const studentSelect =
    document.getElementById("studentSelect");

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
// Load Students
// ===============================

async function loadStudents() {

    if (
        genderFilter.value === "" ||
        courseFilter.value === ""
    ) {

        studentSelect.innerHTML = `
            <option value="">
                -- Select Student --
            </option>
        `;

        return;
    }

    try {

        const response =
            await fetch(

                `/get_assign_students/${genderFilter.value}/${courseFilter.value}`

            );

        const students =
            await response.json();

        studentSelect.innerHTML = `
            <option value="">
                -- Select Student --
            </option>
        `;

        students.forEach(student => {

            studentSelect.innerHTML += `
                <option value="${student.id}">
                    ${student.student_id} - ${student.name}
                </option>
            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}

// ===============================
// Load Rooms
// ===============================

async function loadRooms() {

    if (genderFilter.value === "") {

        roomSelect.innerHTML = `
            <option value="">
                -- Select Available Room --
            </option>
        `;

        return;
    }

    try {

        const response =
            await fetch(
                `/get_assign_rooms/${genderFilter.value}`
            );

        const rooms =
            await response.json();

        roomSelect.innerHTML = `
            <option value="">
                -- Select Available Room --
            </option>
        `;

        rooms.forEach(room => {

            roomSelect.innerHTML += `
                <option
                    value="${room.id}"

                    data-hostel="${room.hostel_name}"
                    data-capacity="${room.capacity}"
                    data-occupied="${room.occupied}"
                    data-available="${room.available}"

                >
                    ${room.room_no}
                    |
                    ${room.hostel_name}
                    |
                    ${room.available} Beds Available
                </option>
            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}

// ===============================
// Filters
// ===============================

genderFilter.addEventListener(
    "change",
    function () {

        loadStudents();
        loadRooms();

    }
);

courseFilter.addEventListener(
    "change",
    loadStudents
);

// ===============================
// Page Loaded
// ===============================

window.addEventListener("load", function () {

    console.log("Assign Room Module Loaded Successfully.");

    loadStudents();
    loadRooms();

});