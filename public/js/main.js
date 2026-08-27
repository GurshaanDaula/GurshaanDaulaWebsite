/* =========================================================
   GURSHAAN DAULA — PERSONAL UNIVERSE
========================================================= */

gsap.registerPlugin(ScrollTrigger);


const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const isMobile =
    window.matchMedia(
        "(max-width: 800px)"
    ).matches;


/* =========================================================
   PRELOADER — CINEMATIC BOOT
========================================================= */

document.body.classList.add(
    "loading"
);


const loaderPercent =
    document.getElementById(
        "loaderPercent"
    );


const loaderFill =
    document.querySelector(
        ".loader-progress-fill"
    );


const bootLines =
    document.querySelectorAll(
        ".boot-log-line"
    );


const skipLaunch =
    document.getElementById(
        "skipLaunch"
    );


let fakeProgress = 0;

let launchTriggered = false;


function updateBootLog(
    progress
) {

    let activeIndex = 0;


    if (progress >= 15) {
        activeIndex = 1;
    }

    if (progress >= 32) {
        activeIndex = 2;
    }

    if (progress >= 50) {
        activeIndex = 3;
    }

    if (progress >= 68) {
        activeIndex = 4;
    }

    if (progress >= 87) {
        activeIndex = 5;
    }


    bootLines.forEach(
        (line, index) => {

            line.classList.toggle(
                "active",
                index === activeIndex
            );


            line.classList.toggle(
                "complete",
                index < activeIndex
            );

        }
    );

}


function updateLoader() {

    const increment =
        Math.floor(
            Math.random() * 4
        ) + 1;


    fakeProgress += increment;


    if (fakeProgress > 100) {
        fakeProgress = 100;
    }


    loaderPercent.textContent =
        `${fakeProgress}%`;


    loaderFill.style.width =
        `${fakeProgress}%`;


    updateBootLog(
        fakeProgress
    );

}


function finishLoading() {

    if (launchTriggered) {
        return;
    }


    launchTriggered = true;

    fakeProgress = 100;


    loaderPercent.textContent =
        "100%";


    loaderFill.style.width =
        "100%";


    updateBootLog(
        100
    );


    clearInterval(
        loadingInterval
    );


    setTimeout(
        launchWebsite,
        250
    );

}


const loadingInterval = []
setInterval(
    () => {

        updateLoader();


        if (
            fakeProgress >= 100
        ) {

            finishLoading();

        }

    },
    110
);


if (skipLaunch) {

    skipLaunch.addEventListener(
        "click",
        finishLoading
    );

}


function launchWebsite() {

    const tl =
        gsap.timeline({
            defaults: {
                ease:
                    "power3.inOut"
            }
        });


    tl.to(
        ".loader-symbol",
        {
            scale: 2.4,
            rotate: 180,
            opacity: 0,

            duration: .9
        }
    );


    tl.to(
        ".loader-copy",
        {
            opacity: 0,
            scale: .95,

            duration: .5
        },
        "-=.55"
    );


    tl.to(
        ".preloader",
        {
            clipPath:
                "circle(0% at 50% 50%)",

            duration: 1.2,

            ease:
                "expo.inOut"
        }
    );


    tl.set(
        ".preloader",
        {
            display: "none"
        }
    );


    tl.call(
        () => {

            document.body
                .classList
                .remove(
                    "loading"
                );


            startHeroAnimation();

        }
    );

}

/* =========================================================
   HERO INTRO
========================================================= */

function startHeroAnimation() {

    if (prefersReducedMotion) {
        return;
    }

    const tl =
        gsap.timeline();


    tl.from(
        ".hero-grid",
        {
            opacity: 0,
            scale: 1.15,
            duration: 2,
            ease: "power3.out"
        }
    );


    tl.from(
        ".hero-eyebrow",
        {
            opacity: 0,
            y: 15,
            duration: .8
        },
        "-=1.5"
    );


    tl.from(
        ".hero-name .line-one",
        {
            yPercent: 120,
            opacity: 0,
            rotate: 3,
            duration: 1.4,
            ease: "power4.out"
        },
        "-=1.1"
    );


    tl.from(
        ".hero-name .line-two",
        {
            yPercent: 120,
            opacity: 0,
            rotate: -3,
            duration: 1.4,
            ease: "power4.out"
        },
        "-=1.1"
    );


    tl.from(
        ".hero-bottom",
        {
            opacity: 0,
            y: 35,
            duration: 1
        },
        "-=.65"
    );


    tl.from(
        ".hero-system",
        {
            opacity: 0,
            scale: .6,
            rotate: -30,
            duration: 2,
            ease: "expo.out"
        },
        "-=1.5"
    );


    tl.from(
        ".scroll-cue",
        {
            opacity: 0,
            y: 15,
            duration: .7
        },
        "-=.5"
    );

}


