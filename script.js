
// Бургер-меню
const burger = document.getElementById("burger");
const navbar = document.getElementById("navbar");

burger.addEventListener("click", () => {
    navbar.style.display = navbar.style.display === "flex" ? "none" : "flex";
});

// Плавная прокрутка
document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", e => {
        e.preventDefault();
        navbar.style.display = "none";
        document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior:"smooth" });
    });
});

document.querySelectorAll(".select-course").forEach(btn=>{
    btn.addEventListener("click",()=>alert("Курс выбран!"));
});
