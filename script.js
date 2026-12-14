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