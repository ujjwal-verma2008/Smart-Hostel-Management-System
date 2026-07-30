// =========================================
// Student Login JavaScript
// Smart Hostel Management System
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // Elements
    // =====================================

    const password =
        document.getElementById("password");

    const togglePassword =
        document.getElementById("togglePassword");

    const loginButton =
        document.querySelector(".login-btn");

    const form =
        document.querySelector("form");

    // =====================================
    // Show / Hide Password
    // =====================================

    togglePassword.addEventListener("click", function () {

        if (password.type === "password") {

            password.type = "text";

            this.innerHTML =
                '<i class="fa-solid fa-eye-slash"></i>';

        }

        else {

            password.type = "password";

            this.innerHTML =
                '<i class="fa-solid fa-eye"></i>';

        }

    });

    // =====================================
    // Login Button Animation
    // =====================================

    form.addEventListener("submit", function () {

        loginButton.disabled = true;

        loginButton.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Logging In...';

    });

    // =====================================
    // Input Focus Effect
    // =====================================

    const inputs =
        document.querySelectorAll("input");

    inputs.forEach(function (input) {

        input.addEventListener("focus", function () {

            this.parentElement.style.transform =
                "scale(1.02)";

        });

        input.addEventListener("blur", function () {

            this.parentElement.style.transform =
                "scale(1)";

        });

    });

    // =====================================
    // Enter Key Login
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            form.requestSubmit();

        }

    });

    // =====================================
    // Welcome Message
    // =====================================

    console.log(
        "🎓 Student Login Loaded Successfully"
    );

});