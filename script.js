// Register the SplitText plugin
gsap.registerPlugin(SplitText);
// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    SplitText.create(".hero-title", {
        type: "words",
        mask: "words",
        autoSplit: true,

        onSplit(self) {
            return gsap.from(self.words, {
                yPercent: 120,
                opacity: 0,
                stagger: 0.12,
                duration: 1.1,
                ease: "power4.out"
            });
        }
    });
}

// Select all h2 heading elements on the page and loop through each one
gsap.utils.toArray("h2").forEach(heading => {
    // Animate the current heading from the specified values to its original state
    gsap.from(heading, {
        // Start the heading 50 pixels below its original position
        y: 50,
        // Start the heading completely invisible
        opacity: 0,
        // Run the animation for 1.5 seconds
        duration: 1.5,
        // Start the animation quickly and gradually slow down
        ease: "power3.out",
        // Configure the scroll-triggered animation, this runs as the page scrolls
        scrollTrigger: {
            // Use the current heading as the scroll trigger
            trigger: heading,
            // Start when the top of the heading reaches 85% down the viewport
            start: "top 85%"
        }
    });
});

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