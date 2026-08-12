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