gsap.from(".block-1", {
    duration: 2,
    delay:1.5,
    x: -180,
    y: -100,
    scale: 2.,
    ease: "power2.out"
});


gsap.from(".block-2", {
    duration: 2,
    delay:1.5,
    x: -0,
    y: -300,
    scale: 1.3,
    ease: "power2.out"
});

gsap.from(".block-3", {
    duration: 2,
    delay:1.5,
    x: -580,
    y: 300,
    scale: 1.4,
    ease: "power2.out"
});

gsap.from(".block-4", {
    duration: 1.5,
    delay:1.5,
    x: 350,
    y: 160,
    scale: 1.8,
    ease: "power2.out"
});


gsap.to(".box", {
    duration: 5,
    // x: -180%,
    y: "-100%",
    // scale: 0,
    ease: "power2.out"
});

gsap.from(".circle-shape", {
    duration: 2.4,
    scale: 3,
    ease: "power2.out"
});

gsap.from(".circle-shape2", {
    duration: 2.4,
    scale: 0,
    delay:1.5,
    ease: "power2.out"
});

gsap.from(".circle-shape3", {
    duration: 2.8,
   delay:1.5,
    scale: 0,
    ease: "power2.out"
});

gsap.from(".navbar", {
    duration: 2.8,
   y:-100,
   opacity:0,
   delay:1,
    ease: "power2.out"
});

gsap.from(".site-logo", {
    duration: 2.8,
    delay:1,
   y:-100,
   opacity:0,
    ease: "power2.out"
});