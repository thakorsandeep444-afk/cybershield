/* ==========================================
   CYBERSHIELD NAVBAR
========================================== */

const header = document.querySelector("header");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

/* ==========================================
   STICKY NAVBAR
========================================== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/* ==========================================
   MOBILE MENU
========================================== */

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});

/* ==========================================
   CLOSE MENU AFTER CLICK
========================================== */

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

/* ==========================================
   CLICK OUTSIDE TO CLOSE MENU
========================================== */

document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuBtn.contains(event.target);

    if (
        !clickedInsideMenu &&
        !clickedMenuButton &&
        navLinks.classList.contains("active")
    ) {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});

/* ==========================================
   ESC KEY CLOSES MENU
========================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});

/* ==========================================
   ACTIVE PAGE LINK
========================================== */

const currentPage = window.location.pathname.split("/").pop() || "index.html";

navItems.forEach(link => {

    const href = link.getAttribute("href");

    link.classList.remove("active");

    if (href === currentPage) {

        link.classList.add("active");

    }

});