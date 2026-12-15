/* ==========================================
   REGISTER GSAP PLUGINS
========================================== */

if (typeof gsap !== "undefined" &&
    typeof SplitText !== "undefined" &&
    typeof ScrollTrigger !== "undefined") {

    initialiseWebsite();

}


/* ==========================================
   INITIALISE WEBSITE
========================================== */

function initialiseWebsite() {

    // Register the required GSAP plugins
    gsap.registerPlugin(SplitText, ScrollTrigger);

    // Check the user's reduced motion preference
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ==========================================
       HERO TITLE MASKED REVEAL
    ========================================== */

    if (!reducedMotion) {

        SplitText.create(".hero-title", {

            // Split the H1 into individual words
            type: "words",

            // Create a mask around each word
            mask: "words",

            // Automatically re-split when required
            autoSplit: true,

            onSplit(self) {

                return gsap.from(self.words, {

                    // Start below the masking container
                    yPercent: 120,

                    // Start completely invisible
                    opacity: 0,

                    // Delay between each word
                    stagger: 0.12,

                    // Animation duration
                    duration: 1.1,

                    // Animation easing
                    ease: "power4.out"

                });

            }

        });

    }


    /* ==========================================
       SCROLL-TRIGGERED H2 ANIMATIONS
    ========================================== */

    if (!reducedMotion) {

        gsap.utils.toArray("h2").forEach(heading => {

            gsap.from(heading, {

                // Starting vertical position
                y: 50,

                // Starting opacity
                opacity: 0,

                duration: 1.5,

                ease: "power3.out",

                scrollTrigger: {

                    trigger: heading,

                    // Start when the heading enters the viewport
                    start: "top 85%",

                    // Only play the animation once
                    once: true

                }

            });

        });

    }


    /* ==========================================
       SELECT NAVIGATION ELEMENTS
    ========================================== */

    const siteHeader = document.querySelector(".site-header");

    const siteLogo = document.querySelector(".site-logo");

    const menuToggle = document.querySelector(".menu-toggle");

    const menuLabel = document.querySelector(".menu-label");

    const menuOverlay = document.querySelector(".menu-overlay");

    const menuCaption = document.querySelector(".menu-caption");

    const menuFooter = document.querySelector(".menu-footer");

    const menuLinks = gsap.utils.toArray(".menu-link");

    const menuLines = gsap.utils.toArray(".menu-line");

    const mainContent = document.querySelector("main");

    const siteFooter = document.querySelector(".site-footer");

    // Track whether the menu is open
    let menuOpen = false;


    /* ==========================================
       INITIAL NAVIGATION STATES
    ========================================== */

    siteHeader.classList.add("menu-enhanced");

    if (!reducedMotion) {

        siteHeader.classList.add("motion-enabled");

    }

    menuToggle.hidden = false;

    menuOverlay.inert = true;

    // Position the menu above the viewport
    gsap.set(menuOverlay, {

        yPercent: -100,

        visibility: "hidden"

    });

    // Position each link below its mask
    gsap.set(menuLinks, {

        yPercent: 120

    });

    // Hide the caption and footer
    gsap.set([menuCaption, menuFooter], {

        opacity: 0,

        y: 20

    });


    /* ==========================================
       NAVIGATION ANIMATION TIMELINE
    ========================================== */

    const menuTimeline = gsap.timeline({

        paused: true,

        onReverseComplete() {

            finishClosingMenu();

        }

    });

    menuTimeline

        // Slide the overlay into position
        .to(menuOverlay, {

            yPercent: 0,

            duration: 0.85,

            ease: "power4.inOut"

        }, 0)

        // Change the header colour
        .to(siteHeader, {

            color: getComputedStyle(document.documentElement)
                .getPropertyValue("--menu-foreground")
                .trim(),

            duration: 0.4,

            ease: "power2.out"

        }, 0.15)

        // Rotate the first hamburger line
        .to(menuLines[0], {

            y: 3.5,

            rotation: 45,

            duration: 0.4,

            ease: "power3.inOut"

        }, 0)

        // Rotate the second hamburger line
        .to(menuLines[1], {

            y: -3.5,

            rotation: -45,

            duration: 0.4,

            ease: "power3.inOut"

        }, 0)

        // Reveal the navigation links
        .to(menuLinks, {

            yPercent: 0,

            duration: 0.9,

            stagger: 0.09,

            ease: "power4.out"

        }, 0.35)

        // Reveal the caption
        .to(menuCaption, {

            y: 0,

            opacity: 1,

            duration: 0.6,

            ease: "power3.out"

        }, 0.4)

        // Reveal the navigation footer
        .to(menuFooter, {

            y: 0,

            opacity: 1,

            duration: 0.6,

            ease: "power3.out"

        }, 0.65);


    /* ==========================================
       OPEN NAVIGATION
    ========================================== */

    function openMenu() {

        menuOpen = true;

        menuToggle.setAttribute("aria-expanded", "true");

        menuLabel.textContent = "Close";

        document.body.classList.add("menu-open");

        siteHeader.classList.add("menu-active");

        // Disable background interaction
        mainContent.inert = true;

        siteFooter.inert = true;

        // Enable navigation interaction
        menuOverlay.inert = false;

        gsap.set(menuOverlay, {

            visibility: "visible"

        });

        // Skip animation for reduced motion
        if (reducedMotion) {

            menuTimeline.progress(1).pause();

        } else {

            menuTimeline.timeScale(1).play();

        }

    }


    /* ==========================================
       FINISH CLOSING NAVIGATION
    ========================================== */

    function finishClosingMenu() {

        if (menuOpen) {
            return;
        }

        gsap.set(menuOverlay, {

            visibility: "hidden"

        });

        document.body.classList.remove("menu-open");

        siteHeader.classList.remove("menu-active");

        mainContent.inert = false;

        siteFooter.inert = false;

        // Recalculate scroll-trigger positions
        ScrollTrigger.refresh();

    }


    /* ==========================================
       CLOSE NAVIGATION
    ========================================== */

    function closeMenu(returnFocus = true, immediate = false) {

        menuOpen = false;

        menuToggle.setAttribute("aria-expanded", "false");

        menuLabel.textContent = "Menu";

        // Restore keyboard focus
        if (returnFocus) {

            menuToggle.focus({

                preventScroll: true

            });

        }

        menuOverlay.inert = true;

        // Close immediately when required
        if (
            reducedMotion ||
            immediate ||
            menuTimeline.progress() === 0
        ) {

            menuTimeline.progress(0).pause();

            finishClosingMenu();

        } else {

            // Play the closing animation faster
            menuTimeline.timeScale(1.5).reverse();

        }

    }


    /* ==========================================
       MENU TOGGLE EVENT
    ========================================== */

    menuToggle.addEventListener("click", () => {

        if (menuOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });


    /* ==========================================
       SMOOTH ANCHOR NAVIGATION
    ========================================== */

    function navigateToSection(event, link) {

        // Preserve modified click behaviour
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const target = document.getElementById(
            link.hash.slice(1)
        );

        if (!target) {
            return;
        }

        event.preventDefault();

        // Close the menu before scrolling
        if (menuOpen) {

            closeMenu(true, true);

        }

        // Update the URL
        if (window.location.hash !== link.hash) {

            history.pushState(null, "", link.hash);

        }

        // Move focus to the destination
        target.setAttribute("tabindex", "-1");

        target.focus({

            preventScroll: true

        });

        // Scroll to the selected section
        target.scrollIntoView({

            behavior: reducedMotion ? "instant" : "smooth",

            block: "start"

        });

    }

    menuLinks.forEach(link => {

        link.addEventListener("click", event => {

            navigateToSection(event, link);

        });

    });

    siteLogo.addEventListener("click", event => {

        navigateToSection(event, siteLogo);

    });

    const backToTop = document.querySelector(
        '.site-footer a[href="#home"]'
    );

    backToTop.addEventListener("click", event => {

        navigateToSection(event, backToTop);

    });


    /* ==========================================
       KEYBOARD ACCESSIBILITY
    ========================================== */

    document.addEventListener("keydown", event => {

        // Close the navigation using Escape
        if (event.key === "Escape" && menuOpen) {

            event.preventDefault();

            closeMenu();

        }

        // Keep keyboard focus within the menu
        if (event.key === "Tab" && menuOpen) {

            const focusableElements = [

                siteLogo,

                menuToggle,

                ...menuLinks

            ];

            const firstElement = focusableElements[0];

            const lastElement =
                focusableElements[focusableElements.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {

                event.preventDefault();

                lastElement.focus();

            }

            if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {

                event.preventDefault();

                firstElement.focus();

            }

        }

    });


    /* ==========================================
       NAVIGATION LINK HOVER ANIMATIONS
    ========================================== */

    if (!reducedMotion) {

        menuLinks.forEach(link => {

            const text = link.querySelector(".menu-text");

            const arrow = link.querySelector(".menu-arrow");

            let isHovered = false;

            let isFocused = false;

            const hoverTimeline = gsap.timeline({

                paused: true

            });

            hoverTimeline

                .to(text, {

                    x: 20,

                    duration: 0.4,

                    ease: "power3.out"

                }, 0)

                .to(arrow, {

                    x: 0,

                    opacity: 1,

                    duration: 0.4,

                    ease: "power3.out"

                }, 0);

            function updateHoverAnimation() {

                if (isHovered || isFocused) {

                    hoverTimeline.play();

                } else {

                    hoverTimeline.reverse();

                }

            }

            link.addEventListener("mouseenter", () => {

                isHovered = true;

                updateHoverAnimation();

            });

            link.addEventListener("mouseleave", () => {

                isHovered = false;

                updateHoverAnimation();

            });

            link.addEventListener("focus", () => {

                isFocused = true;

                updateHoverAnimation();

            });

            link.addEventListener("blur", () => {

                isFocused = false;

                updateHoverAnimation();

            });

        });

    }


    /* ==========================================
       NEW EFFECT 01
       ANIMATED NUMBER COUNTERS
    ========================================== */

    if (!reducedMotion) {

        // Format numbers using UK conventions
        const numberFormatter = new Intl.NumberFormat("en-GB");

        // Select all animated counter elements
        gsap.utils.toArray(".counter").forEach(counter => {

            // Read the final number from the data attribute
            const targetValue = Number(counter.dataset.target);

            if (!Number.isFinite(targetValue)) {
                return;
            }

            // Create an object for GSAP to animate
            const counterObject = {

                value: 0

            };

            // Display zero before the animation starts
            counter.textContent = "0";

            // Animate the object's numeric value
            gsap.to(counterObject, {

                value: targetValue,

                duration: 2.2,

                ease: "power2.out",

                // Only display whole numbers
                snap: {

                    value: 1

                },

                scrollTrigger: {

                    // Use the associated statistic as the trigger
                    trigger: counter.closest(".stat-item"),

                    // Start when it enters the viewport
                    start: "top 85%",

                    // Only run the counter once
                    once: true

                },

                // Update the displayed number
                onUpdate() {

                    counter.textContent = numberFormatter.format(
                        Math.round(counterObject.value)
                    );

                },

                // Ensure the final number is exact
                onComplete() {

                    counter.textContent = numberFormatter.format(
                        targetValue
                    );

                }

            });

        });

    }


    /* ==========================================
       NEW EFFECT 02
       MASKED IMAGE REVEALS
    ========================================== */

    if (!reducedMotion) {

        // Select all image masking containers
        gsap.utils.toArray(".image-reveal").forEach(wrapper => {

            const image = wrapper.querySelector("img");

            if (!image) {
                return;
            }

            // Create a scroll-triggered timeline
            const revealTimeline = gsap.timeline({

                scrollTrigger: {

                    trigger: wrapper,

                    start: "top 85%",

                    once: true

                }

            });

            revealTimeline

                // Reveal the image from bottom to top
                .fromTo(wrapper, {

                    // Initially hide the entire image
                    clipPath: "inset(100% 0% 0% 0%)"

                }, {

                    // Reveal the entire image
                    clipPath: "inset(0% 0% 0% 0%)",

                    duration: 1.3,

                    ease: "power4.inOut"

                }, 0)

                // Simultaneously zoom out the image
                .fromTo(image, {

                    scale: 1.3

                }, {

                    scale: 1,

                    duration: 1.6,

                    ease: "power3.out"

                }, 0);

        });

    }


    /* ==========================================
       NEW EFFECT 03
       PARALLAX IMAGERY
    ========================================== */

    if (!reducedMotion) {

        // Select all parallax containers
        gsap.utils.toArray(".parallax-wrapper").forEach(wrapper => {

            const image = wrapper.querySelector(".parallax-image");

            if (!image) {
                return;
            }

            // Move the image vertically within its container
            gsap.fromTo(image, {

                // Initial image position
                yPercent: -10

            }, {

                // Final image position
                yPercent: 10,

                // Keep movement linear
                ease: "none",

                scrollTrigger: {

                    trigger: wrapper,

                    // Begin as the image enters the viewport
                    start: "top bottom",

                    // Finish as the image leaves the viewport
                    end: "bottom top",

                    // Link the animation to scrolling
                    scrub: 1,

                    // Recalculate on viewport changes
                    invalidateOnRefresh: true

                }

            });

        });

    }


    /* ==========================================
       NEW EFFECT 04
       HORIZONTAL SCROLLING PROJECTS
    ========================================== */

    // Enable responsive GSAP animations
    const media = gsap.matchMedia();

    media.add({

        // Only enable the pinned gallery on suitable screens
        desktop: "(min-width: 901px) and (min-height: 650px)",

        // Respect the user's reduced motion preference
        reduceMotion: "(prefers-reduced-motion: reduce)"

    }, context => {

        const { desktop, reduceMotion } = context.conditions;

        // Retain the normal grid layout on smaller screens
        if (!desktop || reduceMotion) {
            return;
        }

        const horizontalSection = document.querySelector(
            ".horizontal-scroll"
        );

        const horizontalViewport = horizontalSection.querySelector(
            ".horizontal-viewport"
        );

        const horizontalTrack = horizontalSection.querySelector(
            ".horizontal-track"
        );

        // Activate the horizontal layout
        horizontalSection.classList.add("is-horizontal");

        // Calculate the distance the gallery needs to travel
        function getScrollDistance() {

            const styles = getComputedStyle(horizontalViewport);

            const paddingLeft = parseFloat(styles.paddingLeft) || 0;

            const paddingRight = parseFloat(styles.paddingRight) || 0;

            const availableWidth =
                horizontalViewport.clientWidth -
                paddingLeft -
                paddingRight;

            return Math.max(

                0,

                horizontalTrack.scrollWidth - availableWidth

            );

        }

        // Use a normal layout if horizontal movement is unnecessary
        if (getScrollDistance() <= 0) {

            horizontalSection.classList.remove("is-horizontal");

            return;

        }

        // Animate the gallery horizontally
        gsap.to(horizontalTrack, {

            // Move the track towards the left
            x: () => -getScrollDistance(),

            // Keep the motion linear
            ease: "none",

            scrollTrigger: {

                trigger: horizontalSection,

                // Pin below the fixed header
                start: () => `top ${siteHeader.offsetHeight}px`,

                // Determine scroll length dynamically
                end: () => `+=${Math.max(1, getScrollDistance())}`,

                // Pin the gallery while scrolling
                pin: true,

                // Keep space for the pinned section
                pinSpacing: true,

                // Link horizontal movement to vertical scrolling
                scrub: 1,

                // Reduce pinning flicker
                anticipatePin: 1,

                // Recalculate on viewport changes
                invalidateOnRefresh: true

            }

        });

        // Clean up when the media query no longer matches
        return () => {

            horizontalSection.classList.remove("is-horizontal");

        };

    });


    /* ==========================================
       REFRESH SCROLLTRIGGER
    ========================================== */

    // Refresh once the page assets have loaded
    if (document.readyState === "complete") {

        ScrollTrigger.refresh();

    } else {

        window.addEventListener("load", () => {

            ScrollTrigger.refresh();

        }, {

            once: true

        });

    }

    // Refresh after web fonts have loaded
    if (document.fonts) {

        document.fonts.ready.then(() => {

            ScrollTrigger.refresh();

        });

    }

}