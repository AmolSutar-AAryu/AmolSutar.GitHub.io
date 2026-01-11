window.onload = function() {
    console.log("Website loaded successfully");
};
// Add shadow to navbar on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 30px rgba(0,0,0,0.3)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    }
});
