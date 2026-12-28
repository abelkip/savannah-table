/* =========================================
   SAVANNAH TABLE
   FUNCTIONAL CONTACT FORM
   Sends enquiries to info@savannahtable.ke
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");

    if (!contactForm || !contactSuccess) {
        return;
    }

    const submitButton = contactForm.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    const originalButtonText = submitButton
        ? submitButton.textContent
        : "";

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        // VALIDATION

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

        if (phone && phone.replace(/\D/g, "").length < 7) {
            alert("Please enter a valid phone number.");
            return;
        }

        if (message.length < 10) {
            alert("Please enter a message with at least 10 characters.");
            return;
        }

        // PREPARE EMAIL

        const formData = {
            name: name,
            email: email,
            phone: phone || "Not provided",
            subject: subject,
            message: message,
            _subject: "Savannah Table Website Enquiry: " + subject,
            _replyto: email,
            _template: "table"
        };

        // SHOW SENDING STATE

        contactSuccess.classList.remove("show");
        
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending Message...";
        }

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/info@savannahtable.ke",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok || result.success !== "true" && result.success !== true) {
                throw new Error("Message submission failed.");
            }

            // SUCCESS

            contactSuccess.textContent =
                "Thank you, " + name +
                "! Your message has been submitted successfully. " +
                "Savannah Table will get back to you soon.";

            contactSuccess.classList.add("show");

            contactForm.reset();

            contactSuccess.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                block: "center"
            });

        } catch (error) {

            console.error("Contact form error:", error);

            contactSuccess.textContent =
                "Sorry, your message could not be sent. Please contact us directly at info@savannahtable.ke or WhatsApp +254708711295.";

            contactSuccess.classList.add("show");

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText || "Send Message";
            }

        }

    });

});