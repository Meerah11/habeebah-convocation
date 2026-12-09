
// Get the envelope from our HTML
// Listen for a click on the envelope
// Add the open class to the envelope
//const envelope = document.getElementById("envelope");
//envelope.addEventListener("click", function() {
  //  envelope.classList.add("open");

//});

// GET OUR ELEMENTS
const envelope = document.getElementById("envelope");
const welcomeMessage = document.getElementById("welcomeMessage");

// WHEN THE ENVELOPE IS CLICKED
envelope.addEventListener("click", function() {

    // OPEN THE ENVELOPE
    envelope.classList.add("open");

    // WAIT FOR THE LETTER TO SLIDE OUT
    setTimeout(function() {

        // SHOW THE CONGRATULATORY MESSAGE
        welcomeMessage.classList.add("show");

        // AUTOMATICALLY SCROLL DOWN
        setTimeout(function() {

            welcomeMessage.scrollIntoView({
                behavior: "smooth"
            });

        }, 500);

    }, 1200);

});