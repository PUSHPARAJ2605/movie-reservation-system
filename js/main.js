/**
 * Main Application Logic
 * Handles global state, navbar interactions, and page transitions
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Setup
    initNavbar();
    handlePageTransitions();
    initializeState();

    // Fade out page loader if it exists
    const loader = document.querySelector('.page-transition');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500); // Small delay for visual effect
    }
});

// --- Navigation Handling ---
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (!navbar) return;

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between hamburger and close (if using font-awesome or similar, we'll just toggle a simple text/emoji or keep it generic for now)
            const icon = mobileBtn.querySelector('i') || mobileBtn;
            if (navLinks.classList.contains('active')) {
                icon.innerHTML = '&#10005;'; // X mark
            } else {
                icon.innerHTML = '&#9776;'; // Hamburger
            }
        });
    }

    // Set active link based on current page
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.includes(href) && href !== 'index.html') {
            link.classList.add('active');
        } else if (currentPath.endsWith('/') && href === 'index.html' || currentPath.endsWith('index.html') && href === 'index.html') {
             link.classList.add('active');
        } else {
            // Remove active from others
            link.classList.remove('active');
        }
    });
}

// --- Page Transitions ---
function handlePageTransitions() {
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Allow normal behavior for external links, anchors, or empty links
            if (!href || href.startsWith('#') || href.startsWith('http') || link.hasAttribute('download')) {
                return;
            }

            e.preventDefault();
            const transitionEl = document.querySelector('.page-transition');
            
            if (transitionEl) {
                transitionEl.classList.remove('hidden');
                setTimeout(() => {
                    window.location.href = href;
                }, 400); // Wait for transition animation
            } else {
                window.location.href = href;
            }
        });
    });
}

// --- Global State Management ---
// We use localStorage to simulate a backend session
const APP_STATE_KEY = 'cineBookState';

function initializeState() {
    if (!localStorage.getItem(APP_STATE_KEY)) {
        resetState();
    }
}

function resetState() {
    const defaultState = {
        booking: {
            movieId: null,
            movieTitle: null,
            theatreId: null,
            theatreName: null,
            date: null,
            time: null,
            seats: [], // Array of seat IDs like 'A1', 'B2'
            totalPrice: 0,
            ticketPrice: 15 // Default price per ticket
        },
        user: {
            name: '',
            email: ''
        }
    };
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(defaultState));
    return defaultState;
}

function getState() {
    return JSON.parse(localStorage.getItem(APP_STATE_KEY)) || resetState();
}

function saveState(newState) {
    localStorage.setItem(APP_STATE_KEY, JSON.stringify(newState));
}

function updateState(key, value) {
    const state = getState();
    // Deep merge for specific sections if needed, or simple object assign
    if (key === 'booking') {
        state.booking = { ...state.booking, ...value };
    } else if (key === 'user') {
        state.user = { ...state.user, ...value };
    }
    saveState(state);
}

// Format currency helper
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}
