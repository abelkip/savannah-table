document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // BACKGROUND SLIDESHOW
    // =========================================

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".slide-dot");

    let currentSlide = 0;
    let slideInterval = null;

    const slideDuration = 5000;
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function showSlide(index) {

        if (!slides.length || index < 0 || index >= slides.length) {
            return;
        }

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === index);
            dot.setAttribute("aria-current", i === index ? "true" : "false");
        });

        currentSlide = index;
    }

    function nextSlide() {

        if (slides.length <= 1) {
            return;
        }

        const nextIndex = (currentSlide + 1) % slides.length;

        showSlide(nextIndex);
    }

    function stopSlideshow() {

        if (slideInterval) {
            clearInterval(slideInterval);
            slideInterval = null;
        }
    }

    function startSlideshow() {

        stopSlideshow();

        if (slides.length > 1 && !prefersReducedMotion) {
            slideInterval = setInterval(nextSlide, slideDuration);
        }
    }

    function resetSlideshow() {

        stopSlideshow();
        startSlideshow();
    }

    // Initialize slideshow

    if (slides.length > 0) {

        showSlide(0);
        startSlideshow();

    }

    // Clickable slide indicators

    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            const slideIndex = Number.parseInt(
                this.dataset.slide,
                10
            );

            if (
                Number.isInteger(slideIndex) &&
                slides[slideIndex]
            ) {

                showSlide(slideIndex);
                resetSlideshow();

            }

        });

    });

    // Pause slideshow when the browser tab is inactive

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {
            stopSlideshow();
        } else {
            startSlideshow();
        }

    });


    // =========================================
    // MOBILE AND DESKTOP NAVIGATION
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const menuBackdrop = document.getElementById("menuBackdrop");
    const navigationPanel = document.getElementById("navigationPanel");

    function openMenu() {

        if (!navigationPanel || !menuBackdrop || !menuToggle) {
            return;
        }

        navigationPanel.classList.add("active");
        menuBackdrop.classList.add("active");
        menuToggle.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        navigationPanel.setAttribute("aria-hidden", "false");

        // Move keyboard focus into the navigation

        const firstLink = navigationPanel.querySelector("a");

        if (firstLink) {
            firstLink.focus();
        }

    }

    function closeMenu() {

        if (!navigationPanel || !menuBackdrop || !menuToggle) {
            return;
        }

        navigationPanel.classList.remove("active");
        menuBackdrop.classList.remove("active");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        navigationPanel.setAttribute("aria-hidden", "true");

    }

    if (menuToggle && navigationPanel && menuBackdrop) {

        // Initial accessibility state

        menuToggle.setAttribute("aria-expanded", "false");

        navigationPanel.setAttribute("aria-hidden", "true");

        // Open menu

        menuToggle.addEventListener("click", function () {

            const isOpen = navigationPanel.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        // Close button

        if (menuClose) {

            menuClose.addEventListener("click", closeMenu);

        }

        // Close when backdrop is clicked

        menuBackdrop.addEventListener("click", closeMenu);

        // Close after selecting a navigation link

        navigationPanel.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        // Close using Escape key

        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                navigationPanel.classList.contains("active")
            ) {

                closeMenu();
                menuToggle.focus();

            }

        });

    }


    // =========================================
    // FOOTER COPYRIGHT YEAR
    // =========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // =========================================
    // EXTERNAL CONTACT LINKS
    // =========================================

    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.setAttribute("aria-label", "Call Savannah Table");
    });

    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.setAttribute("aria-label", "Email Savannah Table");
    });

});