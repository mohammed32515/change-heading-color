// Get the elements we need from the page
var heading = document.getElementById("heading");
var form = document.getElementById("colorForm");
var colorInput = document.getElementById("colorInput");
var message = document.getElementById("message");

// Run this function when the user submits the form
function changeColor(event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Read the color the user typed
    var color = colorInput.value.trim();

    // Check that the user entered something
    if (color === "") {
        message.textContent = "Please enter a color.";
        return;
    }

    // Check that the entry is a valid CSS color (e.g. red, #ff0000, rgb(0,0,255))
    if (!CSS.supports("color", color)) {
        message.textContent = "\"" + color + "\" is not a valid color. Try again.";
        return;
    }

    // Change the text color of the heading
    heading.style.color = color;
    message.textContent = "The heading color is now " + color + ".";
}

form.addEventListener("submit", changeColor);
