document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const username = document.querySelector('input[name="username"]');
    const password = document.querySelector('input[name="password"]');
    const button = document.querySelector("button");

    form.addEventListener("submit", function (event) {

        if (username.value.trim() === "") {
            alert("Please enter your username.");
            username.focus();
            event.preventDefault();
            return;
        }

        if (password.value.trim() === "") {
            alert("Please enter your password.");
            password.focus();
            event.preventDefault();
            return;
        }

        if (password.value.length < 8) {
            alert("Password must be at least 8 characters long.");
            password.focus();
            event.preventDefault();
            return;
        }

        button.disabled = true;
        button.innerHTML = `
            <i class="fa-solid fa-spinner fa-spin"></i>
            Logging in...
        `;
    });

});