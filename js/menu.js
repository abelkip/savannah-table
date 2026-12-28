/* =========================================
   SAVANNAH TABLE
   MENU CATEGORY FILTER SYSTEM
   RESPONSIVE & ACCESSIBLE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".menu-filter");
    const foodCards = document.querySelectorAll(".food-card");
    const emptyMessage = document.getElementById("menuEmptyMessage");

    // STOP IF THE MENU FILTERS ARE NOT PRESENT

    if (!filterButtons.length || !foodCards.length) {
        return;
    }

    // FILTER FOOD ITEMS

    function filterMenu(button) {

        const selectedCategory = button.getAttribute("data-filter");

        if (!selectedCategory) {
            return;
        }

        let visibleItems = 0;

        // UPDATE ACTIVE FILTER BUTTON

        filterButtons.forEach(function (filterButton) {

            const isActive = filterButton === button;

            filterButton.classList.toggle("active", isActive);

            filterButton.setAttribute(
                "aria-pressed",
                isActive ? "true" : "false"
            );

        });


        // FILTER FOOD CARDS

        foodCards.forEach(function (card) {

            const cardCategory = card.getAttribute("data-category");

            const shouldDisplay =
                selectedCategory === "all" ||
                cardCategory === selectedCategory;

            card.classList.toggle("hidden", !shouldDisplay);

            if (shouldDisplay) {
                visibleItems++;
            }

        });


        // HANDLE EMPTY CATEGORY

        if (emptyMessage) {

            const isEmpty = visibleItems === 0;

            emptyMessage.classList.toggle("show", isEmpty);

            emptyMessage.setAttribute(
                "aria-hidden",
                isEmpty ? "false" : "true"
            );

        }


        // KEEP SELECTED FILTER VISIBLE ON MOBILE

        if (window.innerWidth <= 700) {

            button.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth",
                block: "nearest",
                inline: "center"
            });

        }

    }


    // ATTACH FILTER EVENTS

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {
            filterMenu(this);
        });

    });


    // INITIALISE DEFAULT FILTER

    const defaultButton =
        document.querySelector('.menu-filter[data-filter="all"]') ||
        document.querySelector(".menu-filter.active") ||
        filterButtons[0];

    if (defaultButton) {
        filterMenu(defaultButton);
    }

});