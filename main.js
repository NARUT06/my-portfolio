// ----------------------------
// Select all important elements by ID or class
// ----------------------------
let stars = document.getElementById("star");       // Background stars image
let moons = document.getElementById("moon");       // Moon image
let mountains3 = document.getElementById("mountains3"); // Mid-ground mountain layer
let mountains4 = document.getElementById("mountains4"); // Foreground mountain layer
let river = document.getElementById("river");      // River image
let boat = document.getElementById("boat");        // Boat image
let naruto = document.querySelector(".naruto");    // Main title text (e.g. your name)

// ----------------------------
// Handle scroll event for Parallax Effect
// ----------------------------
window.onscroll = function () {
    let value = scrollY; // Get the current scroll position

    // Move background elements at different speeds to create depth
    stars.style.left = value + "px";          // Stars move slightly horizontally
    moons.style.top = value * 4 + "px";       // Moon moves faster vertically
    mountains3.style.top = value * 2 + "px";  // Middle mountain layer
    mountains4.style.top = value * 1.5 + "px"; // Front mountain layer
    river.style.top = value + "px";           // River moves down
    boat.style.top = value + "px";            // Boat follows river movement
    boat.style.left = value * 3 + "px";       // Boat moves sideways as we scroll

    // Increase text size as user scrolls down
    naruto.style.fontSize = value + "px";

    // Limit font size after a certain scroll value
    if (scrollY >= 65) {
        naruto.style.fontSize = 65 + "px";  // Cap size to 65px
        naruto.style.position = 'fixed';    // Keep the text fixed while scrolling

        // Hide text when scrolling too far
        if(scrollY >= 478){
            naruto.style.display = 'none';
        } else {
            naruto.style.display = 'block';
        }

        // Change background color dynamically with scroll depth
        if(scrollY >= 157){
            document.querySelector('.main').style.background = 
                'linear-gradient(#376281,#10001f)';
        } else {
            document.querySelector('.main').style.background = 
                'linear-gradient(#200016, #10001f)';
        }
    }
}
