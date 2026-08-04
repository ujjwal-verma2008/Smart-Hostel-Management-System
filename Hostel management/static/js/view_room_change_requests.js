document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // Live Search
    // ==========================

    const searchInput =
        document.getElementById("searchInput");

    const tableRows =
        document.querySelectorAll("#requestTable tbody tr");

    searchInput.addEventListener("keyup", function () {

        const value =
            this.value.toLowerCase();

        tableRows.forEach(row => {

            const text =
                row.innerText.toLowerCase();

            if(text.includes(value)){

                row.style.display="";

            }

            else{

                row.style.display="none";

            }

        });

    });

    // ==========================
    // Approve Confirmation
    // ==========================

    const approveButtons =
        document.querySelectorAll(".approve-btn");

    approveButtons.forEach(button=>{

        button.addEventListener("click",function(e){

            const confirmApprove =
                confirm("Are you sure you want to approve this room change request?");

            if(!confirmApprove){

                e.preventDefault();

            }

        });

    });

    // ==========================
    // Reject Confirmation
    // ==========================

    const rejectButtons =
        document.querySelectorAll(".reject-btn");

    rejectButtons.forEach(button=>{

        button.addEventListener("click",function(e){

            const confirmReject =
                confirm("Are you sure you want to reject this room change request?");

            if(!confirmReject){

                e.preventDefault();

            }

        });

    });

    // ==========================
    // Auto Hide Flash Messages
    // ==========================

    const flashMessages =
        document.querySelectorAll(".flash");

    flashMessages.forEach(message=>{

        setTimeout(()=>{

            message.style.transition=".5s";

            message.style.opacity="0";

            setTimeout(()=>{

                message.remove();

            },500);

        },4000);

    });

});