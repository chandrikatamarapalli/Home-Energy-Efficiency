document.addEventListener("DOMContentLoaded", function () {
    emailjs.init("YOUR_PUBLIC_API_KEY"); // Replace with your EmailJS Public Key

    document.getElementById("contactForm").addEventListener("submit", function (event) {
        event.preventDefault();

        // Collect form data
        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;

        // Send email via EmailJS
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
            from_name: name,
            from_email: email,
            message: message
        })
            .then(function (response) {
                document.getElementById("statusMessage").innerText = "✅ Message Sent Successfully!";
                document.getElementById("contactForm").reset();
            }, function (error) {
                document.getElementById("statusMessage").innerText = "❌ Error Sending Message. Try Again!";
            });
    });
});
