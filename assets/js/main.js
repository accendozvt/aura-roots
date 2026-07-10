/* ============================================================
   AURA ROOTS & RADIANCE — MAIN JS
   ============================================================ */

(function () {
    'use strict';

    function onReady(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    onReady(function () {
        // ========== NAVBAR SCROLL EFFECT ==========
        var navbar = document.getElementById('aura-navbar');
        var scrollThreshold = 60;
        var ticking = false;

        function updateNav() {
            if (!navbar) return;
            var scrolled = window.scrollY > scrollThreshold;
            if (scrolled) navbar.classList.add('nav-scrolled');
            else navbar.classList.remove('nav-scrolled');
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                requestAnimationFrame(updateNav);
                ticking = true;
            }
        }, { passive: true });
        updateNav();

        // ========== MOBILE DRAWER ==========
        var hamburger = document.getElementById('aura-hamburger');
        var drawer = document.getElementById('aura-mobile-drawer');
        var drawerClose = document.getElementById('aura-drawer-close');
        var drawerBackdrop = document.getElementById('aura-drawer-backdrop');

        function openDrawer() {
            if (drawer) {
                drawer.classList.add('open');
                document.body.style.overflow = 'hidden';
                if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
            }
        }
        function closeDrawer() {
            if (drawer) {
                drawer.classList.remove('open');
                document.body.style.overflow = '';
                if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
            }
        }
        if (hamburger) hamburger.addEventListener('click', openDrawer);
        if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
        if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeDrawer();
        });

        // ========== REVEAL / FADE-UP ==========
        // No-op: CSS now makes these always visible. JS animation is disabled
        // to guarantee content never stays hidden if anything goes wrong.

        // ========== SMOOTH SCROLL FOR ANCHORS ==========
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                var href = this.getAttribute('href');
                if (href === '#' || href === '') return;
                var target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    var offset = 100;
                    var pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: pos, behavior: 'smooth' });
                    closeDrawer();
                }
            });
        });

        // ========== ACTIVE NAV LINK ==========
        // Extensionless URLs: normalize "roots.html", "roots", "./" and "/" to one key.
        var path = window.location.pathname;
        var currentPath = (path.split('/').pop() || 'index').replace(/\.html$/, '');
        if (currentPath === '') currentPath = 'index';

        document.querySelectorAll('.nav-links a, .drawer-nav a').forEach(function (link) {
            var linkPath = link.getAttribute('href');
            if (!linkPath) return;
            linkPath = (linkPath.split('/').pop() || '').replace(/\.html$/, '').split('#')[0];
            if (linkPath === '.' || linkPath === '') linkPath = 'index';
            if (linkPath === currentPath) link.classList.add('active');
        });
    });
})();
