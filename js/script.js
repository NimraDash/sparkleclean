// SparkleClean - Simple Contact Form Validation

document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var name = document.getElementById("name");
            var email = document.getElementById("email");
            var message = document.getElementById("message");
            var successMsg = document.getElementById("successMsg");
            var isValid = true;

            // Reset
            name.classList.remove("is-invalid", "is-valid");
            email.classList.remove("is-invalid", "is-valid");
            message.classList.remove("is-invalid", "is-valid");

            // Validate name - not empty
            if (name.value.trim() === "") {
                name.classList.add("is-invalid");
                isValid = false;
            } else {
                name.classList.add("is-valid");
            }

            // Validate email - simple check for @ and .
            var emailValue = email.value.trim();
            if (emailValue === "" || emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1) {
                email.classList.add("is-invalid");
                isValid = false;
            } else {
                email.classList.add("is-valid");
            }

            // Validate message - not empty
            if (message.value.trim() === "") {
                message.classList.add("is-invalid");
                isValid = false;
            } else {
                message.classList.add("is-valid");
            }

            // If all valid, show success and reset
            if (isValid) {
                successMsg.classList.remove("d-none");
                form.reset();
                name.classList.remove("is-valid");
                email.classList.remove("is-valid");
                message.classList.remove("is-valid");

                // Hide success after 4 seconds
                setTimeout(function () {
                    successMsg.classList.add("d-none");
                }, 4000);
            }
        });
    }
});