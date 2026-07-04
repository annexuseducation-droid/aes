/*=====================================================
        SMARTMCQ ACADEMY
        SCRIPT.JS
======================================================*/

/*=====================================================
        MOBILE MENU
======================================================*/

const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

if (menuIcon) {

    menuIcon.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}

/*=====================================================
        CLOSE MENU AFTER CLICK
======================================================*/

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

/*=====================================================
        STICKY HEADER SHADOW
======================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    } else {

        header.style.boxShadow = "0 10px 20px rgba(0,0,0,.08)";

    }

});

/*=====================================================
        BACK TO TOP BUTTON
======================================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.style.display = "flex";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=====================================================
        SMOOTH SCROLL
======================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=====================================================
        ACTIVE NAVIGATION LINK
======================================================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("class");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href && href.includes(current)) {

            link.classList.add("active");

        }

    });

});

/*=====================================================
        HERO BUTTONS
======================================================*/

const primaryButton = document.querySelector(".primary-btn");
const secondaryButton = document.querySelector(".secondary-btn");

if (primaryButton) {

    primaryButton.addEventListener("click", () => {

        alert("Welcome to SmartMCQ Academy! Learning modules will be available in the next phase.");

    });

}

if (secondaryButton) {

    secondaryButton.addEventListener("click", () => {

        const subjects = document.querySelector(".subjects");

        if (subjects) {

            subjects.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

}

/*=====================================================
        CURRENT YEAR
======================================================*/

const copyright = document.querySelector(".copyright p");

if (copyright) {

    const year = new Date().getFullYear();

    copyright.innerHTML =
        `© ${year} SmartMCQ Academy. All Rights Reserved.`;

}

console.log("SmartMCQ Academy Loaded Successfully");
/*=====================================================
        FAQ ACCORDION
======================================================*/

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        faqQuestions.forEach(item => {

            if(item !== question){

                item.nextElementSibling.style.display = "none";

            }

        });

        if(answer.style.display === "block"){

            answer.style.display = "none";

        }else{

            answer.style.display = "block";

        }

    });

});

/* Hide all FAQ answers initially */

document.querySelectorAll(".faq-answer").forEach(answer=>{

    answer.style.display="none";

});

/*=====================================================
        ANIMATED COUNTERS
======================================================*/

const counters = document.querySelectorAll(".stat-card h2");

function animateCounter(counter){

    const text = counter.innerText;

    const target = parseInt(text.replace(/[^0-9]/g,""));

    const suffix = text.replace(/[0-9]/g,"");

    let current = 0;

    const increment = Math.ceil(target / 100);

    const timer = setInterval(()=>{

        current += increment;

        if(current >= target){

            current = target;

            clearInterval(timer);

        }

        counter.innerText = current.toLocaleString() + suffix;

    },20);

}

const counterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.5
});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

/*=====================================================
        SCROLL REVEAL ANIMATION
======================================================*/

const revealItems = document.querySelectorAll(

".about-box,.subject-card,.feature-card,.process-card,.mock-card,.dashboard-item,.testimonial-card"

);

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(60px)";

    item.style.transition="all .8s ease";

});

const revealObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

revealItems.forEach(item=>{

    revealObserver.observe(item);

});

/*=====================================================
        CONTACT FORM
======================================================*/

const contactForm = document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const inputs = contactForm.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input=>{

            if(input.value.trim()===""){

                input.style.borderColor="red";

                valid=false;

            }else{

                input.style.borderColor="#10b981";

            }

        });

        if(valid){

            alert("Thank you! Your message has been received.");

            contactForm.reset();

        }else{

            alert("Please complete all required fields.");

        }

    });

}

/*=====================================================
        NEWSLETTER
======================================================*/

const newsletterForm = document.querySelector(".newsletter-form");

if(newsletterForm){

    newsletterForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email = newsletterForm.querySelector("input");

        const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(pattern.test(email.value)){

            alert("Thank you for subscribing!");

            email.value="";

        }else{

            alert("Please enter a valid email address.");

        }

    });

}

/*=====================================================
        BUTTON HOVER EFFECT
======================================================*/

const buttons=document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-3px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px)";

    });

});

/*=====================================================
        PAGE LOADED
======================================================*/

window.addEventListener("load",()=>{

    console.log("Interactive features initialized successfully.");

});
/*=====================================================
        SMARTMCQ ACADEMY
        PART 3
======================================================*/

/*=====================================================
        TOAST NOTIFICATION
======================================================*/

function showToast(message, type = "success") {

    const toast = document.createElement("div");

    toast.className = "toast-message";

    toast.innerHTML = message;

    toast.style.position = "fixed";
    toast.style.top = "30px";
    toast.style.right = "30px";
    toast.style.padding = "15px 25px";
    toast.style.borderRadius = "10px";
    toast.style.color = "#fff";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "99999";
    toast.style.transition = ".4s";

    if (type === "success") {

        toast.style.background = "#10b981";

    } else if (type === "error") {

        toast.style.background = "#ef4444";

    } else {

        toast.style.background = "#2563eb";

    }

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.style.opacity = "0";

        toast.style.transform = "translateX(100px)";

    }, 2500);

    setTimeout(() => {

        toast.remove();

    }, 3000);

}

