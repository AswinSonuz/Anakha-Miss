// ========================================
// HRIDAYAM WEDDING WEBSITE
// ========================================


// WEDDING DATE
// 20 December 2026, 10:00 AM IST

const weddingDate = new Date(
    "2026-12-20T10:00:00+05:30"
).getTime();


// COUNTDOWN ELEMENTS

const countdownElements = {

    days: document.getElementById("days"),

    hours: document.getElementById("hours"),

    minutes: document.getElementById("minutes"),

    seconds: document.getElementById("seconds")

};


// COUNTDOWN FUNCTION

function updateCountdown() {

    const remaining = Math.max(
        0,
        weddingDate - Date.now()
    );

    const values = {

        days: Math.floor(
            remaining / 86400000
        ),

        hours: Math.floor(
            (remaining % 86400000) / 3600000
        ),

        minutes: Math.floor(
            (remaining % 3600000) / 60000
        ),

        seconds: Math.floor(
            (remaining % 60000) / 1000
        )

    };


    countdownElements.days.textContent =
        String(values.days).padStart(3, "0");

    countdownElements.hours.textContent =
        String(values.hours).padStart(2, "0");

    countdownElements.minutes.textContent =
        String(values.minutes).padStart(2, "0");

    countdownElements.seconds.textContent =
        String(values.seconds).padStart(2, "0");

}


// START COUNTDOWN

updateCountdown();

setInterval(updateCountdown, 1000);


// ========================================
// RSVP FORM
// ========================================

const rsvpForm = document.getElementById("rsvpForm");

const rsvpMessage = document.getElementById("rsvpMessage");


rsvpForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const guestName = document
        .getElementById("guest")
        .value
        .trim();


    const attendance = new FormData(rsvpForm)
        .get("attendance");


    if (!guestName || !attendance) {

        rsvpMessage.textContent =
            "Please enter your name and choose an RSVP response.";

        return;

    }


    rsvpMessage.textContent =
        `Thank you, ${guestName}. Your reply: ${attendance}. We're grateful you let us know!`;


    rsvpForm.reset();

});