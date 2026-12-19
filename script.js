// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitorName").value;
        const email = document.getElementById("visitorEmail").value;
        const subject = document.getElementById("visitorSubject").value;
        const message = document.getElementById("visitorMessage").value;

        const mailBody =
            `Name: ${name}\nEmail: ${email}\n\nMessage: ${message}`;

        const mailLink =
            `mailto:vijayadharshinim27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

        window.location.href = mailLink;
    });
}
// ROTATING PROFESSIONAL TITLES

const titles = [
    "Aspiring Software Developer",
    "UI/UX Designer",
    "Python Learner",
    "Aspiring Data Analyst"
];

const typingElement = document.getElementById("typing-title");

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentTitle = titles[titleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentTitle.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        speed = 1500;
    } 
    else if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();