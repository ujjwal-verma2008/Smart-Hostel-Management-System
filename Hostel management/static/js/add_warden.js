document.addEventListener("DOMContentLoaded", () => {

    const hostelType = document.getElementById("hostel_type");
    const hostelName = document.getElementById("hostel_name");
    const form = document.querySelector("form");

    // ===========================
    // Dynamic Hostel Dropdown
    // ===========================

    hostelType.addEventListener("change", function () {

        const type = this.value;

        hostelName.innerHTML =
            '<option value="">Loading...</option>';

        if (type === "") {

            hostelName.innerHTML =
                '<option value="">Select Hostel</option>';

            return;
        }

        fetch(`/get_hostels/${encodeURIComponent(type)}`)

            .then(response => response.json())

            .then(data => {

                hostelName.innerHTML =
                    '<option value="">Select Hostel</option>';

                if (data.length === 0) {

                    hostelName.innerHTML =
                        '<option value="">No Hostel Found</option>';

                    return;
                }

                data.forEach(hostel => {

                    const option = document.createElement("option");

                    option.value = hostel.hostel_name;

                    option.textContent = hostel.hostel_name;

                    hostelName.appendChild(option);

                });

            })

            .catch(error => {

                console.error(error);

                hostelName.innerHTML =
                    '<option value="">Error Loading</option>';

            });

    });

    // ===========================
    // Form Validation
    // ===========================

    form.addEventListener("submit", function (e) {

        const name = document.querySelector("[name='name']");
        const username = document.querySelector("[name='username']");
        const email = document.querySelector("[name='email']");
        const mobile = document.querySelector("[name='mobile']");
        const password = document.getElementById("password");
        const confirm = document.getElementById("confirm_password");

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

            alert("Select Hostel Type.");

            hostelType.focus();

            e.preventDefault();

            return;
        }

        if (hostelName.value === "") {

            alert("Select Hostel Name.");

            hostelName.focus();

            e.preventDefault();

            return;
        }

        if (password.value.length < 8) {

            alert("Password must be at least 8 characters.");

            password.focus();

            e.preventDefault();

            return;
        }

        if (password.value !== confirm.value) {

            alert("Passwords do not match.");

            confirm.focus();

            e.preventDefault();

            return;
        }

        const button = document.querySelector(".save-btn");

        button.disabled = true;

        button.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Adding Warden...';

    });

});