// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // Change icon between toggle and cross
    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
});

// Close mobile menu on link click
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Sticky Navigation styling on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg', 'bg-slate-950/80', 'backdrop-blur-xl', 'border-white/10');
        navbar.classList.remove('bg-transparent', 'border-transparent');
        navbar.classList.replace('py-4', 'py-2');
    } else {
        navbar.classList.remove('shadow-lg', 'bg-slate-950/80', 'backdrop-blur-xl', 'border-white/10');
        navbar.classList.add('bg-transparent', 'border-transparent');
        navbar.classList.replace('py-2', 'py-4');
    }
});

// Intersection Observer for Scroll Animations
const observeElements = (selector, activeClass) => {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(activeClass);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

// Custom Cursor Logic
const initCursor = () => {
    // Only initialize on desktop
    if (window.innerWidth < 1024) return;

    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    const cursorDot = document.createElement('div');
    cursorDot.classList.add('custom-cursor-dot');
    document.body.appendChild(cursorDot);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    const animateCursor = () => {
        // Smooth easing for outer circle
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        
        // Fast easing for inner dot
        dotX += (mouseX - dotX) * 0.5;
        dotY += (mouseY - dotY) * 0.5;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        cursorDot.style.left = dotX + 'px';
        cursorDot.style.top = dotY + 'px';

        requestAnimationFrame(animateCursor);
    };
    animateCursor();

    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .hover-trigger');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
};

// Initialize observers and cursor
document.addEventListener('DOMContentLoaded', () => {
    observeElements('.reveal-up', 'active');
    observeElements('.reveal-left', 'active');
    observeElements('.reveal-right', 'active');
    observeElements('.reveal-scale', 'active');
    initCursor();
});

// Active Link Highlighting on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form Submission Interaction
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if(contactForm) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animate button
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin text-white"></i> <span class="text-white relative z-10">Sending...</span>';
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

        // Simulate network request
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check text-white"></i> <span class="text-white relative z-10">Sent Successfully</span>';
            // Provide visual feedback for success
            const btnAfter = submitBtn; 
            btnAfter.style.background = '#10b981';

            formStatus.classList.remove('hidden');
            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
                btnAfter.style.background = ''; // reset to class styling
                formStatus.classList.add('hidden');
            }, 3000);
        }, 1500);
    });
}

// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');
const htmlElement = document.documentElement;

const sunIcon = '<i class="fas fa-sun text-xl"></i>';
const moonIcon = '<i class="fas fa-moon text-xl"></i>';
const mobileSunIcon = 'Toggle Theme <i class="fas fa-sun ml-2"></i>';
const mobileMoonIcon = 'Toggle Theme <i class="fas fa-moon ml-2"></i>';

// Initialize theme from local storage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    htmlElement.classList.add('light-mode');
    if(themeToggleBtn) themeToggleBtn.innerHTML = moonIcon;
    if(mobileThemeToggleBtn) mobileThemeToggleBtn.innerHTML = mobileMoonIcon;
}

function toggleTheme() {
    if (htmlElement.classList.contains('light-mode')) {
        // Switch to Dark
        htmlElement.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        if(themeToggleBtn) themeToggleBtn.innerHTML = sunIcon;
        if(mobileThemeToggleBtn) mobileThemeToggleBtn.innerHTML = mobileSunIcon;
    } else {
        // Switch to Light
        htmlElement.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        if(themeToggleBtn) themeToggleBtn.innerHTML = moonIcon;
        if(mobileThemeToggleBtn) mobileThemeToggleBtn.innerHTML = mobileMoonIcon;
    }
}

if(themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
if(mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);
