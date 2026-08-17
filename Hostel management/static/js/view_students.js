// ======================================
// SEARCH STUDENT
// ======================================

const searchInput = document.getElementById("searchInput");
const hostelFilter = document.getElementById("hostelFilter");
const table = document.getElementById("studentTable");

function filterStudents() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const hostelValue = hostelFilter.value.toLowerCase().trim();

    const rows = table
        .getElementsByTagName("tbody")[0]
        .getElementsByTagName("tr");

    for (let row of rows) {

        const studentID = row.cells[1].textContent.toLowerCase();
        const studentName = row.cells[2].textContent.toLowerCase();

        const hostelType = row.dataset.hostelType;

        const matchSearch =
            studentID.includes(searchValue) ||
            studentName.includes(searchValue);

        let matchHostel = true;

        if (hostelValue === "") {

            matchHostel = true;

        } else if (hostelValue.includes("boys")) {

            matchHostel = hostelType === "boys";

        } else if (hostelValue.includes("girls")) {

            matchHostel = hostelType === "girls";

        } else if (hostelValue.includes("co")) {

            matchHostel = hostelType === "co-ed";

        }

        row.style.display =
            (matchSearch && matchHostel)
                ? ""
                : "none";
    }
}

searchInput.addEventListener("keyup", filterStudents);
hostelFilter.addEventListener("change", filterStudents);


// ======================================
// DELETE CONFIRMATION
// ======================================

const deleteButtons = document.querySelectorAll(".delete-btn");

deleteButtons.forEach(button => {

    button.addEventListener("click", function (event) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {

            event.preventDefault();

        }

    });

});


// ======================================
// TABLE ROW HOVER EFFECT
// ======================================

const rows = document.querySelectorAll("#studentTable tbody tr");

rows.forEach(row => {

    row.addEventListener("mouseenter", () => {

        row.style.transition = "0.3s";

    });

});


// ======================================
// PAGE LOADED
// ======================================

window.addEventListener("load", () => {

    console.log("View Students Page Loaded Successfully.");

});