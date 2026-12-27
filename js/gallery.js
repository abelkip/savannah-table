/* =========================================
   SAVANNAH TABLE
   GALLERY FILTER & LIGHTBOX
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".gallery-filter");
    const galleryItems = document.querySelectorAll(".gallery-item");
    const emptyMessage = document.getElementById("galleryEmptyMessage");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");

    const closeButton = document.getElementById("lightboxClose");
    const previousButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    let visibleItems = [];
    let currentIndex = 0;


    /* =========================================
       FILTER GALLERY
    ========================================= */

    function updateVisibleItems() {

        visibleItems = Array.from(galleryItems).filter(function (item) {
            return item.style.display !== "none";
        });

        if (emptyMessage) {
            emptyMessage.style.display =
                visibleItems.length === 0 ? "block" : "none";
        }
    }


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (filter) {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            galleryItems.forEach(function (item) {

                const itemCategory = item.dataset.category;

                if (
                    selectedCategory === "all" ||
                    itemCategory === selectedCategory
                ) {
                    item.style.display = "";
                } else {
                    item.style.display = "none";
                }

            });

            updateVisibleItems();

        });

    });


    /* =========================================
       OPEN LIGHTBOX
    ========================================= */

    function openLightbox(index) {

        updateVisibleItems();

        if (!lightbox || visibleItems.length === 0) {
            return;
        }

        currentIndex = index;

        showLightboxImage();

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    /* =========================================
       DISPLAY LIGHTBOX IMAGE
    ========================================= */

    function showLightboxImage() {

        if (!visibleItems.length) {
            return;
        }

        const selectedItem = visibleItems[currentIndex];

        const image = selectedItem.querySelector("img");

        const heading = selectedItem.querySelector(
            ".gallery-item-overlay h3"
        );

        if (!image || !lightboxImage) {
            return;
        }

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        if (lightboxCaption) {
            lightboxCaption.textContent = heading
                ? heading.textContent.trim()
                : image.alt;
        }

        if (previousButton) {
            previousButton.disabled = visibleItems.length <= 1;
        }

        if (nextButton) {
            nextButton.disabled = visibleItems.length <= 1;
        }

    }


    /* =========================================
       GALLERY ITEM CLICK EVENTS
    ========================================= */

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function (event) {

            if (event.target.closest("a")) {
                return;
            }

            const index = visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index);
            }

        });

    });


    /* =========================================
       NEXT IMAGE
    ========================================= */

    function showNextImage() {

        if (visibleItems.length <= 1) {
            return;
        }

        currentIndex++;

        if (currentIndex >= visibleItems.length) {
            currentIndex = 0;
        }

        showLightboxImage();

    }


    /* =========================================
       PREVIOUS IMAGE
    ========================================= */

    function showPreviousImage() {

        if (visibleItems.length <= 1) {
            return;
        }

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = visibleItems.length - 1;
        }

        showLightboxImage();

    }


    /* =========================================
       CLOSE LIGHTBOX
    ========================================= */

    function closeLightbox() {

        if (!lightbox) {
            return;
        }

        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    /* =========================================
       BUTTON EVENTS
    ========================================= */

    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }

    if (nextButton) {
        nextButton.addEventListener("click", showNextImage);
    }

    if (previousButton) {
        previousButton.addEventListener("click", showPreviousImage);
    }


    /* =========================================
       LIGHTBOX BACKDROP CLICK
    ========================================= */

    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }


    /* =========================================
       KEYBOARD CONTROLS
    ========================================= */

    document.addEventListener("keydown", function (event) {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }

    });


    /* =========================================
       INITIALIZE GALLERY
    ========================================= */

    updateVisibleItems();

});