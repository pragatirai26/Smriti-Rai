/* =====================================================
   NAVBAR
===================================================== */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 35) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

const mobileButton =
    document.getElementById("mobileMenuButton");

const mobileMenu =
    document.getElementById("mobileMenu");

const mobileIcon =
    mobileButton.querySelector("i");


mobileButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");


    if (mobileMenu.classList.contains("active")) {

        mobileIcon.classList.remove("fa-bars");

        mobileIcon.classList.add("fa-xmark");

    } else {

        mobileIcon.classList.remove("fa-xmark");

        mobileIcon.classList.add("fa-bars");

    }

});


/* Close mobile menu */

document.querySelectorAll(".mobile-menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

            mobileIcon.classList.remove("fa-xmark");

            mobileIcon.classList.add("fa-bars");

        });

    });


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.10
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =====================================================
   HERO PARALLAX
===================================================== */

const heroTitle =
    document.querySelector(".hero-title");

const heroNumber =
    document.querySelector(".hero-number");


window.addEventListener("scroll", () => {

    const scroll =
        window.scrollY;


    if (scroll < window.innerHeight) {

        heroTitle.style.transform =
            `translateY(${scroll * 0.08}px)`;


        heroNumber.style.transform =
            `translateY(${scroll * 0.18}px)`;

    }

});


/* =====================================================
   EXPERTISE HOVER
===================================================== */

const expertiseItems =
    document.querySelectorAll(".expertise-item");


expertiseItems.forEach(item => {


    item.addEventListener("mouseenter", () => {

        const number =
            item.querySelector(".expertise-number");

        number.style.color =
            "#b99a62";

    });


    item.addEventListener("mouseleave", () => {

        const number =
            item.querySelector(".expertise-number");

        number.style.color =
            "#505050";

    });

});


/* =====================================================
   SMOOTH NAVIGATION
===================================================== */

document.querySelectorAll('a[href^="#"]')
    .forEach(anchor => {


        anchor.addEventListener("click", function(event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );


            if (!target) {
                return;
            }


            event.preventDefault();


            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });


/* =====================================================
   PAGE LOAD
===================================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/* =====================================================
   CONSOLE
===================================================== */

console.log(
    "%cSmriti Rai — Legal Professional",
    "font-size:16px;color:#b99a62;"
);