// ========================
// MODAL DE UPSELL
// ========================
function abrirModal() {
    const overlay = document.getElementById('upsell-overlay');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    const overlay = document.getElementById('upsell-overlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

function fecharModalFora(event) {
    if (event.target === document.getElementById('upsell-overlay')) {
        fecharModal();
    }
}

// Fechar modal com tecla Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        fecharModal();
        const lightbox = document.getElementById('lightbox-overlay');
        if (lightbox && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ========================
// LIGHTBOX DE IMAGENS
// ========================
function abrirLightbox(imgSrc) {
    const overlay = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-img');
    if(overlay && lightboxImg) {
        lightboxImg.src = imgSrc;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function fecharLightbox(event) {
    if (event.target.id === 'lightbox-overlay' || event.target.classList.contains('lightbox-close')) {
        const overlay = document.getElementById('lightbox-overlay');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}


document.addEventListener('DOMContentLoaded', () => {
    // Accordion Logic for FAQ section
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const isActive = accordionItem.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });

            if (!isActive) {
                accordionItem.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Smooth reveal on scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.card, .chapter-card, .feature-item, .benefit-item, .audience-card');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Lightbox para imagens de depoimento e páginas internas
    const testimonialImages = document.querySelectorAll('.testimonial-image, .gallery-item img');
    testimonialImages.forEach(img => {
        img.addEventListener('click', () => {
            abrirLightbox(img.src);
        });
    });

    // ========================
    // CARROSSEL DE PRODUTOS
    // ========================
    const track = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    const totalSlides = 3;

    function goToSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }

    if (prevBtn && nextBtn && track) {
        prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

        dots.forEach(dot => {
            dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
        });

        // Suporte a swipe no celular
        let touchStartX = 0;
        track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
        track.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        }, { passive: true });
    }
});
