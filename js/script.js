const menuBtn = document.querySelector(".menu-btn");
const sideMenu = document.querySelector(".sideMenu");
const closeBtn = document.querySelector(".close");
const overlay = document.querySelector(".overlay");

menuBtn.addEventListener("click", () => {
    sideMenu.classList.add("active");
    overlay.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    overlay.classList.remove("active");
});

// انیمیشن کارت‌ها هنگام اسکرول
const cards = document.querySelectorAll(".card, .product");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }
    });
});

cards.forEach(card=>{
    card.style.opacity="0";
    card.style.transform="translateY(50px)";
    card.style.transition=".7s";
    observer.observe(card);
});