/* ==========================================
   SMART HOSTEL MANAGEMENT SYSTEM
   WARDEN LOGIN - PRODUCTION VERSION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // ELEMENTS
    // ==========================================

    const form = document.querySelector("form");

    const username = document.getElementById("username");

    const password = document.getElementById("password");

    const togglePassword = document.getElementById("togglePassword");

    const loginButton = document.querySelector(".login-btn");

    // ==========================================
    // SHOW / HIDE PASSWORD
    // ==========================================

    if (togglePassword && password) {

        togglePassword.addEventListener("click", () => {

            const icon = togglePassword.querySelector("i");

            if (password.type === "password") {

                password.type = "text";

                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");

            }

            else {

                password.type = "password";

                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");

            }

        });

    }

    // ==========================================
    // FORM VALIDATION
    // ==========================================

    if (form) {

        form.addEventListener("submit", (event) => {

            const usernameValue = username.value.trim();

            const passwordValue = password.value.trim();

            if (usernameValue === "") {

                event.preventDefault();

                alert("Please enter your username.");

                username.focus();

                return;

            }

            if (usernameValue.length < 3) {

                event.preventDefault();

                alert("Username must contain at least 3 characters.");

                username.focus();

                return;

            }

            if (passwordValue === "") {

                event.preventDefault();

                alert("Please enter your password.");

                password.focus();

                return;

            }

            if (passwordValue.length < 8) {

                event.preventDefault();

                alert("Password must be at least 8 characters long.");

                password.focus();

                return;

            }

            // Prevent Multiple Clicks

            if (loginButton) {

                loginButton.disabled = true;

                loginButton.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    Logging in...
                `;

            }

        });

    }

    // ==========================================
    // AUTO HIDE FLASH MESSAGES
    // ==========================================

    const flashMessages = document.querySelectorAll(".flash");

    flashMessages.forEach((message) => {

        setTimeout(() => {

            message.style.transition = "opacity 0.5s ease";

            message.style.opacity = "0";

            setTimeout(() => {

                message.remove();

            }, 500);

        }, 4000);

    });

});