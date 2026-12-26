/* =====================================================
   P.E.S CORPORATE — scripts.js
   Mobile nav, hero slider, scroll reveal, FAQ accordion,
   form validation (inline feedback + toast), site search,
   count-up stats, sticky header, back-to-top, particles
   ===================================================== */

(function () {
    'use strict';

    // Mark JS as enabled so CSS knows [data-reveal] starts hidden
    document.documentElement.classList.add('js-enabled');

    function ready(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    var mqReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    /* ===== Toast (replaces alert) ===== */
    var toastEl = null, toastTimer = null;
    function showToast(msg) {
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.className = 'toast';
            toastEl.setAttribute('role', 'status');
            document.body.appendChild(toastEl);
        }
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 4000);
    }

    /* ===== 1) Mobile nav toggle ===== */
    function initMobileNav() {
        var toggle = document.getElementById('menuToggle');
        var nav = document.getElementById('mainNav');
        if (!toggle || !nav) return;
        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            nav.classList.toggle('open');
            var isOpen = nav.classList.contains('open');
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 768 && nav.classList.contains('open')) {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    }

    /* ===== 2) Dropdown (mobile click) ===== */
    function initDropdowns() {
        document.querySelectorAll('.has-dropdown').forEach(function (parent) {
            var link = parent.querySelector('a');
            if (!link) return;
            link.addEventListener('click', function (e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    parent.classList.toggle('open');
                }
            });
        });
    }

    /* ===== 3) Site search (static mini index) ===== */
    function initSearch() {
        var toggle = document.getElementById('searchToggle');
        var bar = document.getElementById('searchBar');
        if (!toggle || !bar) return;

        var INDEX = [
            { url: 'about.html', tag: 'درباره ما', title: 'معرفی شرکت، خطوط تولید، آزمایشگاه و تحقیق و توسعه', keys: 'درباره معرفی شرکت خط تولید آزمایشگاه کیفیت تحقیق توسعه گالری تاریخچه' },
            { url: 'products.html#pipes', tag: 'محصولات', title: 'لوله‌های پلی اتیلن (۱۶ تا ۲۴۰۰ میلی‌متر)', keys: 'لوله پلی اتیلن سایز بزرگ فشار قوی دریایی حریق' },
            { url: 'products.html#fittings', tag: 'محصولات', title: 'اتصالات پلی اتیلن: زانو، سه‌راه، کاسه، فلنج، تبدیل', keys: 'اتصالات زانو سه راه کاسه فلنج تبدیل سرلوله' },
            { url: 'products.html#special', tag: 'محصولات', title: 'محصولات خاص: مخزن، منهول، هندهول، کلکتور، رایزر', keys: 'مخزن تانک منهول هندهول کلکتور رایزر خاص' },
            { url: 'applications.html', tag: 'کاربردها', title: 'کاربردها: دریایی، آبرسانی، گازرسانی، آبیاری، حریق و...', keys: 'کاربرد دریایی آب شیرین کن آبرسانی گازرسانی آبیاری زهکشی حریق معدنی نفت شیمیایی مخابرات فاضلاب' },
            { url: 'services.html', tag: 'خدمات', title: 'خدمات آزمایشگاهی، جوش و نصب، آموزش و پشتیبانی', keys: 'خدمات آزمایشگاه جوش نصب آموزش مشاوره پشتیبانی فروش' },
            { url: 'resources.html', tag: 'منابع فنی', title: 'استانداردها، کاتالوگ، جداول ابعادی، محاسبات و مقالات', keys: 'استاندارد کاتالوگ جدول ابعاد محاسبه مقایسه مقاله دستورالعمل پروژه مواد اولیه' },
            { url: 'certificates.html', tag: 'گواهی‌ها', title: 'تاییدیه‌ها و گواهی‌نامه‌ها و مشتریان برجسته', keys: 'گواهی تاییدیه استاندارد ایران ایزو مشتری' },
            { url: 'faq.html', tag: 'پرسش‌ها', title: 'پرسش‌های متداول درباره محصولات و خدمات', keys: 'سوال پرسش متداول faq قیمت عمر جوش' },
            { url: 'news.html', tag: 'اخبار', title: 'آخرین اخبار، مقالات و رویدادها', keys: 'اخبار مقالات رویداد نمایشگاه همایش پروژه' },
            { url: 'contact.html', tag: 'تماس', title: 'اطلاعات تماس و فرم درخواست استعلام قیمت', keys: 'تماس تلفن ایمیل آدرس استعلام قیمت فرم' }
        ];

        var form = bar.querySelector('form');
        var input = bar.querySelector('input[type="search"]');
        var results = document.createElement('div');
        results.className = 'search-results';
        results.setAttribute('aria-live', 'polite');
        if (form) form.parentNode.insertBefore(results, form.nextSibling);

        function render(q) {
            q = (q || '').trim();
            if (q.length < 2) { results.innerHTML = ''; return; }
            // AND matching: every token must appear in title/keywords
            var tokens = q.split(/\s+/);
            var hits = INDEX.filter(function (item) {
                var hay = item.title + ' ' + item.keys;
                return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
            });
            if (!hits.length) {
                results.innerHTML = '<div class="search-empty">نتیجه‌ای برای «' + q + '» یافت نشد.</div>';
                return;
            }
            results.innerHTML = hits.slice(0, 6).map(function (h) {
                return '<a href="' + h.url + '"><span>' + h.title + '</span><span class="search-tag">' + h.tag + '</span></a>';
            }).join('');
        }

        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            bar.classList.toggle('open');
            if (bar.classList.contains('open')) {
                setTimeout(function () { if (input) input.focus(); }, 100);
            }
        });
        document.addEventListener('click', function (e) {
            if (!bar.contains(e.target) && !toggle.contains(e.target)) {
                bar.classList.remove('open');
                results.innerHTML = '';
            }
        });
        if (input) input.addEventListener('input', function () { render(input.value); });
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                var first = results.querySelector('a');
                if (first) {
                    window.location.href = first.getAttribute('href');
                } else if (input && input.value.trim()) {
                    showToast('نتیجه‌ای برای عبارت جستجو یافت نشد.');
                }
            });
        }
    }

    /* ===== 4) Hero carousel ===== */
    function initHeroCarousel() {
        var hero = document.getElementById('hero');
        if (!hero) return;
        var slides = [
            {
                title: '<span class="accent">پی.ای.اس (P.E.S)</span> بزرگ‌ترین تولیدکننده لوله و اتصالات پلی اتیلن در کشور',
                subtitle: 'لوله و اتصالات پلی اتیلن پی.ای.اس (P.E.S) مناسب پروژه‌های بزرگ آبرسانی، صنعتی، معدنی، نیروگاهی و آتش‌نشانی با سایز تا ۲۴۰۰ میلی‌متر. اولین تولیدکننده لوله‌های بزرگ تک جداره پلی اتیلن در ایران از سال ۱۳۸۸.',
                cta: 'مشاهده محصولات',
                href: 'products.html'
            },
            {
                title: 'لوله و اتصالات پلی اتیلن <span class="accent">سایز ۲۴۰۰ میلی‌متر</span> - انحصاری در خاورمیانه',
                subtitle: 'شرکت P.E.S صاحب تکنولوژی اختصاصی تولید لوله پلی اتیلن سایز بزرگ در بازه ۱۶۰۰ تا ۲۴۰۰ میلی‌متر در کشور است. ۱۴ خط تولید پیشرفته.',
                cta: 'درباره ما',
                href: 'about.html'
            },

        ];
        var titleEl = hero.querySelector('.hero-title');
        var subtitleEl = hero.querySelector('.hero-subtitle');
        var ctaEl = hero.querySelector('.hero-actions a.btn-primary .btn-label');
        var ctaLink = hero.querySelector('.hero-actions a.btn-primary');
        var dotsContainer = document.getElementById('heroDots');
        if (!titleEl || !subtitleEl || !ctaEl || !ctaLink) return;

        var current = 0, autoplay = null;

        function render(idx) {
            var s = slides[idx];
            titleEl.style.opacity = '0';
            subtitleEl.style.opacity = '0';
            ctaLink.style.opacity = '0';
            setTimeout(function () {
                titleEl.innerHTML = s.title;
                subtitleEl.textContent = s.subtitle;
                ctaEl.textContent = s.cta;
                ctaLink.setAttribute('href', s.href);
                titleEl.style.transition = 'opacity .5s ease';
                subtitleEl.style.transition = 'opacity .5s ease .1s';
                ctaLink.style.transition = 'opacity .5s ease .2s';
                titleEl.style.opacity = '1';
                subtitleEl.style.opacity = '1';
                ctaLink.style.opacity = '1';
            }, 300);
            if (dotsContainer) {
                dotsContainer.querySelectorAll('button').forEach(function (d, i) {
                    d.classList.toggle('active', i === idx);
                });
            }
        }
        function next() { current = (current + 1) % slides.length; render(current); }
        function prev() { current = (current - 1 + slides.length) % slides.length; render(current); }
        function startAutoplay() { stopAutoplay(); if (!mqReducedMotion.matches) autoplay = setInterval(next, 7000); }
        function stopAutoplay() { if (autoplay) { clearInterval(autoplay); autoplay = null; } }

        if (dotsContainer) {
            dotsContainer.addEventListener('click', function (e) {
                var btn = e.target.closest('button[data-slide]');
                if (!btn) return;
                current = parseInt(btn.dataset.slide, 10);
                render(current);
                startAutoplay();
            });
        }
        hero.addEventListener('mouseenter', stopAutoplay);
        hero.addEventListener('mouseleave', startAutoplay);

        var touchX = 0;
        hero.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
        hero.addEventListener('touchend', function (e) {
            var dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) { if (dx > 0) prev(); else next(); startAutoplay(); }
        }, { passive: true });

        startAutoplay();
    }

    /* ===== 5) Scroll reveal animations ===== */
    function initScrollReveal() {
        var items = document.querySelectorAll('[data-reveal]');
        if (!items.length) return;
        if (!('IntersectionObserver' in window) || mqReducedMotion.matches) {
            items.forEach(function (i) { i.classList.add('in-view'); });
            return;
        }
        var obs = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
        items.forEach(function (i) { obs.observe(i); });
    }

    /* ===== 6) Count-up stats ===== */
    function initCountUp() {
        var stats = document.querySelectorAll('[data-count]');
        if (!stats.length) return;
        var animate = function (el) {
            var target = parseInt(el.dataset.count, 10);
            var suffix = el.dataset.suffix || '';
            var duration = 1800;
            var start = performance.now();
            var step = function (now) {
                var t = Math.min((now - start) / duration, 1);
                var eased = 1 - Math.pow(1 - t, 3);
                var val = Math.round(target * eased);
                el.textContent = val.toLocaleString('fa-IR', { useGrouping: false }) + suffix;
                if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        };
        if (!('IntersectionObserver' in window) || mqReducedMotion.matches) {
            stats.forEach(animate); return;
        }
        var obs = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animate(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        stats.forEach(function (s) { obs.observe(s); });
    }

    /* ===== 7) Forms (validation, inline feedback) ===== */
    function initForms() {
        var forms = document.querySelectorAll('form[data-form]');
        forms.forEach(function (form) {
            var feedback = form.querySelector('.form-feedback');
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                if (feedback) { feedback.className = 'form-feedback'; feedback.textContent = ''; }
                var nameEl = form.querySelector('[name="fullName"]');
                var name = nameEl ? nameEl.value.trim() : '';
                var mobileEl = form.querySelector('[name="mobile"]');
                var mobile = mobileEl ? mobileEl.value.trim() : '';
                var emailEl = form.querySelector('[name="email"]');
                var email = emailEl ? emailEl.value.trim() : '';
                if (!name || name.length < 3) { show('error', 'لطفاً نام و نام خانوادگی خود را به طور کامل وارد کنید.'); return; }
                if (mobile && !/^09[0-9]{9}$/.test(mobile)) { show('error', 'شماره موبایل معتبر نیست. فرمت صحیح: 09XXXXXXXXX'); return; }
                if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show('error', 'آدرس ایمیل معتبر نیست.'); return; }
                var reqs = form.querySelectorAll('[required]');
                for (var i = 0; i < reqs.length; i++) {
                    if (!reqs[i].value.trim()) { show('error', 'لطفاً تمام فیلدهای ضروری را پر کنید.'); return; }
                }
                show('success', 'پیام شما با موفقیت ثبت شد. کارشناسان P.E.S در اسرع وقت با شما تماس خواهند گرفت.');
                form.reset();
                setTimeout(function () {
                    if (feedback) { feedback.className = 'form-feedback'; feedback.textContent = ''; }
                }, 6000);
            });
            function show(type, msg) {
                if (!feedback) { showToast(msg); return; }
                feedback.className = 'form-feedback ' + type;
                feedback.textContent = msg;
                feedback.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
        document.querySelectorAll('input[type="tel"]').forEach(function (input) {
            input.addEventListener('input', function (e) {
                var val = e.target.value.replace(/[^0-9]/g, '');
                if (val.length > 11) val = val.slice(0, 11);
                e.target.value = val;
            });
        });
    }

    /* ===== 8) FAQ accordion ===== */
    function initFAQ() {
        var items = document.querySelectorAll('.faq-item');
        items.forEach(function (item) {
            var q = item.querySelector('.faq-question');
            if (!q) return;
            q.addEventListener('click', function () {
                var isOpen = item.classList.contains('open');
                items.forEach(function (i) { i.classList.remove('open'); });
                if (!isOpen) item.classList.add('open');
            });
        });
    }

    /* ===== 9) Sticky header shadow ===== */
    function initStickyHeader() {
        var header = document.querySelector('.site-header');
        if (!header) return;
        window.addEventListener('scroll', function () {
            header.classList.toggle('scrolled', window.pageYOffset > 20);
        }, { passive: true });
    }

    /* ===== 10) Back to top ===== */
    function initBackToTop() {
        var btn = document.getElementById('backToTop');
        if (!btn) return;
        window.addEventListener('scroll', function () {
            btn.classList.toggle('show', window.pageYOffset > 400);
        }, { passive: true });
        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===== 11) Smooth scroll for anchors ===== */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var href = this.getAttribute('href');
                if (href === '#' || href.length < 2) return;
                var target = document.querySelector(href);
                if (!target) return;
                e.preventDefault();
                var headerHeight = document.querySelector('.site-header') ? document.querySelector('.site-header').offsetHeight : 80;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10,
                    behavior: 'smooth'
                });
                var nav = document.getElementById('mainNav');
                var toggle = document.getElementById('menuToggle');
                if (nav && nav.classList.contains('open')) {
                    nav.classList.remove('open');
                    if (toggle) toggle.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            });
        });
    }

    /* ===== 12) Subtle particle background (theme-aware) ===== */
    function initParticles() {
        var canvas = document.getElementById('particles-canvas');
        if (!canvas) return;
        if (mqReducedMotion.matches || window.innerWidth < 768) return;

        var styles = getComputedStyle(document.documentElement);
        var rgb = (styles.getPropertyValue('--c-primary') || '#1663b4').trim();
        // convert hex to r,g,b
        var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(rgb);
        var col = m ? parseInt(m[1], 16) + ',' + parseInt(m[2], 16) + ',' + parseInt(m[3], 16) : '22,99,180';

        var ctx = canvas.getContext('2d');
        var particles = [], w, h;
        var PARTICLE_COUNT = 26;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        function createParticles() {
            particles = [];
            for (var i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    r: Math.random() * 1.4 + 0.5,
                    alpha: Math.random() * 0.16 + 0.08
                });
            }
        }
        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (var i = 0; i < particles.length; i++) {
                var p = particles[i];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(' + col + ',' + p.alpha + ')';
                ctx.fill();
            }
            for (var a = 0; a < particles.length; a++) {
                for (var b = a + 1; b < particles.length; b++) {
                    var dx = particles[a].x - particles[b].x;
                    var dy = particles[a].y - particles[b].y;
                    var dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.strokeStyle = 'rgba(' + col + ',' + (0.08 * (1 - dist / 110)) + ')';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        }
        resize();
        createParticles();
        draw();
        var rt;
        window.addEventListener('resize', function () {
            clearTimeout(rt);
            rt = setTimeout(function () { resize(); createParticles(); }, 200);
        });
    }

    /* ===== 13) Tilt effect on cards ===== */
    function initTilt() {
        if (window.innerWidth < 1024 || mqReducedMotion.matches) return;
        document.querySelectorAll('[data-tilt]').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var cx = rect.width / 2;
                var cy = rect.height / 2;
                var rx = ((y - cy) / cy) * -3;
                var ry = ((x - cx) / cx) * 3;
                card.style.transform = 'translateY(-8px) perspective(1000px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
            });
            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }

    /* ===== 14) Newsletter (inline toast, no alert) ===== */
    function initNewsletter() {
        var form = document.querySelector('.newsletter-form');
        if (!form) return;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var input = form.querySelector('input');
            if (!input || !input.value.trim()) return;
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
                showToast('آدرس ایمیل معتبر نیست.');
                return;
            }
            showToast('با تشکر! ایمیل شما در خبرنامه ثبت شد.');
            input.value = '';
        });
    }

    /* ===== INIT ALL ===== */
    ready(function () {
        initMobileNav();
        initDropdowns();
        initSearch();
        initHeroCarousel();
        initScrollReveal();
        initCountUp();
        initForms();
        initFAQ();
        initStickyHeader();
        initBackToTop();
        initSmoothScroll();
        initParticles();
        initTilt();
        initNewsletter();
    });

})();
