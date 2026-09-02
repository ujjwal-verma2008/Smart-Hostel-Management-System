// ==========================================
// Student Change Password
// Production Version
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("changePasswordForm");

    const currentPassword = document.getElementById("current_password");
    const newPassword = document.getElementById("new_password");
    const confirmPassword = document.getElementById("confirm_password");

    const passwordMessage = document.getElementById("passwordMessage");

    // ==========================================
    // Show / Hide Password
    // ==========================================

    document.querySelectorAll(".toggle-password").forEach(button => {

        button.addEventListener("click", () => {

            const input = document.getElementById(
                button.dataset.target
            );

            const icon = button.querySelector("i");

            if (input.type === "password") {

                input.type = "text";

                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");

            } else {

                input.type = "password";

                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");

            }

        });

    });

    // ==========================================
    // Password Match Validation
    // ==========================================

    function validatePasswords() {

        if (confirmPassword.value === "") {

            passwordMessage.textContent = "";
            passwordMessage.className = "";

            return true;
        }

        if (newPassword.value === confirmPassword.value) {

            passwordMessage.textContent = "✓ Passwords match";
            passwordMessage.className = "success";

            return true;
        }

        passwordMessage.textContent = "✗ Passwords do not match";
        passwordMessage.className = "error";

        return false;
    }

    newPassword.addEventListener(
        "input",
        validatePasswords
    );

    confirmPassword.addEventListener(
        "input",
        validatePasswords
    );

    // ==========================================
    // Form Validation
    // ==========================================

    form.addEventListener("submit", function (event) {

        // Empty Fields

        if (
            currentPassword.value.trim() === "" ||
            newPassword.value.trim() === "" ||
            confirmPassword.value.trim() === ""
        ) {

            event.preventDefault();

            alert("Please fill all required fields.");

            return;
        
        }

        // Password Length

        if (newPassword.value.length < 8) {

            event.preventDefault();

            alert("Password must be at least 8 characters long.");

            return;
        
        }

        // Password Match

        
        
        if (!validatePasswords()) {

            event.preventDefault();

        
        alert("New Password and Confirm Password do not match.");

            return;
        
        }

        // Same Password

        if (currentPassword.value === newPassword.value) {

            event.preventDefault();

            alert("New password cannot be the same as the current password.");

            return;
        
        }

        // Confirmation

        const confirmUpdate = confirm(
            "Are you sure you want to change your password?"
        );

        if (!confirmUpdate) {

            event.preventDefault();
        
        }
    
    });

});