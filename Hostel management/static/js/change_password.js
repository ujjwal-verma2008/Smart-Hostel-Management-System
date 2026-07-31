// ===============================
// Change Password JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("changePasswordForm");

    const currentPassword = document.getElementById("current_password");
    const newPassword = document.getElementById("new_password");
    const confirmPassword = document.getElementById("confirm_password");

    form.addEventListener("submit", function(event){

        // Current Password
        if(currentPassword.value.trim() === ""){

            alert("Please enter your current password.");

            currentPassword.focus();

            event.preventDefault();

            return;

        }

        // New Password
        if(newPassword.value.trim() === ""){

            alert("Please enter a new password.");

            newPassword.focus();

            event.preventDefault();

            return;

        }

        // Minimum Length
        if(newPassword.value.length < 8){

            alert("New password must be at least 8 characters long.");

            newPassword.focus();

            event.preventDefault();

            return;

        }

        // Confirm Password
        if(confirmPassword.value.trim() === ""){

            alert("Please confirm your new password.");

            confirmPassword.focus();

            event.preventDefault();

            return;

        }

        // Password Match
        if(newPassword.value !== confirmPassword.value){

            alert("New Password and Confirm Password do not match.");

            confirmPassword.focus();

            event.preventDefault();

            return;

        }

        // Same Password Check
        if(currentPassword.value === newPassword.value){

            alert("New password must be different from the current password.");

            newPassword.focus();

            event.preventDefault();

            return;

        }

        // Confirmation
        const confirmUpdate = confirm(
            "Are you sure you want to change your password?"
        );

        if(!confirmUpdate){

            event.preventDefault();

            return;

        }

    });

});