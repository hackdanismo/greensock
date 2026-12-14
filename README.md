# Greensock
Learning Greensock to understand animations for web pages and websites using GSAP.

## Include GSAP
Once a `HTML` document has been created, add the `GSAP` `CDN` link to the page before the closing `</body>` tag.

```html
    <!-- Add Greensock (GSAP) from CDN link -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
</body>
```

## Include ScrollTrigger
Once `GSAP` has been added, include the `CDN` script for the `ScrollTrigger` plugin. This must be the same version as the `GSAP` link. Add this before the closing `</body>` tag in the `HTML`.

```html
    <!-- Add Greensock (GSAP) from CDN link -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <!-- GSAP ScrollTrigger script to handle page scroll animations. Must be same version as GSAP -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/ScrollTrigger.min.js"></script>
</body>
</html>
```

Once this is added, include the plugin at the top of the `JavaScript` file.

```javascript
// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);
```

## Animations
How to add animations to elements using `GSAP`.

### Multiple Elements
Adding an animation to each `<h2>` title element. As the page scrolls and the heading is in the viewport, the heading appears, moving up `50px` and fading in.

```javascript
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
```