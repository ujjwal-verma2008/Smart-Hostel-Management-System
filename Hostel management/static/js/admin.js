console.log("Admin Dashboard Loaded");

// Card Animation

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-8px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});

// Welcome Message

window.onload=()=>{

console.log("Welcome Admin");

};