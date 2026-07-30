// ===============================
// Edit Notice JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const title = document.querySelector('input[name="title"]');
    const description = document.querySelector('textarea[name="description"]');

    // ===============================
    // Form Validation
    // ===============================

    form.addEventListener("submit", function (event) {

        if (title.value.trim() === "") {

            alert("Please enter notice title.");

            title.focus();

            event.preventDefault();

            return;

        }

        if (description.value.trim() === "") {

            alert("Please enter notice description.");

            description.focus();

            event.preventDefault();

            return;

        }

        if (description.value.trim().length < 10) {

            alert("Notice description must contain at least 10 characters.");

            description.focus();

            event.preventDefault();

            return;

        }

        const confirmUpdate = confirm(
            "Are you sure you want to update this notice?"
        );

        if (!confirmUpdate) {

            event.preventDefault();

            return;

        }

    });

    // ===============================
    // Input Focus Effect
    // ===============================

    const inputs = document.querySelectorAll("input, textarea");

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.style.transition = "0.3s";

            input.style.transform = "scale(1.02)";

        });

        input.addEventListener("blur", () => {

            input.style.transform = "scale(1)";

        });

    });

});