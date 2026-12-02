// Display current year in footer
document.querySelector("footer p").textContent =
    "© " + new Date().getFullYear() +
    " Nishanthini B. All Rights Reserved.";

// Welcome message
console.log("Welcome to Nishanthini's Portfolio!");

// Show message when website loads
window.addEventListener("load", function() {
    alert("Welcome to my Personal Portfolio Website!");
});