/*=====================================================
        DARK MODE
======================================================*/

const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";

darkButton.style.position = "fixed";
darkButton.style.left = "25px";
darkButton.style.bottom = "30px";
darkButton.style.width = "55px";
darkButton.style.height = "55px";
darkButton.style.borderRadius = "50%";
darkButton.style.border = "none";
darkButton.style.background = "#2563eb";
darkButton.style.color = "#fff";
darkButton.style.cursor = "pointer";
darkButton.style.fontSize = "22px";
darkButton.style.zIndex = "9999";

document.body.appendChild(darkButton);

let darkMode = localStorage.getItem("darkMode");

if (darkMode === "enabled") {

    enableDark();

}

darkButton.onclick = () => {

    if (document.body.classList.contains("dark-mode")) {

        disableDark();

    } else {

        enableDark();

    }

};

function enableDark() {

    document.body.classList.add("dark-mode");

    document.body.style.background = "#111827";

    document.body.style.color = "#ffffff";

    localStorage.setItem("darkMode", "enabled");

    showToast("Dark Mode Enabled");

}

function disableDark() {

    document.body.classList.remove("dark-mode");

    document.body.style.background = "";

    document.body.style.color = "";

    localStorage.setItem("darkMode", "disabled");

    showToast("Light Mode Enabled");

}

/*=====================================================
        SUBJECT BUTTONS
======================================================*/

const subjectButtons = document.querySelectorAll(".subject-card button");

subjectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const subject = button.parentElement.querySelector("h3").innerText;

        showToast("Opening " + subject + " Course");

    });

});

/*=====================================================
        BOOKMARK SYSTEM
======================================================*/

const cards = document.querySelectorAll(".subject-card");

cards.forEach(card => {

    const bookmark = document.createElement("span");

    bookmark.innerHTML = "☆";

    bookmark.style.float = "right";

    bookmark.style.cursor = "pointer";

    bookmark.style.fontSize = "24px";

    bookmark.style.color = "#f59e0b";

    card.prepend(bookmark);

    bookmark.onclick = () => {

        if (bookmark.innerHTML === "☆") {

            bookmark.innerHTML = "★";

            showToast("Subject Bookmarked");

        } else {

            bookmark.innerHTML = "☆";

            showToast("Bookmark Removed", "info");

        }

    };

});

/*=====================================================
        PROGRESS BARS
======================================================*/

const dashboardItems = document.querySelectorAll(".dashboard-item");

dashboardItems.forEach(item => {

    const progress = document.createElement("div");

    progress.style.height = "8px";

    progress.style.background = "#e5e7eb";

    progress.style.borderRadius = "20px";

    progress.style.marginTop = "12px";

    const fill = document.createElement("div");

    fill.style.height = "100%";

    fill.style.width = Math.floor(Math.random() * 80 + 20) + "%";

    fill.style.background = "#2563eb";

    fill.style.borderRadius = "20px";

    progress.appendChild(fill);

    item.appendChild(progress);

});

/*=====================================================
        LOADING SCREEN
======================================================*/

window.addEventListener("load", () => {

    const loader = document.createElement("div");

    loader.innerHTML = "Loading SmartMCQ Academy...";

    loader.style.position = "fixed";

    loader.style.top = "0";

    loader.style.left = "0";

    loader.style.width = "100%";

    loader.style.height = "100%";

    loader.style.background = "#2563eb";

    loader.style.color = "#fff";

    loader.style.display = "flex";

    loader.style.justifyContent = "center";

    loader.style.alignItems = "center";

    loader.style.fontSize = "28px";

    loader.style.fontWeight = "700";

    loader.style.zIndex = "100000";

    document.body.appendChild(loader);

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.transition = ".5s";

        setTimeout(() => {

            loader.remove();

        }, 500);

    }, 800);

});

/*=====================================================
        NOTIFICATION ICON
======================================================*/

const notification = document.createElement("div");

notification.innerHTML = "🔔";

notification.style.position = "fixed";

notification.style.right = "30px";

notification.style.bottom = "100px";

notification.style.width = "55px";

notification.style.height = "55px";

notification.style.borderRadius = "50%";

notification.style.background = "#f59e0b";

notification.style.display = "flex";

notification.style.justifyContent = "center";

notification.style.alignItems = "center";

notification.style.fontSize = "22px";

notification.style.cursor = "pointer";

notification.style.zIndex = "9999";

document.body.appendChild(notification);

notification.onclick = () => {

    showToast("No New Notifications", "info");

};

/*=====================================================
        SAVE USER VISIT
======================================================*/

let visits = Number(localStorage.getItem("visits")) || 0;

visits++;

localStorage.setItem("visits", visits);

console.log("Website Visits:", visits);

showToast("Welcome Back! Visit #" + visits);

/*=====================================================
        PART 3 COMPLETE
======================================================*/