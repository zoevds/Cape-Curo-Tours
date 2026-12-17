/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    menuToggle.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";

    });

});


/* TOUR CAROUSEL */

const track = document.getElementById("tourTrack");
const cards = Array.from(document.querySelectorAll(".tour-card"));

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentTour = 2;

function updateCarousel() {

    cards.forEach((card, index) => {

        card.classList.remove("featured");

        if (index === currentTour) {
            card.classList.add("featured");
        }

    });

}

nextBtn.addEventListener("click", () => {

    currentTour++;

    if (currentTour >= cards.length) {
        currentTour = 0;
    }

    updateCarousel();

});

prevBtn.addEventListener("click", () => {

    currentTour--;

    if (currentTour < 0) {
        currentTour = cards.length - 1;
    }

    updateCarousel();

});

window.addEventListener("resize", updateCarousel);

window.addEventListener("load", updateCarousel);


/* SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});

// Contact page //

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = form.querySelector(
            'button[type="submit"]'
        );

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            // 1. Send enquiry to your business email
            const businessEmail = await emailjs.sendForm(
                "service_is8not5",
                "template_p6hpk0i",
                form
            );

            console.log("Business email sent:", businessEmail);

            // Wait to avoid EmailJS rate limits
            await new Promise(resolve => setTimeout(resolve, 1200));

            // 2. Send automatic reply to the client
            const clientEmail = await emailjs.sendForm(
                "service_is8not5",
                "template_81ufo23",
                form
            );

            console.log("Client auto-reply sent:", clientEmail);

            form.reset();

            alert(
                "Your enquiry has been received! " +
                "A confirmation email has been sent." +
                "if you do not receive an email, please check your Spam/Junk folder"
            );

        } catch (error) {
            console.error("Email sending failed:", error);

            alert(
                "There was a problem sending an email. " +
                "Please try again or contact us directly."
            );

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Send My Enquiry ↗";
        }
    });
});





