document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('navbar');

    // Gère le fond de la barre de navigation au scroll (CORRECTION)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Ajoute la classe 'scrolled' pour solidifier le fond
            navbar.classList.add('scrolled');
        } else {
            // Retire la classe 'scrolled' en haut de page
            navbar.classList.remove('scrolled');
        }
    });

    // 1. Observer pour les animations au scroll (Animation 'fade-in')
    const elementsToAnimate = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Déclenche l'animation
                entry.target.classList.add('visible');
                // Optionnel: Décommenter si l'on veut que l'animation ne se déclenche qu'une seule fois
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 // Déclenchement quand 10% de l'élément est visible
    });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // 2. Smooth scroll pour les liens de navigation (On-Page)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetElement = document.querySelector(this.getAttribute('href'));
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});