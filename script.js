// ============ Preloader ============
function setupPreloader() {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const pct = document.getElementById('preloaderPct');
    if (!preloader || !fill || !pct) return;

    let progress = 0;
    const timer = setInterval(() => {
        progress += Math.random() * 18 + 6;
        if (progress >= 100) {
            progress = 100;
            clearInterval(timer);
            setTimeout(() => preloader.classList.add('done'), 300);
        }
        fill.style.width = progress + '%';
        pct.textContent = Math.floor(progress);
    }, 140);
}
document.querySelectorAll(".slider").forEach(slider => {

    const images = slider.querySelectorAll("img");
    let current = 0;

    setInterval(() => {

        images[current].classList.remove("active");

        current++;

        if(current >= images.length){
            current = 0;
        }

        images[current].classList.add("active");

    },2500);

});

// ============ Live clock ============
function setupLiveClock() {
    const el = document.getElementById('liveClock');
    if (!el) return;

    function tick() {
        const now = new Date();
        const h = String(now.getHours()).padStart(2, '0');
        const m = String(now.getMinutes()).padStart(2, '0');
        const s = String(now.getSeconds()).padStart(2, '0');
        el.textContent = `${h}:${m}:${s}`;
    }
    tick();
    setInterval(tick, 1000);
}

// ============ Scroll reveal ============
function revealSections() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 120;

    reveals.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealSections);

// ============ Mobile nav toggle ============
function setupNavToggle() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    links.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// ============ Copy phone number ============
function setupCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(value);
            } catch (err) {
                console.warn('Clipboard copy failed', err);
            }
            btn.classList.add('copied');
            setTimeout(() => btn.classList.remove('copied'), 1600);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupPreloader();
    setupLiveClock();
    revealSections();
    setupNavToggle();
    setupCopyButtons();
    console.log("Santhosh's interaction scripting initialized!");
});