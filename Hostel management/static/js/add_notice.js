// ===============================
// Add Notice JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const title = document.querySelector('input[name="title"]');
    const description = document.querySelector('textarea[name="description"]');

    form.addEventListener("submit", function (e) {

        if (title.value.trim() === "") {

            alert("Please enter notice title.");

            title.focus();

            e.preventDefault();

            return;
        }

        if (description.value.trim() === "") {

            alert("Please enter notice description.");

            description.focus();

            e.preventDefault();

            return;
        }

        if (description.value.trim().length < 10) {

            alert("Notice description should contain at least 10 characters.");

            description.focus();

            e.preventDefault();

            return;
        }

        const confirmNotice = confirm("Do you want to publish this notice?");

        if (!confirmNotice) {

            e.preventDefault();

            return;
        }

    });

});