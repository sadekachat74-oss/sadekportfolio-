// تأثير ظهور العناصر عند التمرير
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";
    observer.observe(section);
});

// تغيير لون شريط التنقل عند التمرير
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.style.background = "rgba(5,8,22,0.95)";
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";
    } else {
        nav.style.background = "rgba(0,0,0,.3)";
        nav.style.boxShadow = "none";
    }
});

// تأثير بسيط على بطاقات الخدمات والمشاريع
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

const langBtn = document.getElementById("lang-btn");

let english = true;

langBtn.onclick = () => {

    if (english) {

        // Logo
        document.querySelector(".logo").textContent = "صادق";

        // Hero
        document.querySelector(".hero h1").innerHTML =
            'مرحبًا، أنا <span>صادق</span>';

        document.querySelector(".hero h3").textContent =
            "مطور مواقع إلكترونية";

        document.querySelector(".hero p").textContent =
            "أقوم بتطوير مواقع إلكترونية حديثة وسريعة ومتجاوبة باستخدام HTML وCSS وJavaScript وReact.";

        // Navbar
        document.querySelectorAll("nav ul li a")[0].textContent = "الرئيسية";
        document.querySelectorAll("nav ul li a")[1].textContent = "من أنا";
        document.querySelectorAll("nav ul li a")[2].textContent = "الخدمات";
        document.querySelectorAll("nav ul li a")[3].textContent = "المشاريع";
        document.querySelectorAll("nav ul li a")[4].textContent = "تواصل";

        // Buttons
        document.querySelector(".btn").textContent = "مشاريعي";
        document.querySelector(".btn2").textContent = "وظفني";

        // Section Titles
        document.querySelector("#about h2").textContent = "من أنا";
        document.querySelector("#services h2").textContent = "الخدمات";
        document.querySelector("#projects h2").textContent = "المشاريع";
        document.querySelector("#contact h2").textContent = "تواصل معي";

        // About
        document.querySelector(".about p").textContent =
            "أنا مطور مواقع إلكترونية شغوف بإنشاء مواقع حديثة وسريعة ومتجاوبة باستخدام أحدث التقنيات.";

        // Services
        document.querySelectorAll(".card h3")[0].textContent = "HTML5";
        document.querySelectorAll(".card h3")[1].textContent = "CSS3";
        document.querySelectorAll(".card h3")[2].textContent = "JavaScript";
        document.querySelectorAll(".card h3")[3].textContent = "React";

        document.querySelectorAll(".card p")[0].textContent = "إنشاء هيكل احترافي للمواقع.";
        document.querySelectorAll(".card p")[1].textContent = "تصميم واجهات حديثة ومتجاوبة.";
        document.querySelectorAll(".card p")[2].textContent = "إضافة التفاعل والرسوم المتحركة.";
        document.querySelectorAll(".card p")[3].textContent = "تطوير واجهات مستخدم احترافية.";

        // Language Button
       document.getElementById("flag").src = "https://flagcdn.com/sa.svg";
document.getElementById("lang-text").textContent = "AR";

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        english = false;

    } else {

        location.reload();

    }

};