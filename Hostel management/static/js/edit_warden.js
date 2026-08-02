document.addEventListener("DOMContentLoaded", () => {

    const hostelType = document.getElementById("hostel_type");
    const hostelName = document.getElementById("hostel_name");
    const form = document.querySelector("form");

    // ===========================
    // Load Hostel Names
    // ===========================

    function loadHostels(selectedHostel = "") {

        const type = hostelType.value;

        hostelName.innerHTML =
            '<option value="">Loading...</option>';

        fetch(`/get_hostels/${encodeURIComponent(type)}`)

            .then(response => response.json())

            .then(data => {

                hostelName.innerHTML = "";

                data.forEach(hostel => {

                    const option = document.createElement("option");

                    option.value = hostel.hostel_name;
                    option.textContent = hostel.hostel_name;

                    if (hostel.hostel_name === selectedHostel) {

                        option.selected = true;

                    }

                    hostelName.appendChild(option);

                });

            })

            .catch(error => {

                console.error(error);

                hostelName.innerHTML =
                    '<option value="">Unable to Load</option>';

            });

    }

    // ===========================
    // Page Load
    // ===========================

    loadHostels(hostelName.value);

    // ===========================
    // Hostel Type Change
    // ===========================

    hostelType.addEventListener("change", function () {

        loadHostels();

    });

    // ===========================
    // Form Validation
    // ===========================

    form.addEventListener("submit", function (e) {

        const name =
            document.querySelector("[name='name']");

        const username =
            document.querySelector("[name='username']");

        const email =
            document.querySelector("[name='email']");

        const mobile =
            document.querySelector("[name='mobile']");

        if (name.value.trim() === "") {

            alert("Please enter full name.");

            name.focus();

            e.preventDefault();

            return;

        }

        if (username.value.trim().length < 4) {

            alert("Username must contain at least 4 characters.");

            username.focus();

            e.preventDefault();

            return;

        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value)) {

            alert("Enter a valid email address.");

            email.focus();

            e.preventDefault();

            return;

        }

        const mobileRegex =
            /^[6-9]\d{9}$/;

        if (!mobileRegex.test(mobile.value)) {

            alert("Enter a valid 10-digit mobile number.");

            mobile.focus();

            e.preventDefault();

            return;

        }

        if (hostelType.value === "") {

            alert("Please select hostel type.");

            hostelType.focus();

            e.preventDefault();

            return;

        }

        if (hostelName.value === "") {

            alert("Please select hostel name.");

            hostelName.focus();

            e.preventDefault();

            return;

        }

        const button =
            document.querySelector(".update-btn");

        button.disabled = true;

        button.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Updating...';

    });

});