
$(document).ready(function() {

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#result").html(
                "<p style='color:red;'>Please fill all the fields.</p>"
            );
            return;
        }

       $("#result").html(
    "<h3>Thank You, " +
    $("<div>").text(name).html() +
    "!</h3>" +
    "<p>Your message has been submitted successfully.</p>" +
    "<p>Website: <a href='https://bhagya2544.github.io/resume_website/'>https://bhagya2544.github.io/resume_website/</a></p>"
);

        $("#contactForm")[0].reset();

    });

});
