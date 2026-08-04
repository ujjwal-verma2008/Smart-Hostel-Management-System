/* ===========================================
   DOM Loaded
=========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // Elements
    // ==========================================

    const form = document.querySelector("form");

    const title = document.querySelector(
        "input[name='title']"
    );

    const description = document.querySelector(
        "textarea[name='description']"
    );

    const submitBtn = document.querySelector(
        ".submit-btn"
    );

    // ==========================================
    // Character Counter
    // ==========================================

    const counter = document.createElement("small");

    counter.style.display = "block";
    counter.style.marginTop = "8px";
    counter.style.color = "#64748b";

    description.parentNode.appendChild(counter);

    function updateCounter() {

        counter.innerHTML =
            description.value.length +
            " / 500 Characters";

    }

    updateCounter();

    description.addEventListener(
        "input",
        updateCounter
    );

    // ==========================================
    // Form Validation
    // ==========================================

    form.addEventListener("submit", function (e) {

        if (title.value.trim().length < 5) {

            alert(
                "Complaint title must contain at least 5 characters."
            );

            title.focus();

            e.preventDefault();

            return;

        }

        if (description.value.trim().length < 15) {

            alert(
                "Please enter a detailed complaint."
            );

            description.focus();

            e.preventDefault();

            return;

        }

        // ======================================
        // Loading Button
        // ======================================

        submitBtn.disabled = true;

        submitBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

    });

    // ==========================================
    // Auto Hide Flash Messages
    // ==========================================

    const alerts = document.querySelectorAll(".alert");

    alerts.forEach(function (alert) {

        setTimeout(function () {

            alert.style.transition = "0.5s";

            alert.style.opacity = "0";

            setTimeout(function () {

                alert.remove();

            }, 500);

        }, 3000);

    });

});