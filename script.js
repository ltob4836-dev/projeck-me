/**
 * SATS - Smart Attendance Tracking System
 * Global JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Highlight active link in navbar
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });
});

// Storage Wrapper Utilities
const Storage = {
    // Session Storage (for user session/registration temp data)
    getSession: (key) => {
        const item = sessionStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    setSession: (key, value) => {
        sessionStorage.setItem(key, JSON.stringify(value));
    },

    // Local Storage (for long-term attendance history)
    getLocal: (key) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    setLocal: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },

    // Helper to get current logged in user (simulated)
    getUser: () => {
        return sessionStorage.getItem('sats_user') ? JSON.parse(sessionStorage.getItem('sats_user')) : null;
    }
};

// Simple Alert replacement (optional, could simply use alert())
function showAlert(message, type = 'success') {
    // For simplicity in this vanilla project, using native alert or console for now.
    // In a real app, a toast notification would be here.
    alert(message);
}
