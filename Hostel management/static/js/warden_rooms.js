document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const tableRows = document.querySelectorAll("#roomTable tbody tr");

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        tableRows.forEach(function (row) {

            const roomNo = row.cells[0].innerText.toLowerCase();

            if (roomNo.includes(value)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

});