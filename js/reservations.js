/* =========================================
   SAVANNAH TABLE
   RESERVATION FORM FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const reservationForm = document.getElementById("reservationForm");
    const reservationDate = document.getElementById("reservationDate");
    const reservationSuccess = document.getElementById("reservationSuccess");


    /* =========================================
       GET LOCAL DATE
    ========================================= */

    function getLocalDate() {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    /* =========================================
       SET MINIMUM RESERVATION DATE
    ========================================= */

    if (reservationDate) {

        reservationDate.min = getLocalDate();

    }


    /* =========================================
       HIDE SUCCESS MESSAGE
       WHEN USER STARTS EDITING AGAIN
    ========================================= */

    if (reservationForm && reservationSuccess) {

        reservationForm.addEventListener("input", function () {

            reservationSuccess.classList.remove("show");

        });

    }


    /* =========================================
       FORM SUBMISSION
    ========================================= */

    if (reservationForm) {

        reservationForm.addEventListener("submit", function (event) {

            event.preventDefault();


            /* CHECK REQUIRED FORM FIELDS */

            if (!reservationForm.checkValidity()) {

                reservationForm.reportValidity();

                return;

            }


            /* GET FORM DETAILS */

            const fullName = document.getElementById("fullName")?.value.trim() || "";

            const email = document.getElementById("email")?.value.trim() || "";

            const phone = document.getElementById("phone")?.value.trim() || "";

            const guests = document.getElementById("guests")?.value || "";

            const date = reservationDate?.value || "";

            const time = document.getElementById("reservationTime")?.value || "";


            /* =====================================
               VALIDATE NAME
            ===================================== */

            if (fullName.length < 2) {

                alert("Please enter a valid full name.");

                document.getElementById("fullName")?.focus();

                return;

            }


            /* =====================================
               VALIDATE PHONE
            ===================================== */

            const phoneDigits = phone.replace(/\D/g, "");

            if (phoneDigits.length < 7) {

                alert("Please enter a valid phone number.");

                document.getElementById("phone")?.focus();

                return;

            }


            /* =====================================
               VALIDATE EMAIL
            ===================================== */

            const emailField = document.getElementById("email");

            if (emailField && !emailField.checkValidity()) {

                alert("Please enter a valid email address.");

                emailField.focus();

                return;

            }


            /* =====================================
               VALIDATE RESERVATION DATE
            ===================================== */

            if (!date || date < getLocalDate()) {

                alert("Please select today or a future reservation date.");

                reservationDate?.focus();

                return;

            }


            /* =====================================
               UPDATE SUCCESS MESSAGE
            ===================================== */

            if (reservationSuccess) {

                const successHeading = reservationSuccess.querySelector("h3");

                const successText = reservationSuccess.querySelector("p");


                if (successHeading) {

                    successHeading.textContent =
                        "Request Received, " + fullName + "!";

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

                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "auto"
                        : "smooth",

                    block: "center"

                });

            } else {

                alert(
                    "Your form passed validation, but the success message could not be displayed."
                );

            }


            /* =====================================
               RESET FORM
            ===================================== */

            reservationForm.reset();


            /* RESTORE MINIMUM DATE */

            if (reservationDate) {

                reservationDate.min = getLocalDate();

            }

        });

    }

});