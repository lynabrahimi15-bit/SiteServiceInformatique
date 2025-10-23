// On récupère le bouton du menu burger et le menu de navigation
        const toggle = document.getElementById('menu-toggle');
        const nav = document.getElementById('nav');

        // Quand on clique sur le bouton burger
        toggle.addEventListener('click', () => {
            // On ajoute/enlève la classe "open" pour afficher ou cacher le menu
            nav.classList.toggle('open');
        });