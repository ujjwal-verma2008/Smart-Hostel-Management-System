/* ===========================================
   DOM Loaded
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // Elements
    // ==========================================

    const form = document.querySelector("form");

    const remark = document.querySelector(
        "textarea[name='warden_remark']"
    );

    const buttons = document.querySelectorAll(
        ".button-group button"
    );

    // ==========================================
    // Button Click
    // ==========================================

    buttons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            const status = button.value;

            // ----------------------------------
            // Validate Remark
            // ----------------------------------

            if (remark.value.trim() === "") {

                alert(
                    "Please enter a warden remark."
                );

                remark.focus();

                event.preventDefault();

                return;

            }

            // ----------------------------------
            // Confirmation
            // ----------------------------------

            let message = "";

            if (status === "Resolved") {

                message =
                    "Are you sure you want to mark this complaint as Resolved?";

            }

            else if (status === "Rejected") {

                message =
                    "Are you sure you want to Reject this complaint?";

            }

            else {

                message =
                    "Move this complaint to In Progress?";

            }

            if (!confirm(message)) {

                event.preventDefault();

                return;

            }

        });

    });

    // ==========================================
    // Auto Hide Flash Messages
    // ==========================================

    const alerts = document.querySelectorAll(".alert");

    alerts.forEach(function (alert) {

        setTimeout(function () {

            alert.style.transition = ".5s";

            alert.style.opacity = "0";

            alert.style.transform = "translateY(-10px)";

            setTimeout(function () {

                alert.remove();

            }, 500);

        }, 3000);

    });

});