gsap.registerPlugin(ScrollTrigger);

// Parallax icon
gsap.to('.parallax-icon',{
    x:'70vw',
    y:'60vh',
    scale:1.15,
    rotate:360,
    duration:1,
    scrollTrigger:{
        trigger:'body',
        start:'top top',
        end:'bottom bottom',
        scrub:2
    }
});

// Cards animation
gsap.from('.card-section .card-container .card',{
    opacity:0,
    y:60,
    stagger:0.4,
    ease: "power2.out",
    scrollTrigger:{
        trigger:'body',
        start:'top 80%',
        end:'bottom 70%',
        scrub:2
    }
});
