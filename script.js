/* script.js - Refined Interaction */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Trigger the Smooth Fade-In
    document.body.classList.add('loaded');

    // 2. Highlight Active Navigation Link
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
            link.classList.add('active');
        }
    });

    // 3. Project 'Like' Button Logic
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const heartIcon = this.querySelector('.heart-icon');
            const message = this.querySelector('.thank-you-msg');

            this.classList.add('liked');
            heartIcon.textContent = '❤️';
            
            if (message) {
                message.style.display = 'inline';
                message.style.opacity = '1';
            }

            this.disabled = true;
            this.style.cursor = 'default';
        });
    });

    console.log("Vibecoding Portfolio: Polished & Loaded");
});
