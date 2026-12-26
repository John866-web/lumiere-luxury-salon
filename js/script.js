
/* =====================================
   LUMIÈRE - MAIN JAVASCRIPT
   ===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            mainNav.classList.toggle("show");

            const isOpen = mainNav.classList.contains("show");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Close menu after clicking a navigation link

        mainNav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                mainNav.classList.remove("show");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // 2. DARK MODE / LIGHT MODE

    const themeToggle = document.querySelector(".theme-toggle");

    const savedTheme = localStorage.getItem("lumiere-theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    }

    function updateThemeIcon() {

        if (!themeToggle) return;

        themeToggle.textContent =
            document.body.classList.contains("dark-mode")
                ? "☀"
                : "◐";

    }

    updateThemeIcon();

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

            const currentTheme =
                document.body.classList.contains("dark-mode")
                    ? "dark"
                    : "light";

            localStorage.setItem("lumiere-theme", currentTheme);

            updateThemeIcon();

        });

    }


    // 3. SCROLL REVEAL ANIMATION

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("active");

        });

    }


    // 4. AUTOMATIC FOOTER YEAR

    const yearElement = document.querySelector("[data-year]");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // 5. CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", (event) => {

        if (
            mainNav &&
            menuToggle &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            mainNav.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });


    console.log("LUMIÈRE website initialized successfully.");

});
