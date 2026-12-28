document.addEventListener("DOMContentLoaded", function () {

    const reservationForm = document.getElementById("reservationForm");

    if (!reservationForm) return;

    const whatsappNumber = "254708711295";

    const reservationDate = document.getElementById("reservationDate");

    // Prevent customers from selecting past dates
    if (reservationDate) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        reservationDate.min = localDate;
    }

    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!reservationForm.checkValidity()) {
            reservationForm.reportValidity();
            return;
        }

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const guests = document.getElementById("guests").value;
        const date = document.getElementById("reservationDate").value;
        const time = document.getElementById("reservationTime").value;
        const occasion = document.getElementById("occasion").value;
        const specialRequests = document.getElementById("specialRequests").value.trim();

        const message = `
HELLO SAVANNAH TABLE!

I would like to make a table reservation.

RESERVATION DETAILS

Name: ${fullName}
Email: ${email}
Telephone: ${phone}
Number of Guests: ${guests}
Reservation Date: ${date}
Preferred Time: ${time}
Occasion: ${occasion || "Not specified"}

Special Requests:
${specialRequests || "None"}

Kindly confirm availability for my requested reservation.

Thank you!
        `.trim();

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        // Open WhatsApp with the completed reservation request
        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        // Fallback if the browser blocks the new window
        if (!whatsappWindow) {
            window.location.href = whatsappURL;
        }

    });

});