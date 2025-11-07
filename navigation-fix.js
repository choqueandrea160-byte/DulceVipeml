// Navigation Fix Script
// This script ensures navigation links work properly

document.addEventListener('DOMContentLoaded', function() {
    console.log('Navigation fix script loaded');
    
    // Remove any existing event listeners that might interfere
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Clone the element to remove all event listeners
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        
        // Add fresh event listener
        newLink.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            console.log('Navigation link clicked:', href);
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            
            // For .html files, allow normal navigation
            if (href && (href.endsWith('.html') || href.includes('.html'))) {
                console.log('Navigating to:', href);
                // Let the browser handle the navigation naturally
                return true;
            }
            
            // For anchor links, handle smooth scrolling
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Also handle the CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            console.log('CTA button clicked:', href);
            
            if (href && href.endsWith('.html')) {
                // Allow normal navigation
                return true;
            }
        });
    }
});