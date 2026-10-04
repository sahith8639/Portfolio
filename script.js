"use strict";


/* =========================================================
   PASUPULA SAHITH SAI
   PORTFOLIO JAVASCRIPT V2
   ========================================================= */


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navigation =
    document.getElementById("primaryNavigation");


function closeMobileMenu() {

    if (
        !navigation ||
        !menuToggle
    ) {
        return;
    }


    navigation.classList.remove(
        "open"
    );


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );


    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


if (
    menuToggle &&
    navigation
) {


    /* OPEN / CLOSE MENU */

    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navigation.classList.toggle(
                    "open"
                );


            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        }
    );


    /* CLOSE MENU AFTER CLICKING LINK */

    navigation
        .querySelectorAll("a")
        .forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    closeMobileMenu
                );

            }
        );


    /* ESCAPE KEY */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                navigation.classList.contains(
                    "open"
                )
            ) {

                closeMobileMenu();

                menuToggle.focus();

            }

        }
    );

}



/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


if (
    "IntersectionObserver" in window &&
    !prefersReducedMotion
) {


    const revealObserver =
        new IntersectionObserver(
            (
                entries,
                observer
            ) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {

                threshold:
                    0.12,

                rootMargin:
                    "0px 0px -40px 0px"

            }
        );


    revealElements.forEach(
        (element) => {

            revealObserver.observe(
                element
            );

        }
    );


}
else {


    revealElements.forEach(
        (element) => {

            element.classList.add(
                "visible"
            );

        }
    );

}



/* =========================================================
   COPYRIGHT YEAR
   ========================================================= */

const currentYear =
    document.getElementById(
        "currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}



/* =========================================================
   CLOSE MOBILE MENU ON RESIZE
   ========================================================= */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 700
        ) {

            closeMobileMenu();

        }

    }
);



/* =========================================================
   DARK / LIGHT MODE
   ========================================================= */

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const themeIcon =
    themeToggle?.querySelector(
        ".theme-icon"
    );


const savedTheme =
    localStorage.getItem(
        "portfolio-theme"
    );


function setTheme(theme) {


    const isDark =
        theme === "dark";


    document.documentElement.classList.toggle(
        "dark",
        isDark
    );


    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-pressed",
            String(isDark)
        );


        themeToggle.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }


    if (themeIcon) {

        themeIcon.textContent =
            isDark
                ? "☀"
                : "◐";

    }

}


/* LOAD SAVED THEME */

if (
    savedTheme === "dark"
) {

    setTheme("dark");

}
else {

    setTheme("light");

}


/* CHANGE THEME */

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {

            const isDark =
                document.documentElement
                    .classList
                    .contains("dark");


            const nextTheme =
                isDark
                    ? "light"
                    : "dark";


            setTheme(
                nextTheme
            );


            localStorage.setItem(
                "portfolio-theme",
                nextTheme
            );

        }
    );

}



/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

const sections =
    document.querySelectorAll(
        "main section[id]"
    );


const navLinks =
    document.querySelectorAll(
        '.navigation a[href^="#"]'
    );


if (
    "IntersectionObserver" in window
) {


    const sectionObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach(
                    (entry) => {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }


                        navLinks.forEach(
                            (link) => {

                                link.classList.remove(
                                    "active"
                                );

                            }
                        );


                        const activeLink =
                            document.querySelector(
                                `.navigation a[href="#${entry.target.id}"]`
                            );


                        if (activeLink) {

                            activeLink.classList.add(
                                "active"
                            );

                        }

                    }
                );

            },
            {

                rootMargin:
                    "-35% 0px -55% 0px",

                threshold:
                    0

            }
        );


    sections.forEach(
        (section) => {

            sectionObserver.observe(
                section
            );

        }
    );

}