/* =========================================================
   STARFIELD
========================================================= */

const canvas =
    document.getElementById("spaceCanvas");

const ctx =
    canvas.getContext("2d");


let width;
let height;

let stars = [];

const STAR_COUNT =
    window.innerWidth < 800
        ? 45
        : 180;

class Star {

    constructor() {
        this.reset(true);
    }


    reset(initial = false) {

        this.x =
            Math.random() *
            window.innerWidth;

        this.y =
            initial
                ? Math.random() *
                window.innerHeight
                : -10;

        this.size =
            Math.random() *
            1.35 + .15;

        this.speed =
            Math.random() *
            .12 + .025;

        this.alpha =
            Math.random() *
            .7 + .15;

        this.twinkle =
            Math.random() *
            .015 + .003;

        this.direction =
            Math.random() > .5
                ? 1
                : -1;

    }


    update() {

        this.y += this.speed;

        this.alpha +=
            this.twinkle *
            this.direction;

        if (
            this.alpha > .85 ||
            this.alpha < .1
        ) {
            this.direction *= -1;
        }


        if (
            this.y >
            window.innerHeight + 10
        ) {
            this.reset();
        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,255,255,${this.alpha})`;

        ctx.fill();

    }

}


function resizeCanvas() {

    width =
        canvas.width =
        window.innerWidth *
        window.devicePixelRatio;

    height =
        canvas.height =
        window.innerHeight *
        window.devicePixelRatio;

    canvas.style.width =
        `${window.innerWidth}px`;

    canvas.style.height =
        `${window.innerHeight}px`;

    ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
    );

}


function createStars() {

    stars = [];

    for (
        let i = 0;
        i < STAR_COUNT;
        i++
    ) {

        stars.push(
            new Star()
        );

    }

}


function animateStars() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    stars.forEach(
        star => {

            star.update();
            star.draw();

        }
    );


    requestAnimationFrame(
        animateStars
    );

}


resizeCanvas();
createStars();

if (!prefersReducedMotion) {
    animateStars();
}


window.addEventListener(
    "resize",
    () => {

        resizeCanvas();
        createStars();

    }
);


/* =========================================================
   SHOOTING STARS
========================================================= */

function createShootingStar() {

    if (prefersReducedMotion) {
        return;
    }


    const star =
        document.createElement("div");


    star.style.position =
        "fixed";

    star.style.width =
        "120px";

    star.style.height =
        "1px";

    star.style.zIndex =
        "2";

    star.style.pointerEvents =
        "none";

    star.style.background =
        "linear-gradient(90deg, rgba(255,255,255,.9), transparent)";

    star.style.top =
        `${Math.random() * 55}%`;

    star.style.left =
        `${20 + Math.random() * 70}%`;

    star.style.transform =
        "rotate(-30deg)";

    star.style.opacity =
        "0";


    document.body.appendChild(
        star
    );


    gsap.timeline({
        onComplete() {
            star.remove();
        }
    })

        .to(
            star,
            {
                opacity: 1,
                duration: .12
            }
        )

        .to(
            star,
            {
                x: -400,
                y: 230,
                opacity: 0,
                duration: 1.4,
                ease: "power2.in"
            }
        );

}


if (!isMobile) {

    setInterval(
        createShootingStar,
        6000
    );

}


/* =========================================================
   CURSOR
========================================================= */

const cursorDot =
    document.querySelector(
        ".cursor-dot"
    );

const cursorRing =
    document.querySelector(
        ".cursor-ring"
    );


if (
    window.matchMedia(
        "(pointer: fine)"
    ).matches
) {

    window.addEventListener(
        "mousemove",
        event => {

            gsap.set(
                cursorDot,
                {
                    x: event.clientX,
                    y: event.clientY
                }
            );


            gsap.to(
                cursorRing,
                {
                    x: event.clientX,
                    y: event.clientY,
                    duration: .25,
                    ease: "power2.out"
                }
            );

        }
    );


    document
        .querySelectorAll(
            "a, button, .project, .currently-card"
        )
        .forEach(element => {

            element.addEventListener(
                "mouseenter",
                () => {

                    cursorRing.classList.add(
                        "active"
                    );

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    cursorRing.classList.remove(
                        "active"
                    );

                }
            );

        });

}


/* =========================================================
   ROLE SWITCHER
========================================================= */

const roles =
    document.querySelectorAll(
        ".role"
    );

let currentRole = 0;


setInterval(() => {

    roles[currentRole]
        .classList.remove(
            "active"
        );


    currentRole =
        (currentRole + 1) %
        roles.length;


    roles[currentRole]
        .classList.add(
            "active"
        );

}, 2500);


/* =========================================================
   NAVIGATION
========================================================= */

const header =
    document.querySelector(
        ".site-header"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 50
        ) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileButton =
    document.querySelector(
        ".mobile-menu-button"
    );

const mobileMenu =
    document.querySelector(
        ".mobile-menu"
    );


mobileButton.addEventListener(
    "click",
    () => {

        mobileMenu.classList.toggle(
            "open"
        );

    }
);


document
    .querySelectorAll(
        ".mobile-menu a"
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                mobileMenu.classList.remove(
                    "open"
                );

            }
        );

    });


/* =========================================================
   SCROLL PROGRESS
========================================================= */

const progressBar =
    document.querySelector(
        ".scroll-progress-bar"
    );


window.addEventListener(
    "scroll",
    () => {

        const scrollTop =
            document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;


        const progress =
            scrollTop /
            scrollHeight *
            100;


        progressBar.style.width =
            `${progress}%`;

    }
);


/* =========================================================
   SCROLL REVEALS
========================================================= */

if (!prefersReducedMotion) {

    gsap.utils
        .toArray(
            ".section-heading"
        )
        .forEach(heading => {

            gsap.from(
                heading,
                {
                    scrollTrigger: {
                        trigger: heading,
                        start: "top 82%"
                    },

                    y: 75,
                    opacity: 0,

                    duration: 1.25,

                    ease: "power3.out"
                }
            );

        });


    gsap.utils
        .toArray(
            ".principle"
        )
        .forEach(
            (item, index) => {

                gsap.from(
                    item,
                    {
                        scrollTrigger: {
                            trigger: item,
                            start: "top 90%"
                        },

                        x: 40,
                        opacity: 0,

                        duration: .9,

                        delay:
                            index * .08
                    }
                );

            }
        );

}


/* =========================================================
   HERO PARALLAX
========================================================= */

if (
    !prefersReducedMotion &&
    !isMobile
) {
    gsap.to(
        ".hero-name",
        {
            yPercent: 22,

            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        }
    );


    gsap.to(
        ".hero-system",
        {
            rotate: 85,
            scale: 1.2,
            yPercent: 25,

            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 1.2
            }
        }
    );

}


/* =========================================================
   ABOUT ANIMATIONS
========================================================= */

if (!prefersReducedMotion) {

    gsap.from(
        ".portrait-frame",
        {
            scrollTrigger: {
                trigger: ".about-layout",
                start: "top 75%"
            },

            scale: .8,
            opacity: 0,
            rotate: -4,

            duration: 1.4,

            ease: "power3.out"
        }
    );


    gsap.to(
        ".orbit-a",
        {
            rotation: "+=360",

            duration: 30,

            repeat: -1,

            ease: "none"
        }
    );


    gsap.to(
        ".orbit-b",
        {
            rotation: "-=360",

            duration: 45,

            repeat: -1,

            ease: "none"
        }
    );


    gsap.from(
        ".about-copy",
        {
            scrollTrigger: {
                trigger: ".about-copy",
                start: "top 75%"
            },

            x: 70,
            opacity: 0,

            duration: 1.3
        }
    );

}


/* =========================================================
   INTERLUDE
========================================================= */

if (!prefersReducedMotion) {

    gsap.fromTo(
        ".interlude-planet",
        {
            yPercent: 50,
            scale: .75
        },
        {
            yPercent: -10,
            scale: 1.15,

            scrollTrigger: {
                trigger: ".interlude",
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        }
    );


    gsap.from(
        ".interlude h2",
        {
            scrollTrigger: {
                trigger: ".interlude",
                start: "top 60%"
            },

            opacity: 0,
            y: 60,

            duration: 1.4
        }
    );

}


/* =========================================================
   EXPERIENCE TIMELINE
========================================================= */

const timelineItems =
    document.querySelectorAll(
        ".timeline-item"
    );


timelineItems.forEach(
    item => {

        ScrollTrigger.create({

            trigger: item,

            start: "top 60%",

            onEnter: () => {
                item.classList.add(
                    "active"
                );
            },

            onEnterBack: () => {
                item.classList.add(
                    "active"
                );
            }

        });

    }
);


if (!prefersReducedMotion) {

    gsap.to(
        ".timeline-line-progress",
        {
            height: "100%",

            ease: "none",

            scrollTrigger: {
                trigger: ".timeline",
                start: "top 55%",
                end: "bottom 55%",
                scrub: true
            }
        }
    );


    timelineItems.forEach(
        item => {

            gsap.from(
                item.querySelector(
                    ".timeline-content"
                ),
                {
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%"
                    },

                    opacity: 0,
                    x: 60,

                    duration: 1
                }
            );

        }
    );

}


/* =========================================================
   PROJECT ANIMATIONS
========================================================= */

const projects =
    document.querySelectorAll(
        ".project"
    );


projects.forEach(project => {

    const visual =
        project.querySelector(
            ".project-visual"
        );


    if (!prefersReducedMotion) {

        gsap.from(
            project.querySelector(
                ".project-info"
            ),
            {
                scrollTrigger: {
                    trigger: project,
                    start: "top 70%"
                },

                y: 80,
                opacity: 0,

                duration: 1.2
            }
        );


        gsap.from(
            visual,
            {
                scrollTrigger: {
                    trigger: project,
                    start: "top 75%"
                },

                scale: .8,
                opacity: 0,
                rotate: 3,

                duration: 1.4,

                ease: "power3.out"
            }
        );


        gsap.to(
            visual,
            {
                yPercent: -8,

                scrollTrigger: {
                    trigger: project,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.1
                }
            }
        );

    }


    project.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 900 ||
                prefersReducedMotion
            ) {
                return;
            }


            const rect =
                project.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const rotateY =
                (
                    x /
                    rect.width -
                    .5
                ) * 4;


            const rotateX =
                (
                    y /
                    rect.height -
                    .5
                ) * -4;


            gsap.to(
                visual,
                {
                    rotateY,
                    rotateX,
                    duration: .5,

                    transformPerspective:
                        1000,

                    ease:
                        "power2.out"
                }
            );

        }
    );


    project.addEventListener(
        "mouseleave",
        () => {

            gsap.to(
                visual,
                {
                    rotateX: 0,
                    rotateY: 0,

                    duration: .7
                }
            );

        }
    );

});


/* =========================================================
   BLOOD CELLS
========================================================= */

if (!prefersReducedMotion) {

    document
        .querySelectorAll(
            ".cell"
        )
        .forEach(
            (cell, index) => {

                gsap.to(
                    cell,
                    {
                        x:
                            `random(-30,30)`,

                        y:
                            `random(-30,30)`,

                        rotation:
                            `random(-20,20)`,

                        duration:
                            4 + index,

                        yoyo: true,

                        repeat: -1,

                        ease:
                            "sine.inOut"
                    }
                );

            }
        );

}


/* =========================================================
   SKILL SOLAR SYSTEM
========================================================= */

if (!prefersReducedMotion) {

    gsap.to(
        ".skill-orbit.orbit-1",
        {
            rotation: "+=360",
            duration: 24,
            repeat: -1,
            ease: "none"
        }
    );


    gsap.to(
        ".skill-orbit.orbit-2",
        {
            rotation: "-=360",
            duration: 34,
            repeat: -1,
            ease: "none"
        }
    );


    gsap.to(
        ".skill-orbit.orbit-3",
        {
            rotation: "+=360",
            duration: 43,
            repeat: -1,
            ease: "none"
        }
    );


    gsap.to(
        ".skill-orbit.orbit-4",
        {
            rotation: "-=360",
            duration: 52,
            repeat: -1,
            ease: "none"
        }
    );


    gsap.from(
        ".skill-universe",
        {
            scrollTrigger: {
                trigger:
                    ".skill-universe",

                start:
                    "top 80%"
            },

            scale: .5,
            opacity: 0,

            duration: 1.8,

            ease:
                "expo.out"
        }
    );


    gsap.utils
        .toArray(
            ".skill-group"
        )
        .forEach(
            (group, index) => {

                gsap.from(
                    group,
                    {
                        scrollTrigger: {
                            trigger: group,
                            start: "top 88%"
                        },

                        opacity: 0,
                        y: 50,

                        duration: 1,

                        delay:
                            index % 2 *
                            .12
                    }
                );

            }
        );

}


/* =========================================================
   EDUCATION
========================================================= */

if (!prefersReducedMotion) {

    gsap.to(
        ".education-orbit",
        {
            rotation: 40,

            scrollTrigger: {
                trigger:
                    ".education-section",

                start:
                    "top bottom",

                end:
                    "bottom top",

                scrub: 1
            }
        }
    );


    document
        .querySelectorAll(
            ".education-card"
        )
        .forEach(card => {

            gsap.from(
                card,
                {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 87%"
                    },

                    opacity: 0,
                    x: 60,

                    duration: 1
                }
            );

        });

}


/* =========================================================
   CURRENTLY
========================================================= */

if (!prefersReducedMotion) {

    document
        .querySelectorAll(
            ".currently-card"
        )
        .forEach(
            (card, index) => {

                gsap.from(
                    card,
                    {
                        scrollTrigger: {
                            trigger: card,
                            start: "top 85%"
                        },

                        opacity: 0,
                        y: 80,

                        duration: 1.1,

                        delay:
                            index * .08
                    }
                );

            }
        );

}


/* =========================================================
   STATEMENT
========================================================= */

if (!prefersReducedMotion) {

    gsap.from(
        ".big-statement h2",
        {
            scrollTrigger: {
                trigger:
                    ".big-statement",

                start:
                    "top 60%"
            },

            scale: .8,
            opacity: 0,

            duration: 1.5,

            ease:
                "power3.out"
        }
    );

}


/* =========================================================
   CONTACT REVEAL
========================================================= */

if (!prefersReducedMotion) {

    gsap.from(
        ".contact-main h2",
        {
            scrollTrigger: {
                trigger:
                    ".contact-section",

                start:
                    "top 60%"
            },

            y: 120,
            opacity: 0,

            duration: 1.4,

            ease:
                "power4.out"
        }
    );


    gsap.from(
        ".contact-cta",
        {
            scrollTrigger: {
                trigger:
                    ".contact-section",

                start:
                    "top 50%"
            },

            scaleX: .2,
            opacity: 0,

            transformOrigin:
                "left center",

            duration: 1.1
        }
    );

}


/* =========================================================
   MOUSE SPACE PARALLAX
========================================================= */

window.addEventListener(
    "mousemove",
    event => {

        if (
            window.innerWidth < 900 ||
            prefersReducedMotion
        ) {
            return;
        }


        const x =
            (
                event.clientX /
                window.innerWidth -
                .5
            );


        const y =
            (
                event.clientY /
                window.innerHeight -
                .5
            );


        gsap.to(
            ".hero-system",
            {
                x: x * 22,
                y: y * 22,

                duration: 1.8,

                ease:
                    "power2.out"
            }
        );


        gsap.to(
            ".hero-grid",
            {
                x: x * -12,
                y: y * -12,

                duration: 2
            }
        );

    }
);


/* =========================================================
   MAGNETIC BUTTONS
========================================================= */

const magneticElements =
    document.querySelectorAll(
        ".nav-contact, .contact-arrow"
    );


magneticElements.forEach(
    element => {

        element.addEventListener(
            "mousemove",
            event => {

                if (
                    prefersReducedMotion
                ) {
                    return;
                }


                const rect =
                    element.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left -
                    rect.width / 2;


                const y =
                    event.clientY -
                    rect.top -
                    rect.height / 2;


                gsap.to(
                    element,
                    {
                        x: x * .22,
                        y: y * .22,

                        duration: .3
                    }
                );

            }
        );


        element.addEventListener(
            "mouseleave",
            () => {

                gsap.to(
                    element,
                    {
                        x: 0,
                        y: 0,

                        duration: .5,

                        ease:
                            "elastic.out(1,.4)"
                    }
                );

            }
        );

    });


/* =========================================================
   REFRESH SCROLLTRIGGER
========================================================= */

window.addEventListener(
    "load",
    () => {

        ScrollTrigger.refresh();

    }
);