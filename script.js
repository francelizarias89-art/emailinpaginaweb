/* CONFIGURACIÓN */

const WHATSAPP_NUMBER ="18498066279";

const INSTAGRAM_URL = "https://www.instagram.com/emailincakes?hvrq=b3NieWhmYjkyaDI4&utm_source=qr";
const TIKTOK_URL = "https://www.tiktok.com/@emailincakes?_r=1&_t=ZP-9C7UwlYyrUd";

/* BIENVENIDA */

const intro = document.getElementById("intro");

function enterSite() {
    intro.classList.add("hide");
    document.body.classList.remove("loading");
}

window.addEventListener("load", () => {
    setTimeout(enterSite, 6500);
});

/* MENÚ MÓVIL */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});

/* FILTROS DEL CATÁLOGO */

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchProduct");
const emptyResults = document.getElementById("emptyResults");

let currentCategory = "todos";

function filterProducts() {
    const search = searchInput.value.toLowerCase().trim();
    let visible = 0;

    products.forEach(product => {
        const category = product.dataset.category;
        const name = product.dataset.name;

        const matchesCategory =
            currentCategory === "todos" ||
            category === currentCategory;

        const matchesSearch = name.includes(search);

        const show = matchesCategory && matchesSearch;

        product.style.display = show ? "" : "none";

        if (show) visible++;
    });

    emptyResults.style.display = visible ? "none" : "block";
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        currentCategory = button.dataset.category;

        filterProducts();
    });
});

searchInput.addEventListener("input", filterProducts);

function selectCategory(category) {
    currentCategory = category;

    filterButtons.forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.category === category
        );
    });

    filterProducts();

    document.getElementById("catalogo").scrollIntoView({
        behavior:"smooth"
    });
}

/* WHATSAPP */

function openWhatsApp(message) {
    if (!/^1\d{10}$/.test(WHATSAPP_NUMBER)) {
        alert("Primero debes configurar el número de WhatsApp de Emalin Cakes en el código.");
        return;
    }

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank", "noopener");
}

function orderProduct(productName) {
    openWhatsApp(
        "Hola, Emalin Cakes. Me interesa realizar un pedido de: " +
        productName +
        ". ¿Podrían darme más información?"
    );
}

function orderGeneral(event) {
    if (event) event.preventDefault();

    openWhatsApp(
        "Hola, Emalin Cakes. Quisiera conocer sus productos y realizar un pedido."
    );
}

/* FORMULARIO */

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const subject = document.getElementById("clientSubject").value.trim();
    const message = document.getElementById("clientMessage").value.trim();

    if (!name || !subject || !message) {
        alert("Por favor, completa los campos obligatorios.");
        return;
    }

    const text =
        "Hola, Emalin Cakes.\n\n" +
        "Mi nombre: " + name + "\n" +
        "Mi teléfono: " + (phone || "No indicado") + "\n" +
        "Producto de interés: " + subject + "\n" +
        "Mensaje: " + message;

    openWhatsApp(text);
});

/* DETALLES DE PRODUCTOS */

const productModal = document.getElementById("productModal");

function showProduct(button) {
    const card = button.closest(".product-card");

    const image = card.querySelector("img");
    const title = card.querySelector("h3").textContent;
    const description = card.querySelector(".product-info p").textContent;

    document.getElementById("modalImage").src = image.src;
    document.getElementById("modalImage").alt = title;
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;

    document.getElementById("modalOrder").onclick = function(event) {
        event.preventDefault();
        orderProduct(title);
    };

    productModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    productModal.classList.remove("active");
    document.body.style.overflow = "";
}

document.getElementById("modalClose")
.addEventListener("click", closeModal);

productModal.addEventListener("click", event => {
    if (event.target === productModal) closeModal();
});

/* GALERÍA AMPLIABLE */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".zoom-image").forEach(img => {
    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeLightbox() {
    lightbox.classList.remove("active");

    if (!productModal.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

document.getElementById("lightboxClose")
.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
});

/* CERRAR CON ESCAPE */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
        closeModal();
    }
});

/* ANIMACIONES AL DESPLAZARSE */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {threshold:.12});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

/* PROGRESO Y BOTÓN SUBIR */

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage =
        totalHeight > 0 ? (scrollTop / totalHeight) * 100 : 0;

    document.getElementById("progress")
        .style.width = percentage + "%";

    document.getElementById("backTop")
        .classList.toggle("show", scrollTop > 400);
});

document.getElementById("backTop")
.addEventListener("click", () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});

/* AÑO AUTOMÁTICO */

document.getElementById("year").textContent =
    new Date().getFullYear();

/* REDES SOCIALES */

document.querySelectorAll(".social-links a").forEach(link => {

    if (link.textContent.includes("Instagram")) {
        link.href = INSTAGRAM_URL;
    }

    if (link.textContent.includes("TikTok")) {
        link.href = TIKTOK_URL;
    }

    if (
        link.textContent.includes("Instagram") ||
        link.textContent.includes("TikTok")
    ) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }
});