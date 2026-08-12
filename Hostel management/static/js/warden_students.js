// =====================================
// Warden Students Search
// =====================================

const searchInput = document.getElementById("searchInput");

const table = document.getElementById("studentTable");

const rows = table.querySelectorAll("tbody tr");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    rows.forEach(function (row) {

        const studentID = row.cells[1].textContent.toLowerCase();

        const name = row.cells[2].textContent.toLowerCase();

        const course = row.cells[3].textContent.toLowerCase();

        const year = row.cells[4].textContent.toLowerCase();

        const room = row.cells[5].textContent.toLowerCase();

        if (

            studentID.includes(value) ||

            name.includes(value) ||

            course.includes(value) ||

            year.includes(value) ||

            room.includes(value)

        ) {

            row.style.display = "";

        }

        else {

            row.style.display = "none";

        }

    });

});