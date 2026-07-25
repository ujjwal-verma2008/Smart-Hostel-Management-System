/* ===========================================
   SMART HOSTEL MANAGEMENT SYSTEM
   LOGIN PAGE
=========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ============================
       SHOW / HIDE PASSWORD
    ============================ */

    const password = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {

            password.type = "text";
            togglePassword.innerHTML = "🙈";

        }

        else {

            password.type = "password";
            togglePassword.innerHTML = "👁";

        }

    });


    /* ============================
       INPUT FOCUS EFFECT
    ============================ */

    const inputs = document.querySelectorAll("input");

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.style.borderColor = "#0d6efd";

        });

        input.addEventListener("blur", () => {

            input.style.borderColor = "#ccc";

        });

    });


    /* ============================
       LOGIN BUTTON ANIMATION
    ============================ */

    const loginBtn = document.querySelector(".login-btn");

    loginBtn.addEventListener("mouseenter", () => {

        loginBtn.style.transform = "scale(1.03)";

    });

    loginBtn.addEventListener("mouseleave", () => {

        loginBtn.style.transform = "scale(1)";

    });


    /* ============================
       FORM VALIDATION
    ============================ */

    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {

        const username = document.querySelector("input[name='username']").value.trim();

        const passwordValue = document.querySelector("input[name='password']").value.trim();

        if (username === "" || passwordValue === "") {

            event.preventDefault();

            alert("Please enter both Username and Password.");

            return;

        }

        console.log("Login request sent to Flask backend...");

    });

});