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

    // Safety Check

    if (!form || !title || !description || !submitBtn) {

        return;

    }

    // ==========================================
    // Character Counter
    // ==========================================

    const counter = document.createElement("small");

    counter.classList.add("char-counter");

    description.parentNode.appendChild(counter);

    function updateCounter() {

        counter.textContent =
            `${description.value.length} / 500 Characters`;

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

        const titleText = title.value.trim();

        const descriptionText = description.value.trim();

        if (titleText.length < 5) {

            e.preventDefault();

            alert(
                "Complaint title must contain at least 5 characters."
            );

            title.focus();

            return;

        }

        if (descriptionText.length < 15) {

            e.preventDefault();

            alert(
                "Please enter a detailed complaint (minimum 15 characters)."
            );

            description.focus();

            return;

        }

        // ======================================
        // Prevent Double Submit
        // ======================================

        submitBtn.disabled = true;

        submitBtn.innerHTML =
            '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';

    });

    // ==========================================
    // Auto Hide Flash Messages
    // ==========================================

    const alerts = document.querySelectorAll(".alert");

    alerts.forEach(function (alertBox) {

        setTimeout(function () {

            alertBox.style.opacity = "0";

            alertBox.style.transform = "translateY(-10px)";

            setTimeout(function () {

                alertBox.remove();

            }, 500);

        }, 3000);

    });

});