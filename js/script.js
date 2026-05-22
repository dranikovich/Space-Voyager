document.addEventListener("DOMContentLoaded", () => {
    // 1. VANILLA PRELOADER и AOS 
    const preloader = document.getElementById("preloader");
    const mainContent = document.getElementById("main-content");
    document.body.classList.add("loading");
    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
                document.body.classList.remove("loading");
                mainContent.style.opacity = "1";
                AOS.init({
                    once: true, 
                    offset: 50,
                });
            }, 500); 
        }, 800);
    });

    // 2. ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРА (Swiper)
    const swiper = new Swiper('.swiper', {
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

// Модалка
    const modal = document.getElementById("modalForm");
    const modalContent = document.getElementById("modalContent");
    const btnOpen = document.getElementById("openModal");
    const btnClose = document.getElementById("closeModal");
    const openModal = () => {
        modal.classList.remove("hidden");
        setTimeout(() => {
            modal.classList.add("modal-show");
            modalContent.classList.add("modal-content-show");
        }, 10);
    };
    const closeModal = () => {
        modal.classList.remove("modal-show");
        modalContent.classList.remove("modal-content-show");
        setTimeout(() => {
            modal.classList.add("hidden");
        }, 300);
    };
    btnOpen.addEventListener("click", openModal);
    btnClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    const form = document.getElementById("feedbackForm");
    const errorMsg = document.getElementById("formError");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        errorMsg.classList.add("hidden");
        if (name.length < 2) {
            showError("Имя должно содержать не менее 2-х символов.");
        } else if (!email) {
            showError("Email не может быть пустым.");
        } else if (!emailRegex.test(email)) {
            showError("Некорректный формат email! Шаблон: xxx@xxx.xx");
        } else {
            alert(`Спасибо, ${name}! Ваша заявка в космос принята.`);
            closeModal();
            form.reset();
        }
    });
    function showError(text) {
        errorMsg.innerText = text;
        errorMsg.classList.remove("hidden");
    }
});

new Swiper(".swiper", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    const main = document.getElementById("main-content");
    setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
        main.style.opacity = "1";
    }, 1200);
});

const modal = document.getElementById("modalForm");
const modalContent = document.getElementById("modalContent");
const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    setTimeout(() => {
        modal.style.opacity = "1";
        modalContent.style.transform = "scale(1)";
    }, 10);
});

closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});


function closeModal() {
    modal.style.opacity = "0";
    modalContent.style.transform = "scale(0.9)";
    setTimeout(() => {
        modal.classList.add("hidden");
    }, 300);
}


const form = document.getElementById("feedbackForm");
const error = document.getElementById("formError");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email) {
        showError("Заполните все поля");
        return;
    }

    if (!emailRegex.test(email)) {
        showError("Некорректный email");
        return;
    }
    error.classList.add("hidden");
    alert("Заявка отправлена!");
    form.reset();
    closeModal();
});


function showError(text) {
    error.textContent = text;
    error.classList.remove("hidden");
}


// Звездочки
const canvas = document.getElementById("warp");
const ctx = canvas.getContext("2d");
let W;
let H;
const stars = [];
const STAR_COUNT = 2000;
function resizeCanvas() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    stars.length = 0;
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: (Math.random() - 0.5) * W,
            y: (Math.random() - 0.5) * H,
            z: Math.random() * W,
            pz: Math.random() * W
        });
    }
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
function animate() {
    ctx.fillStyle = "rgba(1,3,8,0.25)";
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2, H / 2);
    for (let star of stars) {
        star.z -= 12;
        if (star.z < 1) {
            star.x = (Math.random() - 0.5) * W;
            star.y = (Math.random() - 0.5) * H;
            star.z = W;
            star.pz = W;
        }
        let sx = (star.x / star.z) * W;
        let sy = (star.y / star.z) * H;
        let px = (star.x / star.pz) * W;
        let py = (star.y / star.pz) * H;
        star.pz = star.z;
        const brightness = 1 - star.z / W;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255,255,255,${brightness})`;
        ctx.lineWidth = brightness * 2;
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
    }
    ctx.restore();
    requestAnimationFrame(animate);
}
animate();