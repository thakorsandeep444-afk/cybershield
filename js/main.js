/* ==========================================
   CYBERSHIELD - MAIN.JS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       FADE IN ON SCROLL
    =============================== */

    const fadeElements = document.querySelectorAll(
        ".stat-card, .service-card, .why-grid div, .cta, .footer-content"
    );

    fadeElements.forEach(element => {
        element.classList.add("fade-up");
    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.2
    });

    fadeElements.forEach(element => observer.observe(element));



    /* ===============================
       ANIMATED COUNTERS
    =============================== */

    const counters = document.querySelectorAll(".stat-card h2");

    counters.forEach(counter => {

        const text = counter.innerText;

        if (!text.includes("+")) return;

        const target = parseInt(text);

        let value = 0;

        const speed = Math.max(10, Math.floor(target / 80));

        const updateCounter = () => {

            value += speed;

            if (value >= target) {

                counter.innerText = target + "+";

            } else {

                counter.innerText = value + "+";

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    });



    /* ===============================
       SCROLL PROGRESS BAR
    =============================== */

    const progressBar = document.createElement("div");

    progressBar.className = "scroll-line";

    document.body.appendChild(progressBar);

    window.addEventListener("scroll", () => {

        const scrollTop = document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const width = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = width + "%";

    });



    /* ===============================
       BACK TO TOP BUTTON
    =============================== */

    const topButton = document.createElement("button");

    topButton.innerHTML = '<i class="fas fa-arrow-up"></i>';

    topButton.className = "back-to-top";

    document.body.appendChild(topButton);

    Object.assign(topButton.style, {

        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        border: "none",
        cursor: "pointer",
        background: "#00E5FF",
        color: "#000",
        fontSize: "20px",
        display: "none",
        zIndex: "999",
        boxShadow: "0 0 20px rgba(0,229,255,.5)",
        transition: ".3s"

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });



    /* ===============================
       ACTIVE NAVIGATION
    =============================== */

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            const sectionHeight = section.clientHeight;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("class");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === "index.html" && current !== "") {

                navLinks[0].classList.add("active");

            }

        });

    });



    /* ===============================
       PARALLAX HERO
    =============================== */

    const hero = document.querySelector(".hero");

    window.addEventListener("scroll", () => {

        if (hero) {

            hero.style.backgroundPositionY =
                window.scrollY * 0.4 + "px";

        }

    });



    /* ===============================
       RIPPLE EFFECT FOR BUTTONS
    =============================== */

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            ripple.style.position = "absolute";
            ripple.style.borderRadius = "50%";
            ripple.style.background = "rgba(255,255,255,.4)";
            ripple.style.transform = "scale(0)";
            ripple.style.animation = "ripple .6s linear";
            ripple.style.pointerEvents = "none";

            const rect = this.getBoundingClientRect();

            ripple.style.left = (e.clientX - rect.left) + "px";
            ripple.style.top = (e.clientY - rect.top) + "px";
            ripple.style.width = "20px";
            ripple.style.height = "20px";

            this.style.position = "relative";
            this.style.overflow = "hidden";

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);

        });

    });



    /* ===============================
       RIPPLE ANIMATION
    =============================== */

    const style = document.createElement("style");

    style.innerHTML = `

    @keyframes ripple{

        to{

            transform:scale(20);

            opacity:0;

        }

    }

    `;

    document.head.appendChild(style);

});