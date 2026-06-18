const themeBtn = document.getElementById("themeBtn");
const menuToggle = document.getElementById("menuToggle");
const navlinks = document.getElementById("navlinks");

// Dark Mode Toggle Logic
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML = "☀️";
    } else {
        localStorage.setItem("theme","light");
        themeBtn.innerHTML = "🌙";
    }
});

// Mobile Sidebar Toggle Logic
menuToggle.addEventListener("click", () => {
    navlinks.classList.toggle("active");
    // Switch between Hamburger icon and Close representation symbol
    menuToggle.innerHTML = navlinks.classList.contains("active") ? "✖" : "☰";
});

// Auto-close sidebar panel when a section link is clicked
document.querySelectorAll("#navlinks a").forEach(link => {
    link.addEventListener("click", () => {
        navlinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });
});

// Dynamic Skill Bar Progression Animation
window.addEventListener("load", () => {
    document.querySelector(".html").style.width = "95%";
    document.querySelector(".css").style.width = "90%";
    document.querySelector(".js").style.width = "80%";
});