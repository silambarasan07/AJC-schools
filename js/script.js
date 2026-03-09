
document.addEventListener("DOMContentLoaded", function() {
    
    const offcanvasMenu = document.getElementById('mobileMenuOffcanvas');
    if(offcanvasMenu) {
        const collapseElements = offcanvasMenu.querySelectorAll('.collapse');
        
        collapseElements.forEach(collapseEl => {
            collapseEl.addEventListener('show.bs.collapse', function () {
                const triggerId = this.getAttribute('id');
                const triggerDiv = document.querySelector(`[href="#${triggerId}"]`);
                if(triggerDiv) {
                    const link = triggerDiv.querySelector('.mobile-nav-link');
                    if(link) {
                        link.classList.remove('text-dark');
                        link.classList.add('text-danger');
                        
                        const chevron = link.querySelector('.fa-chevron-right');
                        if(chevron) {
                            chevron.classList.remove('fa-chevron-right');
                            chevron.classList.add('fa-chevron-down');
                        }
                    }
                    
                    const btn = triggerDiv.querySelector('.expand-btn');
                    if(btn) {
                        btn.classList.remove('bg-success');
                        btn.classList.add('bg-danger');
                        btn.innerHTML = '<i class="fas fa-minus"></i>';
                    }
                }
            });

            collapseEl.addEventListener('hide.bs.collapse', function () {
                const triggerId = this.getAttribute('id');
                const triggerDiv = document.querySelector(`[href="#${triggerId}"]`);
                if(triggerDiv) {
                    const link = triggerDiv.querySelector('.mobile-nav-link');
                    if(link) {
                        link.classList.remove('text-danger');
                        link.classList.add('text-dark');
                        
                        const chevron = link.querySelector('.fa-chevron-down');
                        if(chevron) {
                            chevron.classList.remove('fa-chevron-down');
                            chevron.classList.add('fa-chevron-right');
                        }
                    }
                    
                    const btn = triggerDiv.querySelector('.expand-btn');
                    if(btn) {
                        btn.classList.remove('bg-danger');
                        btn.classList.add('bg-success');
                        btn.innerHTML = '<i class="fas fa-plus"></i>';
                    }
                }
            });
        });
    }

    const aboutCollapse = document.getElementById('aboutReadMore');
    const readMoreBtn = document.getElementById('readMoreBtn');
    
    if (aboutCollapse && readMoreBtn) {
        aboutCollapse.addEventListener('show.bs.collapse', function () {
            readMoreBtn.textContent = 'Read Less';
        });
        
        aboutCollapse.addEventListener('hide.bs.collapse', function () {
            readMoreBtn.textContent = 'Read More';
        });
    }

    const facSlider = document.querySelector('.fac-slider');
    const facPrev = document.getElementById('facPrev');
    const facNext = document.getElementById('facNext');

    if (facSlider && facPrev && facNext) {
        facNext.addEventListener('click', () => {
            const card = facSlider.querySelector('.fac-card');
            if (card) {
                const scrollAmount = card.offsetWidth + 30;
                facSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });

        facPrev.addEventListener('click', () => {
             const card = facSlider.querySelector('.fac-card');
             if (card) {
                 const scrollAmount = card.offsetWidth + 30;
                 facSlider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
             }
        });
    }

    const counterSection = document.getElementById('counterSection');
    if (counterSection) {
        let counterStarted = false;

        function animateCounter(el, target, duration) {
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(easedProgress * target);
                el.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    el.textContent = target;
                    el.classList.add('pop');
                    el.addEventListener('animationend', () => el.classList.remove('pop'), { once: true });
                }
            }

            requestAnimationFrame(update);
        }

        function startAllCounters() {
            if (counterStarted) return;
            counterStarted = true;

            const items = counterSection.querySelectorAll('.counter-item');
            items.forEach((item, index) => {
                const target = parseInt(item.getAttribute('data-target'), 10);
                const numEl = item.querySelector('.counter-number');
                if (numEl && !isNaN(target)) {
                    setTimeout(() => animateCounter(numEl, target, 2000), index * 200);
                }
            });
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        startAllCounters();
                        observer.unobserve(counterSection);
                    }
                });
            },
            { threshold: 0.2 }
        );

        observer.observe(counterSection);
    }

    console.log("AJC English School website loaded successfully.");

    const galleryGrid    = document.getElementById('galleryGrid');
    const backdrop       = document.getElementById('lightboxBackdrop');
    const lbImage        = document.getElementById('lbImage');
    const lbCounter      = document.getElementById('lbCounter');
    const lbClose        = document.getElementById('lbClose');
    const lbPrev         = document.getElementById('lbPrev');
    const lbNext         = document.getElementById('lbNext');

    if (galleryGrid && backdrop) {
        const galleryImages = Array.from(galleryGrid.querySelectorAll('.gallery-img'))
            .map(img => ({ src: img.src, alt: img.alt }));

        let currentIndex = 0;

        function showImage(index) {
            currentIndex = (index + galleryImages.length) % galleryImages.length;
            const item = galleryImages[currentIndex];

            lbImage.classList.remove('lb-img-ready');

            setTimeout(() => {
                lbImage.src = item.src;
                lbImage.alt = item.alt;
                lbCounter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
                lbImage.onload = () => lbImage.classList.add('lb-img-ready');
                if (lbImage.complete) lbImage.classList.add('lb-img-ready');
            }, 200);
        }

        function openLightbox(index) {
            showImage(index);
            backdrop.classList.add('lb-open');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            backdrop.classList.remove('lb-open');
            document.body.style.overflow = '';
            lbImage.classList.remove('lb-img-ready');
        }

        galleryGrid.querySelectorAll('.gallery-plus-btn').forEach((btn, i) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(i);
            });
        });

        galleryGrid.querySelectorAll('.gallery-item').forEach((item, i) => {
            item.addEventListener('click', () => openLightbox(i));
        });

        lbPrev.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex - 1); });
        lbNext.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex + 1); });

        lbClose.addEventListener('click', closeLightbox);

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!backdrop.classList.contains('lb-open')) return;
            if (e.key === 'ArrowLeft')  showImage(currentIndex - 1);
            if (e.key === 'ArrowRight') showImage(currentIndex + 1);
            if (e.key === 'Escape')     closeLightbox();
        });
    }
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
