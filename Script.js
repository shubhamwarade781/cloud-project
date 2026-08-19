// Mobile Menu

function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}


// Course Enrollment

function showMessage(courseName) {
    alert(
        "Thank you for your interest in " +
        courseName +
        "!\nOur institute team will contact you soon....."
    );
}


// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const formMessage = document.getElementById("formMessage");

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been submitted.";

    formMessage.style.color = "green";

    contactForm.reset();
});