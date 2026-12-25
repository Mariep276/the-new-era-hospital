"use strict";

// Responsive Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1200) {
            closeMenu();
        }
    });
}

// Image Lightbox

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const galleryImages = document.querySelectorAll(".lightbox-image");

let lastFocusedImage = null;

function openLightbox(image) {
    if (!lightbox || !lightboxImage || !lightboxCaption || !lightboxClose) return;

    lastFocusedImage = image;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.dataset.caption || image.alt;

    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
}

function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");

    if (lastFocusedImage) {
        lastFocusedImage.focus();
    }
}

if (lightbox && lightboxImage && lightboxCaption && lightboxClose) {
    galleryImages.forEach(image => {
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", `Enlarge image: ${image.alt}`);
        image.setAttribute("aria-haspopup", "dialog");

        image.addEventListener("click", () => {
            openLightbox(image);
        });

        image.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(image);
            }
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard Accessibility

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (lightbox && !lightbox.hidden) {
            closeLightbox();
        } else if (navLinks && navLinks.classList.contains("open")) {
            closeMenu();
            menuToggle.focus();
        }
    }

    if (event.key === "Tab" && lightbox && !lightbox.hidden) {
        event.preventDefault();
        lightboxClose.focus();
    }
});

// Back to Top Button

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    function updateBackToTop() {
        backToTop.hidden = window.scrollY < 400;
    }

    window.addEventListener("scroll", updateBackToTop, { passive: true });

    backToTop.addEventListener("click", () => {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    });

    updateBackToTop();
}