/* =========================================
   SAVANNAH TABLE
   RESERVATION FORM FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const reservationForm = document.getElementById("reservationForm");

    const reservationDate = document.getElementById("reservationDate");

    const reservationSuccess = document.getElementById("reservationSuccess");


    /* =========================================
       SET MINIMUM RESERVATION DATE
    ========================================= */

    function getLocalDate() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(today.getMonth() + 1).padStart(2, "0");

        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    if (reservationDate) {

        reservationDate.min = getLocalDate();

    }


    /* =========================================
       FORM SUBMISSION
    ========================================= */

    if (reservationForm) {

        reservationForm.addEventListener("submit", function (event) {

            event.preventDefault();


            /* CHECK FORM VALIDITY */

            if (!reservationForm.checkValidity()) {

                reservationForm.reportValidity();

                return;

            }


            /* GET FORM DETAILS */

            const fullName = document.getElementById("fullName").value.trim();

            const email = document.getElementById("email").value.trim();

            const phone = document.getElementById("phone").value.trim();

            const guests = document.getElementById("guests").value;

            const date = reservationDate.value;

            const time = document.getElementById("reservationTime").value;


            /* VALIDATE NAME */

            if (fullName.length < 2) {

                alert("Please enter a valid full name.");

                return;

            }


            /* VALIDATE PHONE */

            if (phone.length < 7) {

                alert("Please enter a valid phone number.");

                return;

            }


            /* VALIDATE DATE */

            if (date < getLocalDate()) {

                alert("Please select today or a future reservation date.");

                reservationDate.focus();

                return;

            }


            /* UPDATE SUCCESS MESSAGE */

            const successHeading = reservationSuccess.querySelector("h3");

            const successText = reservationSuccess.querySelector("p");


            if (successHeading) {

                successHeading.textContent = "Request Received, " + fullName + "!";

            }


            if (successText) {

                successText.textContent =
                    "Your demonstration request for " +
                    guests +
                    " guest(s) on " +
                    date +
                    " at " +
                    time +
                    " has been submitted successfully. No actual table has been booked.";

            }


            /* SHOW SUCCESS MESSAGE */

            reservationSuccess.classList.add("show");


            /* SCROLL TO SUCCESS MESSAGE */

            reservationSuccess.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });


            /* RESET FORM */

            reservationForm.reset();


            /* RESTORE MINIMUM DATE */

            reservationDate.min = getLocalDate();


        });

    }


});