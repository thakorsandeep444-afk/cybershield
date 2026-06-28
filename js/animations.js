/* ==========================================
   CYBERSHIELD ANIMATIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       FLOATING ELEMENTS
    =============================== */

    const floatingElements = document.querySelectorAll(
        ".service-card, .stat-card"
    );

    floatingElements.forEach((element, index) => {

        element.style.animation =
            `float ${4 + (index * 0.3)}s ease-in-out infinite`;

    });

    /* ===============================
       HERO PARALLAX
    =============================== */

    const heroContent = document.querySelector(".hero-content");

    window.addEventListener("mousemove", (e) => {

        if (!heroContent) return;

        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;

        heroContent.style.transform =
            `translate(${x}px, ${y}px)`;

    });

    /* ===============================
       BUTTON HOVER GLOW
    =============================== */

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mousemove", (e) => {

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            button.style.background =
                `radial-gradient(circle at ${x}px ${y}px,
                rgba(255,255,255,.25),
                transparent 70%),
                var(--primary)`;

        });

        button.addEventListener("mouseleave", () => {

            if (button.classList.contains("secondary")) {

                button.style.background = "transparent";

            } else {

                button.style.background = "var(--primary)";

            }

        });

    });

    /* ===============================
       SERVICE CARD TILT
    =============================== */

    const cards = document.querySelectorAll(".service-card");

    cards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateX = ((y / rect.height) - 0.5) * -8;
            const rotateY = ((x / rect.width) - 0.5) * 8;

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-8px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        });

    });

    /* ===============================
       SMOOTH PAGE SCROLL
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

});