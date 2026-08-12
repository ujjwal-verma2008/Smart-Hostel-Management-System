// ===============================
// Room Request Details JS
// ===============================

// Approve Confirmation
const approveBtn = document.querySelector(".approve");

if (approveBtn) {
    approveBtn.addEventListener("click", function (e) {

        if (!confirm("Are you sure you want to approve this room change request?")) {
            e.preventDefault();
        }
    });
}

// Reject Confirmation
const rejectBtn = document.querySelector(".reject");

if (rejectBtn) {
    rejectBtn.addEventListener("click", function (e) {

        if (!confirm("Are you sure you want to reject this room change request?")) {
            e.preventDefault();
        }
    });
}