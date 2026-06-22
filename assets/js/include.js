/* ============================================================
   AURA ROOTS & RADIANCE — INCLUDE.JS
   Dynamically injects shared <header> and <footer> into every page.
   Each page needs only:
     <div id="aura-header"></div>   (at top of <body>)
     <div id="aura-footer"></div>   (bottom of <body>, before scripts)
   ============================================================ */

(function () {
    'use strict';

    // ============ HEADER HTML ============
    var headerHTML = ''
    + '<a class="skip-link" href="#main">Skip to main content</a>'
    + '<nav id="aura-navbar" role="navigation" aria-label="Primary navigation">'
    +   '<div class="nav-inner">'

            // MOBILE default (centered logo)
    +     '<div class="nav-mobile-default">'
    +       '<a href="index.html" aria-label="Aura Roots & Radiance home">'
    +         '<img class="nav-logo-large" src="assets/images/logo-full.png" alt="Aura Roots & Radiance logo" width="180" height="96" />'
    +       '</a>'
    +     '</div>'

            // MOBILE sticky (logo + hamburger)
    +     '<div class="nav-mobile-sticky">'
    +       '<a href="index.html" aria-label="Aura Roots & Radiance home">'
    +         '<img class="nav-logo-small" src="assets/images/logo-mark.png" alt="Aura logo" width="48" height="48" />'
    +       '</a>'
    +       '<button id="aura-hamburger" class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="aura-mobile-drawer">'
    +         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>'
    +       '</button>'
    +     '</div>'

            // DESKTOP
    +     '<div class="nav-desktop">'
    +       '<a href="index.html" aria-label="Aura Roots & Radiance home">'
    +         '<img class="nav-logo-large" src="assets/images/logo-full.png" alt="Aura Roots & Radiance logo" width="180" height="96" />'
    +         '<img class="nav-logo-small" src="assets/images/logo-mark.png" alt="Aura logo" width="48" height="48" style="display:none;" />'
    +       '</a>'
    +       '<ul class="nav-links">'
    +         '<li><a href="about.html">About Us</a></li>'
    +         '<li><a href="roots.html">Roots</a></li>'
    +         '<li><a href="radiance.html">Radiance</a></li>'
    +         '<li><a href="medifacial.html">Medifacial</a></li>'
    +         '<li><a href="gallery.html">Gallery</a></li>'
    +         '<li><a href="contact.html" class="btn-book-nav">Book Consultation</a></li>'
    +       '</ul>'
    +     '</div>'

    +   '</div>'
    + '</nav>'

    // Mobile Drawer
    + '<div id="aura-mobile-drawer" class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">'
    +   '<div id="aura-drawer-backdrop" class="drawer-backdrop"></div>'
    +   '<div class="drawer-panel">'
    +     '<div class="drawer-header">'
    +       '<img src="assets/images/logo-mark.png" alt="Aura logo" width="48" height="48" />'
    +       '<button id="aura-drawer-close" class="drawer-close" aria-label="Close menu">'
    +         '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>'
    +       '</button>'
    +     '</div>'
    +     '<nav class="drawer-nav" aria-label="Mobile navigation">'
    +       '<a href="about.html">About Us</a>'
    +       '<a href="roots.html">Roots</a>'
    +       '<a href="radiance.html">Radiance</a>'
    +       '<a href="medifacial.html">Medifacial</a>'
    +       '<a href="gallery.html">Gallery</a>'
    +       '<a href="contact.html">Contact</a>'
    +     '</nav>'
    +     '<a href="contact.html" class="drawer-cta">Book Consultation</a>'
    +   '</div>'
    + '</div>';


    // ============ FOOTER HTML ============
    var year = new Date().getFullYear();
    var footerHTML = ''
    + '<footer class="site-footer" role="contentinfo">'
    +   '<div class="container">'
    +     '<div class="footer-grid">'

    +       '<div class="footer-col">'
    +         '<img class="footer-logo" src="assets/images/logo-mark-light.png" alt="Aura Roots & Radiance" width="150" height="80" />'
    +         '<p class="footer-tag">A sanctuary where beauty is enriched from the inside out. Reconnect with your essence through Integrative Ayurveda &amp; Advanced Aesthetics.</p>'
    +         '<div class="footer-socials">'
    +           '<a href="https://www.instagram.com/aura_roots_and_radiance/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>'
    +           '</a>'
    +           '<a href="https://www.facebook.com/aurarootsandradiance/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>'
    +           '</a>'
    +           '<a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>'
    +           '</a>'
    +         '</div>'
    +       '</div>'

    +       '<div class="footer-col">'
    +         '<h4>Explore</h4>'
    +         '<ul>'
    +           '<li><a href="about.html">About Us</a></li>'
    +           '<li><a href="roots.html">Ayurveda Treatments</a></li>'
    +           '<li><a href="radiance.html">Cosmetology Services</a></li>'
    +           '<li><a href="medifacial.html">Medifacials &amp; Skin Rituals</a></li>'
    +           '<li><a href="gallery.html">Gallery</a></li>'
    +           '<li><a href="contact.html">Book Consultation</a></li>'
    +         '</ul>'
    +       '</div>'

    +       '<div class="footer-col">'
    +         '<h4>Visit Us</h4>'
    +         '<ul class="footer-contact">'
    +           '<li>'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/></svg>'
    +             '<span>Mavelikkara, Kerala<br>India, 690101</span>'
    +           '</li>'
    +           '<li>'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>'
    +             '<a href="tel:+919876543210">+91 98765 43210</a>'
    +           '</li>'
    +           '<li>'
    +             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>'
    +             '<a href="mailto:hello@auraroots.in">hello@auraroots.in</a>'
    +           '</li>'
    +         '</ul>'
    +       '</div>'

    +       '<div class="footer-col">'
    +         '<h4>Stay Radiant</h4>'
    +         '<p class="footer-tag" style="margin-bottom:1rem;">Subscribe for wellness tips and seasonal offers.</p>'
    +         '<form class="newsletter-form" action="#" method="post" onsubmit="event.preventDefault(); this.querySelector(\'button\').textContent=\'Subscribed\';">'
    +           '<label for="footer-newsletter" class="sr-only" style="position:absolute;left:-9999px;">Email</label>'
    +           '<input id="footer-newsletter" type="email" placeholder="Your email address" required />'
    +           '<button type="submit">Subscribe</button>'
    +         '</form>'
    +       '</div>'

    +     '</div>'

    +     '<div class="footer-bottom">'
    +       '<p>&copy; ' + year + ' Aura Roots &amp; Radiance. All rights reserved.</p>'
    +       '<div class="footer-bottom-links">'
    +         '<a href="privacy-policy.html">Privacy Policy</a>'
    +         '<a href="terms-of-use.html">Terms of Use</a>'
    +         '<a href="sitemap.xml">Sitemap</a>'
    +       '</div>'
    +     '</div>'

    +   '</div>'
    + '</footer>';


    // ============ INJECT ============
    var headerContainer = document.getElementById('aura-header');
    var footerContainer = document.getElementById('aura-footer');
    if (headerContainer) headerContainer.innerHTML = headerHTML;
    if (footerContainer) footerContainer.innerHTML = footerHTML;

    // Initialize nav scripts AFTER header is injected
    // (Main.js reads DOM on load; but since we inject synchronously during parsing,
    //  we fire a DOMContentLoaded-equivalent for any listeners added later.)
    document.dispatchEvent(new CustomEvent('aura:include-loaded'));
})();
