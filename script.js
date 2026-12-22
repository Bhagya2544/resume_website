$(document).ready(function() {

    // Contact form submission
    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        $("#result").html(
            "<h3>Thank You, " + $("<div>").text(name).html() +
            "!</h3><p>Your message has been received.</p>"
        );

        $("#contactForm")[0].reset();
    });

});
