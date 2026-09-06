document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // Show / Hide Password
    // ==========================

    const toggleButtons = document.querySelectorAll(".toggle-password");

    toggleButtons.forEach(button => {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                this.dataset.target
            );

            if (input.type === "password") {

                input.type = "text";

                this.classList.remove("fa-eye");

                this.classList.add("fa-eye-slash");

            } else {

                input.type = "password";

                this.classList.remove("fa-eye-slash");

                this.classList.add("fa-eye");

            }

        });

    });

    // ==========================
// Live Password Match Check
// ==========================

const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

const matchMessage = document.createElement("div");
matchMessage.className = "password-match-message";

confirmPassword.parentElement.parentElement.appendChild(matchMessage);

function checkPasswordMatch() {

    if (confirmPassword.value === "") {

        matchMessage.textContent = "";
        return;

    }

    if (newPassword.value === confirmPassword.value) {

        matchMessage.innerHTML = "✔ Passwords match";
        matchMessage.style.color = "#16a34a";

    } else {

        matchMessage.innerHTML = "✖ Passwords do not match";
        matchMessage.style.color = "#dc2626";

    }

}

newPassword.addEventListener("input", checkPasswordMatch);
confirmPassword.addEventListener("input", checkPasswordMatch);


    // ==========================
    // Password Match Validation
    // ==========================

    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {

        const newPassword =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (newPassword !== confirmPassword) {

            e.preventDefault();

            alert(
                "New Password and Confirm Password do not match."
            );

        }

    });


    // ==========================
    // Button Hover Animation
    // ==========================

    const button = document.querySelector(".save-btn");

    button.addEventListener("mouseenter", function () {

        this.style.transform = "scale(1.03)";

    });

    button.addEventListener("mouseleave", function () {

        this.style.transform = "scale(1)";

    });


    // ==========================
    // Card Fade Animation
    // ==========================

    const card = document.querySelector(".password-card");

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    setTimeout(() => {

        card.style.transition = "all .5s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, 100);

});