// ======================================
// Smart Hostel Management System
// add_student.js
// ======================================

// -------------------------------
// Hostel Lists
// -------------------------------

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

// -------------------------------
// Dynamic Hostel Dropdown
// -------------------------------

const hostelType = document.getElementById("hostelType");
const hostelName = document.getElementById("hostelName");

if (hostelType && hostelName) {

    hostelType.addEventListener("change", function () {

        hostelName.innerHTML =
            '<option value="">Select Hostel Name</option>';

        let hostels = [];

        if (this.value === "boys") {
            hostels = boysHostels;
        }

        else if (this.value === "girls") {
            hostels = girlsHostels;
        }

        hostels.forEach(function (hostel) {

            const option = document.createElement("option");

            option.value = hostel;

            option.textContent = hostel;

            hostelName.appendChild(option);

        });

    });

}

// ======================================
// Password Show / Hide
// ======================================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

if (password && togglePassword) {

    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {

            password.type = "text";

            this.classList.remove("fa-eye");

            this.classList.add("fa-eye-slash");

        }

        else {

            password.type = "password";

            this.classList.remove("fa-eye-slash");

            this.classList.add("fa-eye");

        }

    });

}

// ======================================
// Student Photo Preview
// ======================================

const photoInput = document.querySelector('input[name="photo"]');

if (photoInput) {

    photoInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            alert("Please select an image file.");

            this.value = "";

            return;

        }

        let preview = document.getElementById("photoPreview");

        if (!preview) {

            preview = document.createElement("img");

            preview.id = "photoPreview";

            preview.style.width = "150px";
            preview.style.height = "150px";
            preview.style.objectFit = "cover";
            preview.style.marginTop = "15px";
            preview.style.borderRadius = "12px";
            preview.style.border = "3px solid #2563eb";

            this.parentElement.appendChild(preview);

        }

        preview.src = URL.createObjectURL(file);

    });

}

// ======================================
// Form Validation
// ======================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (event) {

        const studentID =
            document.querySelector('input[name="student_id"]').value.trim();

        const mobile =
            document.querySelector('input[name="mobile"]').value.trim();

        const parentMobile =
            document.querySelector('input[name="parent_mobile"]').value.trim();

        if (studentID.length < 5) {

            alert("Student ID must contain at least 5 characters.");

            event.preventDefault();

            return;

        }

        if (!/^[0-9]{10}$/.test(mobile)) {

            alert("Enter a valid 10-digit mobile number.");

            event.preventDefault();

            return;

        }

        if (!/^[0-9]{10}$/.test(parentMobile)) {

            alert("Enter a valid parent mobile number.");

            event.preventDefault();

            return;

        }

    });

}

// ======================================
// Reset Confirmation
// ======================================

const resetButton = document.querySelector(".reset-btn");

if (resetButton) {

    resetButton.addEventListener("click", function (event) {

        const answer = confirm(
            "Are you sure you want to reset all fields?"
        );

        if (!answer) {

            event.preventDefault();

        }

    });

}

// ======================================
// Page Animation
// ======================================

window.addEventListener("load", function () {

    document.body.style.opacity = "0";

    setTimeout(function () {

        document.body.style.transition = "opacity 0.5s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// ======================================
// Console Message
// ======================================

console.log("✅ Smart Hostel Management System Loaded Successfully");