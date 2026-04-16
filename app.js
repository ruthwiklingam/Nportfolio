// Simple smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add scroll event for navbar styling if needed
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '1rem 3rem';
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
    } else {
        navbar.style.padding = '1.5rem 3rem';
        navbar.style.background = 'rgba(15, 23, 42, 0.5)';
    }
});
