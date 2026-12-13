// ===============================
// MBIZAYO HERBAL WEBSITE
// Main JavaScript
// ===============================

// Show a welcome message
window.addEventListener("load", function () {
    console.log("Welcome to Mbizayo Herbal");
});

// Smooth scrolling for menu links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Back to Top Button
const topButton = document.createElement("button");
topButton.innerHTML = "⬆";
topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0f6b3e";
topButton.style.color = "#fff";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "1000";

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Floating WhatsApp Button
const whatsapp = document.createElement("a");

whatsapp.href = "https://wa.me/27785130323";
whatsapp.target = "_blank";
whatsapp.innerHTML = "💬";

document.body.appendChild(whatsapp);

whatsapp.style.position = "fixed";
whatsapp.style.bottom = "80px";
whatsapp.style.right = "20px";
whatsapp.style.width = "60px";
whatsapp.style.height = "60px";
whatsapp.style.background = "#25D366";
whatsapp.style.color = "white";
whatsapp.style.fontSize = "30px";
whatsapp.style.display = "flex";
whatsapp.style.alignItems = "center";
whatsapp.style.justifyContent = "center";
whatsapp.style.borderRadius = "50%";
whatsapp.style.textDecoration = "none";
whatsapp.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
whatsapp.style.zIndex = "1000";