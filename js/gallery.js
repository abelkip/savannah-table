/* =========================================
   SAVANNAH TABLE
   GALLERY FILTER & LIGHTBOX
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".gallery-filter");
    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const emptyMessage = document.getElementById("galleryEmptyMessage");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");

    const closeButton = document.getElementById("lightboxClose");
    const previousButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    let visibleItems = [];
    let currentIndex = 0;
    let previouslyFocusedElement = null;
    let previousBodyOverflow = "";

    /* =========================================
       GET VISIBLE GALLERY ITEMS
    ========================================= */

    function updateVisibleItems() {

        visibleItems = galleryItems.filter(function (item) {
            return !item.hidden &&
                window.getComputedStyle(item).display !== "none";
        });

        if (emptyMessage) {
            emptyMessage.classList.toggle(
                "show",
                visibleItems.length === 0
            );

            emptyMessage.setAttribute(
                "aria-hidden",
                visibleItems.length === 0 ? "false" : "true"
            );
        }

        return visibleItems;
    }


    /* =========================================
       FILTER GALLERY
    ========================================= */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (filter) {

                const isActive = filter === button;

                filter.classList.toggle("active", isActive);

                filter.setAttribute(
                    "aria-pressed",
                    isActive ? "true" : "false"
                );

            });

            galleryItems.forEach(function (item) {

                const itemCategory = item.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    itemCategory === selectedCategory;

                item.hidden = !shouldShow;
                item.style.display = shouldShow ? "" : "none";

            });

            updateVisibleItems();

        });

    });


    /* =========================================
       DISPLAY LIGHTBOX IMAGE
    ========================================= */

    function showLightboxImage() {

        if (
            !visibleItems.length ||
            !lightboxImage
        ) {
            return;
        }

        if (currentIndex < 0) {
            currentIndex = visibleItems.length - 1;
        }

        if (currentIndex >= visibleItems.length) {
            currentIndex = 0;
        }

        const selectedItem = visibleItems[currentIndex];

        const image = selectedItem.querySelector("img");

        const heading = selectedItem.querySelector(
            ".gallery-item-overlay h3"
        );

        if (!image) {
            return;
        }

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "";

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
       OPEN LIGHTBOX
    ========================================= */

    function openLightbox(index, triggerElement) {

        if (!lightbox) {
            return;
        }

        updateVisibleItems();

        if (visibleItems.length === 0) {
            return;
        }

        if (index < 0 || index >= visibleItems.length) {
            return;
        }

        currentIndex = index;

        previouslyFocusedElement =
            triggerElement || document.activeElement;

        previousBodyOverflow = document.body.style.overflow;

        showLightboxImage();

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (closeButton) {
            closeButton.focus();
        }

    }


    /* =========================================
       GALLERY ITEM EVENTS
    ========================================= */

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function (event) {

            const viewButton = event.target.closest(".gallery-view");

            if (
                event.target.closest("a") ||
                event.target.closest("button") && !viewButton
            ) {
                return;
            }

            updateVisibleItems();

            const index = visibleItems.indexOf(item);

            if (index !== -1) {

                openLightbox(
                    index,
                    viewButton || item
                );

            }

        });

        /* Keyboard support for gallery items */

        item.addEventListener("keydown", function (event) {

            if (
                event.target !== item ||
                (event.key !== "Enter" && event.key !== " ")
            ) {
                return;
            }

            event.preventDefault();

            updateVisibleItems();

            const index = visibleItems.indexOf(item);

            if (index !== -1) {
                openLightbox(index, item);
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

        currentIndex =
            (currentIndex + 1) % visibleItems.length;

        showLightboxImage();

    }


    /* =========================================
       PREVIOUS IMAGE
    ========================================= */

    function showPreviousImage() {

        if (visibleItems.length <= 1) {
            return;
        }

        currentIndex =
            (currentIndex - 1 + visibleItems.length) %
            visibleItems.length;

        showLightboxImage();

    }


    /* =========================================
       CLOSE LIGHTBOX
    ========================================= */

    function closeLightbox() {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = previousBodyOverflow;

        if (previouslyFocusedElement &&
            document.contains(previouslyFocusedElement)) {

            previouslyFocusedElement.focus();

        }

        previouslyFocusedElement = null;

        if (lightboxImage) {
            lightboxImage.removeAttribute("src");
        }

    }


    /* =========================================
       BUTTON EVENTS
    ========================================= */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeLightbox
        );

    }

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            showNextImage
        );

    }

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            showPreviousImage
        );

    }


    /* =========================================
       BACKDROP CLICK
    ========================================= */

    if (lightbox) {

        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }


    /* =========================================
       KEYBOARD NAVIGATION
    ========================================= */

    document.addEventListener("keydown", function (event) {

        if (
            !lightbox ||
            !lightbox.classList.contains("active")
        ) {
            return;
        }

        switch (event.key) {

            case "Escape":

                event.preventDefault();
                closeLightbox();

                break;

            case "ArrowRight":

                event.preventDefault();
                showNextImage();

                break;

            case "ArrowLeft":

                event.preventDefault();
                showPreviousImage();

                break;

            case "Tab": {

                const focusableElements = Array.from(
                    lightbox.querySelectorAll(
                        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
                    )
                ).filter(function (element) {
                    return element.offsetParent !== null;
                });

                if (!focusableElements.length) {
                    break;
                }

                const firstElement = focusableElements[0];
                const lastElement =
                    focusableElements[focusableElements.length - 1];

                if (
                    event.shiftKey &&
                    document.activeElement === firstElement
                ) {

                    event.preventDefault();
                    lastElement.focus();

                } else if (
                    !event.shiftKey &&
                    document.activeElement === lastElement
                ) {

                    event.preventDefault();
                    firstElement.focus();

                }

                break;

            }

        }

    });


    /* =========================================
       INITIALIZE GALLERY
    ========================================= */

    filterButtons.forEach(function (button) {

        button.setAttribute(
            "aria-pressed",
            button.classList.contains("active") ? "true" : "false"
        );

    });

    updateVisibleItems();

});