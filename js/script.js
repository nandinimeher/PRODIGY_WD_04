/* =========================================
   TYPING EFFECT
========================================= */

const typingElement = document.getElementById("typing-text");

if (typingElement) {

    const words = [
        "BCA Student",
        "Web Developer",
        "Frontend Designer",
        "Data Analytics Enthusiast"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!isDeleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                isDeleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                isDeleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;
                }
            }
        }

        setTimeout(typeEffect, isDeleting ? 60 : 120);
    }

    typeEffect();
}

/* =========================================
   HEADER SCROLL EFFECT
========================================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(255,255,255,0.97)";

        header.style.boxShadow =
            "0 5px 25px rgba(0,0,0,0.08)";

    } else {

        header.style.background =
            "rgba(255,255,255,0.92)";

        header.style.boxShadow =
            "0 2px 20px rgba(0,0,0,0.05)";
    }
});

/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
    ".about-content, .about-image, .section-title"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }
        });

    },

    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {

    element.classList.add("hidden");

    observer.observe(element);
});

function openAcademic(evt, tabName){

    let tabcontent =
    document.querySelectorAll(".academic-content");

    tabcontent.forEach(content=>{
        content.classList.remove("active-content");
    });

    let tablinks =
    document.querySelectorAll(".tab-btn");

    tablinks.forEach(btn=>{
        btn.classList.remove("active");
    });

    document
    .getElementById(tabName)
    .classList.add("active-content");

    evt.currentTarget
    .classList.add("active");
}

/* ==================================
   SKILL BAR ANIMATION
================================== */

const skillsSection =
document.querySelector(".skills-section");

if(skillsSection){

    const skillObserver =
    new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                document.querySelector(".html").style.width="95%";
                document.querySelector(".css").style.width="85%";
                document.querySelector(".javascript").style.width="80%";
                document.querySelector(".python").style.width="90%";
                document.querySelector(".sql").style.width="85%";
                document.querySelector(".powerbi").style.width="80%";

                skillObserver.disconnect();
            }

        });

    },{

        threshold:0.9

    });

    skillObserver.observe(skillsSection);
}