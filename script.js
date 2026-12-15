/* ==========================================
   REGISTER GSAP PLUGINS
========================================== */

// Register the SplitText and ScrollTrigger plugins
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

                // Start each word below its mask
                yPercent: 120,

                // Start each word invisible
                opacity: 0,

                // Delay between each word
                stagger: 0.12,

                // Animation duration
                duration: 1.1,

                // Start quickly and gradually slow down
                ease: "power4.out"

            });

        }

    });


    /* ==========================================
       SCROLL-TRIGGERED H2 ANIMATIONS
    ========================================== */

    // Select all H2 headings and loop through them
    gsap.utils.toArray("h2").forEach(heading => {

        gsap.from(heading, {

            // Start 50 pixels below the original position
            y: 50,

            // Start completely invisible
            opacity: 0,

            // Animation duration
            duration: 1.5,

            // Animation easing
            ease: "power3.out",

            // Configure the scroll trigger
            scrollTrigger: {

                // Use the current heading as the trigger
                trigger: heading,

                // Trigger when the heading enters the viewport
                start: "top 85%"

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


// Track whether the menu is currently open
let menuOpen = false;


/* ==========================================
   INITIAL NAVIGATION STATES
========================================== */

// Enable the enhanced navigation styles
siteHeader.classList.add("menu-enhanced");

// Display the menu toggle button
menuToggle.hidden = false;

// Disable interaction with the closed menu
menuOverlay.inert = true;


// Position the menu above the viewport
gsap.set(menuOverlay, {

    yPercent: -100,

    visibility: "hidden"

});


// Position the links below their masking containers
gsap.set(menuLinks, {

    yPercent: 120

});


// Hide the navigation caption and footer
gsap.set([menuCaption, menuFooter], {

    opacity: 0,

    y: 20

});


/* ==========================================
   NAVIGATION ANIMATION TIMELINE
========================================== */

// Create a paused timeline that can play and reverse
const menuTimeline = gsap.timeline({

    paused: true,

    // Execute when the closing animation finishes
    onReverseComplete() {

        finishClosingMenu();

    }

});


// Add animations to the timeline
menuTimeline


    /* ------------------------------------------
       FULLSCREEN OVERLAY
    ------------------------------------------ */

    .to(menuOverlay, {

        // Move the overlay into the viewport
        yPercent: 0,

        duration: 0.85,

        ease: "power4.inOut"

    }, 0)


    /* ------------------------------------------
       HEADER COLOUR
    ------------------------------------------ */

    .to(siteHeader, {

        // Match the fullscreen menu text colour
        color: "var(--menu-foreground)",

        duration: 0.4,

        ease: "power2.out"

    }, 0.15)


    /* ------------------------------------------
       FIRST HAMBURGER LINE
    ------------------------------------------ */

    .to(menuLines[0], {

        // Move the line down to the centre
        y: 3.5,

        // Rotate into the first half of the cross
        rotation: 45,

        duration: 0.4,

        ease: "power3.inOut"

    }, 0)


    /* ------------------------------------------
       SECOND HAMBURGER LINE
    ------------------------------------------ */

    .to(menuLines[1], {

        // Move the line up to the centre
        y: -3.5,

        // Rotate into the second half of the cross
        rotation: -45,

        duration: 0.4,

        ease: "power3.inOut"

    }, 0)


    /* ------------------------------------------
       MASKED NAVIGATION LINK REVEAL
    ------------------------------------------ */

    .to(menuLinks, {

        // Move each link into its visible area
        yPercent: 0,

        // Duration of each link animation
        duration: 0.9,

        // Delay between each link
        stagger: 0.09,

        ease: "power4.out"

    }, 0.35)


    /* ------------------------------------------
       NAVIGATION CAPTION
    ------------------------------------------ */

    .to(menuCaption, {

        y: 0,

        opacity: 1,

        duration: 0.6,

        ease: "power3.out"

    }, 0.4)


    /* ------------------------------------------
       NAVIGATION FOOTER
    ------------------------------------------ */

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

    // Update the current menu state
    menuOpen = true;

    // Update the button's accessibility state
    menuToggle.setAttribute("aria-expanded", "true");

    // Change the button label
    menuLabel.textContent = "Close";

    // Prevent the background from scrolling
    document.body.classList.add("menu-open");

    // Disable interaction with the background
    mainContent.inert = true;
    siteFooter.inert = true;

    // Enable interaction with the navigation
    menuOverlay.inert = false;

    // Make the navigation visible
    gsap.set(menuOverlay, {

        visibility: "visible"

    });

    // Respect the reduced motion preference
    if (reducedMotion) {

        // Jump directly to the final animation state
        menuTimeline.progress(1).pause();

    } else {

        // Play the opening animation at normal speed
        menuTimeline.timeScale(1).play();

    }

}


/* ==========================================
   FINISH CLOSING NAVIGATION
========================================== */

function finishClosingMenu() {

    // Do not hide the menu if it has reopened
    if (menuOpen) {
        return;
    }

    // Hide the navigation overlay
    gsap.set(menuOverlay, {

        visibility: "hidden"

    });

    // Restore normal page scrolling
    document.body.classList.remove("menu-open");

    // Restore interaction with the page
    mainContent.inert = false;
    siteFooter.inert = false;

    // Recalculate ScrollTrigger positions
    ScrollTrigger.refresh();

}


/* ==========================================
   CLOSE NAVIGATION
========================================== */

function closeMenu(returnFocus = true, immediate = false) {

    // Update the current menu state
    menuOpen = false;

    // Update the button's accessibility state
    menuToggle.setAttribute("aria-expanded", "false");

    // Restore the button label
    menuLabel.textContent = "Menu";

    // Return keyboard focus to the toggle button
    if (returnFocus) {

        menuToggle.focus({
            preventScroll: true
        });

    }

    // Disable interaction with the navigation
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

        // Reverse the timeline at 1.5 times normal speed
        menuTimeline.timeScale(1.5).reverse();

    }

}


/* ==========================================
   MENU TOGGLE CLICK EVENT
========================================== */

menuToggle.addEventListener("click", () => {

    if (menuOpen) {

        closeMenu();

    } else {

        openMenu();

    }

});


/* ==========================================
   NAVIGATION LINK CLICK EVENTS
========================================== */

menuLinks.forEach(link => {

    link.addEventListener("click", event => {

        // Allow modified clicks to behave normally
        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {

            return;

        }

        // Select the destination section
        const target = document.getElementById(

            link.hash.slice(1)

        );

        // Close the menu immediately so anchor scrolling works
        closeMenu(true, true);

        // Move keyboard focus to the selected section
        if (target) {

            target.setAttribute("tabindex", "-1");

            target.focus({

                preventScroll: true

            });

        }

    });

});


/* ==========================================
   LOGO CLICK EVENT
========================================== */

siteLogo.addEventListener("click", () => {

    if (menuOpen) {

        closeMenu(false, true);

    }

});


/* ==========================================
   KEYBOARD ACCESSIBILITY
========================================== */

document.addEventListener("keydown", event => {

    // Close the menu using the Escape key
    if (event.key === "Escape" && menuOpen) {

        event.preventDefault();

        closeMenu();

    }

    // Keep keyboard focus inside the open navigation
    if (event.key === "Tab" && menuOpen) {

        const focusableElements = [

            siteLogo,

            menuToggle,

            ...menuLinks

        ];

        const firstElement = focusableElements[0];

        const lastElement =
            focusableElements[focusableElements.length - 1];


        // Shift + Tab from the first element
        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();

            lastElement.focus();

        }


        // Tab from the last element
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

    // Loop through each navigation link
    menuLinks.forEach(link => {

        // Select the text and arrow inside the current link
        const text = link.querySelector(".menu-text");

        const arrow = link.querySelector(".menu-arrow");

        // Track hover and keyboard focus independently
        let isHovered = false;

        let isFocused = false;


        // Create a separate timeline for each link
        const hoverTimeline = gsap.timeline({

            paused: true

        });


        // Create the hover animation
        hoverTimeline

            // Move the navigation text to the right
            .to(text, {

                x: 20,

                duration: 0.4,

                ease: "power3.out"

            }, 0)


            // Reveal and slide the arrow into position
            .to(arrow, {

                x: 0,

                opacity: 1,

                duration: 0.4,

                ease: "power3.out"

            }, 0);


        // Control the hover timeline
        function updateHoverAnimation() {

            if (isHovered || isFocused) {

                hoverTimeline.play();

            } else {

                hoverTimeline.reverse();

            }

        }


        // Mouse enters the navigation link
        link.addEventListener("mouseenter", () => {

            isHovered = true;

            updateHoverAnimation();

        });


        // Mouse leaves the navigation link
        link.addEventListener("mouseleave", () => {

            isHovered = false;

            updateHoverAnimation();

        });


        // Keyboard focus enters the navigation link
        link.addEventListener("focus", () => {

            isFocused = true;

            updateHoverAnimation();

        });


        // Keyboard focus leaves the navigation link
        link.addEventListener("blur", () => {

            isFocused = false;

            updateHoverAnimation();

        });

    });

}

/**
// Animate a heading on the page load
gsap.from("h1", {
    // Starting position of the heading, 50px below end position
    y: 50,
    // Heading has full opacity and this reduces as the animation runs
    opacity: 0,
    // Run the animation for 1.5 seconds
    duration: 1.5,
    // Easing animation selection
    ease: "power3.out"
});

// Use GSAP to select the element and animate towards a new state.
gsap.to(".box", {
    // Move the element horizontally by 200 pixels
    x: 200,
    // The element does not move vertically
    y: 0,
    // The element rotates 360 degrees as it moves horizontally
    rotate: 360,
    // Original size, but increase value if the element needs to grow as it animates
    scale: 1.5,
    // Run the animation for two seconds
    duration: 2
});

// Use GSAP to select the element and animate from the state.
gsap.from(".box-two", {
    // Animation will trigger when the element is in the viewport on page scroll using ScrollTrigger
    scrollTrigger: ".box-two",
    // The starting position of the box element, which is off-screen
    x: -200,
    // The element starts at full opacity and is hidden initially
    opacity: 0,
    // Run the animation for 1.5 seconds
    duration: 1.5
});

// Use GSAP to link animation directly to page scrollbar
gsap.to(".box-three", {
    // Move the element horizontally by 200 pixels
    x: 200,
    // The element rotates 360 degrees as it moves horizontally
    rotation: 360,
    // Original size, but increase value if the element needs to grow as it animates
    scale: 1.5,
    scrollTrigger: {
        // Element that triggers the animation
        trigger: ".box-three",
        // Where the animation starts
        start: "top 80%",
        // Where the animation ends
        end: "top 20%",
        // Links animation to scrolling up/down the page
        scrub: true,
        // Add smooth animation catch-up
        scrub: 1,
        // Displays debugging markers (development)
        //markers: true,
        // Hold the element in place while scrolling
        pin: true
    }
});
**/