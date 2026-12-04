/* ===== Menu ===== */
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
    const icon = document.querySelector('.hamburger i');
    if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    }
}
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('active');
        const icon = document.querySelector('.hamburger i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    });
});

/* ===== Contact form (WhatsApp) ===== */
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const service = document.getElementById('service').value;
    const msg = document.getElementById('message').value;
    const whatsappMsg = `Hello Pranav Enterprise, I am ${name}. My Inquiry is for ${service}. Requirement Details: ${msg}`;
    window.open(`https://wa.me/919423776961?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
});

/* ===== Page loader ===== */
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) loader.classList.add('hidden');
});

/* ===== Scroll progress + navbar + back-to-top + active link ===== */
const progressBar = document.querySelector('.scroll-progress');
const navbar = document.querySelector('nav');
const backToTop = document.querySelector('.back-to-top');
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links li a');

function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) progressBar.style.width = percent + '%';
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 40);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 500);

    let current = '';
    sections.forEach(section => {
        if (scrollTop >= section.offsetTop - 140) current = section.getAttribute('id');
    });
    navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ===== Scroll reveal ===== */
const revealTargets = document.querySelectorAll(
    '.section-title, .about-content, .product-card, .feature-box, .contact-info, .inquiry-form, .badge-item'
);
revealTargets.forEach((el, i) => {
    if (!el.hasAttribute('data-reveal')) {
        el.setAttribute('data-reveal', '');
        el.style.transitionDelay = (i % 4) * 0.08 + 's';
    }
});
const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);
revealTargets.forEach(el => revealObserver.observe(el));

/* ===== Button ripple ===== */
document.querySelectorAll('.btn, .submit-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const circle = document.createElement('span');
        circle.classList.add('ripple');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        circle.style.width = circle.style.height = size + 'px';
        circle.style.left = e.clientX - rect.left - size / 2 + 'px';
        circle.style.top = e.clientY - rect.top - size / 2 + 'px';
        this.appendChild(circle);
        setTimeout(() => circle.remove(), 650);
    });
});

/* ===== 3D tilt on product cards ===== */
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const midX = rect.width / 2;
        const midY = rect.height / 2;
        const rotateY = ((x - midX) / midX) * 7;
        const rotateX = ((midY - y) / midY) * 7;
        card.style.transform = `translateY(-14px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* ===== Hero particles ===== */
const canvas = document.getElementById('heroParticles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
        w = canvas.width = canvas.offsetWidth;
        h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function createParticles() {
        particles = [];
        const count = Math.min(70, Math.floor(w / 18));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2.5 + 0.8,
                vx: (Math.random() - 0.5) * 0.6,
                vy: (Math.random() - 0.5) * 0.6,
                a: Math.random() * 0.5 + 0.2
            });
        }
    }
    createParticles();

    function draw() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = w;
            if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h;
            if (p.y > h) p.y = 0;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${p.a})`;
            ctx.fill();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255,255,255,${0.12 * (1 - dist / 110)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}
