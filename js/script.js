document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // BACKGROUND SLIDESHOW
    // =========================================

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".slide-dot");

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        slides[index].classList.add("active");

        if (dots[index]) {
            dots[index].classList.add("active");
        }

        currentSlide = index;
    }

    function nextSlide() {

        let next = (currentSlide + 1) % slides.length;

        showSlide(next);

    }

    function startSlideshow() {

        slideInterval = setInterval(nextSlide, 5000);

    }

    function resetSlideshow() {

        clearInterval(slideInterval);

        startSlideshow();

    }

    // START AUTOMATIC SLIDESHOW

    if (slides.length > 0) {

        startSlideshow();

    }

    // CLICKABLE SLIDE INDICATORS

    dots.forEach(dot => {

        dot.addEventListener("click", function () {

            const slideIndex = parseInt(this.dataset.slide, 10);

            if (!Number.isNaN(slideIndex) && slides[slideIndex]) {

                showSlide(slideIndex);

                resetSlideshow();

            }

        });

    });


    // =========================================
    // HAMBURGER NAVIGATION
    // =========================================

    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const menuBackdrop = document.getElementById("menuBackdrop");
    const navigationPanel = document.getElementById("navigationPanel");

    function openMenu() {

        navigationPanel.classList.add("active");
        menuBackdrop.classList.add("active");
        menuToggle.classList.add("active");

        document.body.classList.add("menu-open");

    }

    function closeMenu() {

        navigationPanel.classList.remove("active");
        menuBackdrop.classList.remove("active");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

    }

    if (menuToggle && navigationPanel && menuBackdrop) {

        menuToggle.addEventListener("click", openMenu);

        if (menuClose) {
            menuClose.addEventListener("click", closeMenu);
        }

        menuBackdrop.addEventListener("click", closeMenu);

        // CLOSE MENU AFTER CLICKING A LINK

        navigationPanel.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        // CLOSE MENU USING ESCAPE KEY

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        });

    }


    // =========================================
    // FOOTER YEAR
    // =========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

});