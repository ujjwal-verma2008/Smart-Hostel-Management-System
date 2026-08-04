document.addEventListener("DOMContentLoaded", () => {

    const hostelSelect = document.getElementById("requested_hostel");
    const roomSelect = document.getElementById("requested_room");
    const form = document.querySelector("form");

    // ===========================
    // Load Rooms
    // ===========================

    hostelSelect.addEventListener("change", function () {

        const hostel = this.value;

        roomSelect.innerHTML =
            '<option value="">Loading...</option>';

        fetch(`/get_rooms/${encodeURIComponent(hostel)}`)

            .then(response => response.json())

            .then(data => {

                roomSelect.innerHTML =
                    '<option value="">Select Room</option>';

                data.forEach(room => {

                    const option =
                        document.createElement("option");

                    option.value = room.room_no;
                    option.textContent =
                        room.room_no;

                    roomSelect.appendChild(option);

                });

            })

            .catch(error => {

                console.error(error);

                roomSelect.innerHTML =
                    '<option value="">Unable to Load</option>';

            });

    });

    // ===========================
    // Form Validation
    // ===========================

    form.addEventListener("submit", function (e) {

        const hostel =
            hostelSelect.value;

        const room =
            roomSelect.value;

        const reason =
            document.getElementById("reason");

        if (hostel === "") {

            alert("Please select requested hostel.");

            hostelSelect.focus();

            e.preventDefault();

            return;

        }

        if (room === "") {

            alert("Please select requested room.");

            roomSelect.focus();

            e.preventDefault();

            return;

        }

        if (reason.value.trim().length < 10) {

            alert("Reason should contain at least 10 characters.");

            reason.focus();

            e.preventDefault();

            return;

        }

        const button =
            document.querySelector(".submit-btn");

        button.disabled = true;

        button.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

    });

});