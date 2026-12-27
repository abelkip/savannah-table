/* =========================================
   SAVANNAH TABLE
   MENU CATEGORY FILTER SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".menu-filter");
    const foodCards = document.querySelectorAll(".food-card");
    const emptyMessage = document.getElementById("menuEmptyMessage");

    // FILTER FOOD ITEMS

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = this.getAttribute("data-filter");

            let visibleItems = 0;

            // UPDATE ACTIVE BUTTON

            filterButtons.forEach(function (filterButton) {
                filterButton.classList.remove("active");
            });

            this.classList.add("active");


            // FILTER FOOD CARDS

            foodCards.forEach(function (card) {

                const cardCategory = card.getAttribute("data-category");

                if (
                    selectedCategory === "all" ||
                    cardCategory === selectedCategory
                ) {

                    card.classList.remove("hidden");

                    visibleItems++;

                } else {

                    card.classList.add("hidden");

                }

            });


            // HANDLE EMPTY CATEGORY

            if (emptyMessage) {

                if (visibleItems === 0) {
                    emptyMessage.classList.add("show");
                } else {
                    emptyMessage.classList.remove("show");
                }

            }

        });

    });

});