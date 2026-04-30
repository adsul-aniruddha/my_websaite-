// Google Analytics
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXX'); // Replace with your GA4 ID

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Newsletter Form (Email Capture)
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    
    // Simulate Mailchimp/Klaviyo integration
    console.log('Email captured:', email);
    alert('Thank you! Check your email for the free guide.');
    this.reset();
    
    // Track conversion
    gtag('event', 'generate_lead');
});

// Testimonial Slider
let testimonialIndex = 0;
const testimonials = document.querySelectorAll('.testimonial');
function showTestimonial() {
    testimonials.forEach((t, i) => {
        t.style.opacity = '0';
        t.style.transform = 'translateY(30px)';
    });
    testimonials[testimonialIndex].style.opacity = '1';
    testimonials[testimonialIndex].style.transform = 'translateY(0)';
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
}
setInterval(showTestimonial, 4000);

// Cookie Consent
function acceptCookies() {
    document.getElementById('cookieConsent').style.display = 'none';
    localStorage.setItem('cookiesAccepted', 'true');
}

// Check cookies on load
if (!localStorage.getItem('cookiesAccepted')) {
    document.getElementById('cookieConsent').style.display = 'block';
}

// Chatbot Toggle
document.getElementById('chatbot').addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') return;
    this.style.display = this.style.display === 'flex' ? 'none' : 'flex';
});

function sendMessage() {
    alert('Message sent! We\'ll reply within 24 hours.');
    gtag('event', 'chatbot_message');
}

// Intersection Observer for Animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

// Observe service cards and testimonials
document.querySelectorAll('.service-card, .testimonial').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s';
    observer.observe(el);
});

// PWA Service Worker (for offline)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js');
}

// Performance Monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(0)}ms`);
    gtag('event', 'page_load', { 'load_time': loadTime });
});