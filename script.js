
// Images used in the home page slideshow
const images = [
    "images/WhatsApp Image 2026-12-01 at 18.46.30.jpeg",
    "images/WhatsApp Image 2026-12-01 at 18.46.31.jpeg",
    "images/WhatsApp Image 2026-12-01 at 19.52.16.jpeg"
];

let currentImage = 0;
function nextImage() {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    document.getElementById("slideshow").src = images[currentImage];
}

// Display the previous image
function previousImage() {
    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    document.getElementById("slideshow").src = images[currentImage];
}

function showMessage(event) {
    event.preventDefault();

    document.getElementById("form-message").innerHTML =
        "Thank you! Your message has been received.";

    event.target.reset();
}
