// =======================================
// Student Details Page
// =======================================

// Back Button Confirmation (Optional)

const backBtn = document.querySelector(".back-btn");

if (backBtn) {

    backBtn.addEventListener("click", function () {

        console.log("Returning to Warden Students Page...");

    });

}


// =======================================
// Smooth Card Hover Animation
// =======================================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-5px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// =======================================
// Profile Image Preview
// =======================================

const profilePhoto = document.querySelector(".profile-photo");

if (profilePhoto) {

    profilePhoto.addEventListener("click", function () {

        window.open(this.src, "_blank");

    });

}


// =======================================
// Page Loaded
// =======================================

window.addEventListener("load", () => {

    console.log("Student Details Loaded Successfully.");

});