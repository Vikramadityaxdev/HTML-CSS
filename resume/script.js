// Welcome Message

window.onload = function () {

    setTimeout(function () {

        alert("🚀 Welcome to ADI VISUALS Portfolio Website");

    }, 500);

};


// Contact Form Button

function sendMessage() {

    alert("✅ Thank You For Contacting ADI VISUALS!");

}


// Dynamic Greeting

let currentHour = new Date().getHours();

let greeting = "";

if (currentHour < 12) {

    greeting = "☀️ Good Morning";

}

else if (currentHour < 18) {

    greeting = "🌤 Good Afternoon";

}

else {

    greeting = "🌙 Good Evening";

}

console.log(greeting + " Aditya!");


// Portfolio Console Message

console.log("ADI VISUALS Portfolio Loaded Successfully 🚀");


// Navbar Hover Sound Placeholder

function websiteLoaded() {

    console.log("Website Running Perfectly");

}

websiteLoaded();