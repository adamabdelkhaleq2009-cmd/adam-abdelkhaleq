function applyLanguage(lang) {
    const elements = document.querySelectorAll("[data-en]");
    const body = document.body;

    // Update button states
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick').includes(lang));
    });

    elements.forEach(el => {
        if (lang === "ar") {
            el.textContent = el.getAttribute("data-ar");
            body.classList.add("rtl");
            body.dir = "rtl";
        } else {
            el.textContent = el.getAttribute("data-en");
            body.classList.remove("rtl");
            body.dir = "ltr";
        }
    });

    localStorage.setItem("selectedLanguage", lang);
}

function changeLanguage(lang) {
    applyLanguage(lang);
}

function createFloatingPaws() {
    const container = document.createElement('div');
    container.className = 'paw-container';
    document.body.appendChild(container);

    const pawIcons = ['🐾', '🦴', '🐕'];
    for (let i = 0; i < 20; i++) {
        const paw = document.createElement('div');
        paw.className = 'paw';
        paw.textContent = pawIcons[Math.floor(Math.random() * pawIcons.length)];
        paw.style.left = Math.random() * 100 + 'vw';
        paw.style.animationDelay = Math.random() * 15 + 's';
        paw.style.fontSize = (Math.random() * 4 + 3) + 'rem'; // Larger size (3 to 7 rem)
        paw.style.opacity = (Math.random() * 0.2 + 0.15); // Adjust transparency
        container.appendChild(paw);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem("selectedLanguage") || "en";
    applyLanguage(savedLang);
    createFloatingPaws();
});