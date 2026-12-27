/* =========================================
   SAVANNAH TABLE
   CONTACT FORM FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");

    if (!contactForm || !contactSuccess) {
        return;
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        // BASIC VALIDATION

        if (!name || !email || !subject || !message) {
            alert("Please complete all required fields.");
            return;
        }

        if (name.length < 2) {
            alert("Please enter a valid name.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (phone && phone.length < 7) {
            alert("Please enter a valid phone number.");
            return;
        }

        if (message.length < 10) {
            alert("Please enter a message with at least 10 characters.");
            return;
        }

        // DISPLAY SUCCESS MESSAGE

        contactSuccess.textContent =
            "Thank you, " + name +
            "! Your message has been prepared successfully. " +
            "This demonstration form does not send or store messages.";

        contactSuccess.classList.add("show");

        // RESET FORM

        contactForm.reset();

        // SCROLL TO SUCCESS MESSAGE

        contactSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

});