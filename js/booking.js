
/* =====================================
   LUMIÈRE - BOOKING SYSTEM
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const bookingForm = document.querySelector("#bookingForm");

    if (!bookingForm) return;

    const messageBox = document.querySelector("#bookingMessage");

    const dateInput = bookingForm.querySelector('[name="date"]');

    // Prevent selecting past dates

    if (dateInput) {

        const today = new Date();

        const localDate = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        dateInput.min = localDate;

    }


    // FORM SUBMISSION

    bookingForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const formData = new FormData(bookingForm);

        const name = formData.get("name")?.trim();
        const email = formData.get("email")?.trim();
        const phone = formData.get("phone")?.trim();
        const service = formData.get("service");
        const date = formData.get("date");
        const time = formData.get("time");

        // NAME VALIDATION

        if (!name || name.length < 2) {

            showMessage("Please enter a valid name.", "error");
            return;

        }

        // EMAIL VALIDATION

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showMessage("Please enter a valid email address.", "error");
            return;

        }

        // PHONE VALIDATION

        const phonePattern = /^[0-9]{10}$/;

        if (!phonePattern.test(phone)) {

            showMessage("Please enter a valid 10-digit phone number.", "error");
            return;

        }

        // SERVICE VALIDATION

        if (!service) {

            showMessage("Please select a service.", "error");
            return;

        }

        // DATE VALIDATION

        if (!date || date < dateInput.min) {

            showMessage("Please select a valid appointment date.", "error");
            return;

        }

        // TIME VALIDATION

        if (!time) {

            showMessage("Please select your preferred time.", "error");
            return;

        }


        // CREATE BOOKING REQUEST

        const booking = {

            id: "LUM" + Date.now(),

            name: name,

            email: email,

            phone: phone,

            service: service,

            date: date,

            time: time,

            status: "Pending",

            createdAt: new Date().toISOString()

        };


        // SAVE DEMO BOOKING IN BROWSER

        try {

            const existingBookings =
                JSON.parse(
                    localStorage.getItem("lumiereBookings") || "[]"
                );

            existingBookings.push(booking);

            localStorage.setItem(
                "lumiereBookings",
                JSON.stringify(existingBookings)
            );

        } catch (error) {

            showMessage(
                "Unable to save your request in this browser.",
                "error"
            );

            return;

        }


        // SHOW CONFIRMATION

        showMessage(
            `Thank you, ${name}! Your appointment request has been saved. Booking ID: ${booking.id}. Status: Pending confirmation.`,
            "success"
        );

        bookingForm.reset();

        if (dateInput) {
            dateInput.min = new Date().toLocaleDateString("en-CA");
        }

    });


    // DISPLAY FORM MESSAGE

    function showMessage(message, type) {

        if (!messageBox) {

            alert(message);
            return;

        }

        messageBox.textContent = message;

        messageBox.className = "booking-message " + type;

    }


    console.log("LUMIÈRE Booking System initialized.");

});
