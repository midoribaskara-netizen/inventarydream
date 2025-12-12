// fonction changement de mode 
function changemode() {
    const body = document.body;
    const btn = document.getElementById("mode-btn");

    body.classList.toggle("dark-mode"); // active ou desactive la classe dark mode sur le body
//changement de texte sur le bouton 
    if (body.classList.contains("dark-mode")) {
        btn.textContent = "Mode Family";
    } else {
        btn.textContent = "Mode Espion";
    }
}
// execution lorsque tout est chargé sur la page
document.addEventListener("DOMContentLoaded", () => {
    const cartes = document.querySelectorAll(".tab-card");// selectionne toutes les cartes

// clic sur une carte
    cartes.forEach(carte => {
        const description = carte.querySelector(".carte-description");

        carte.addEventListener("click", () => {
    // Vérifie si la carte cliquée est déjà seule visible
            const isOnlyOneVisible = Array.from(cartes).every(
                c => c.classList.contains("hidden") || c === carte
            );

            if (isOnlyOneVisible) {
    // Si seule visible, réafficher toutes les cartes et fermer la description
                cartes.forEach(c => {
                    c.classList.remove("hidden");
                    c.querySelector(".carte-description").classList.remove("active");
                });
            } else {
    // Sinon, cacher toutes les autres cartes
                cartes.forEach(c => {
                    if (c !== carte) {
                        c.classList.add("hidden");
                        c.querySelector(".carte-description").classList.remove("active");
                    } else {
                        c.classList.remove("hidden");// ferme la description
                        description.classList.add("active");//affiche la description
                    }
                });
            }
        });
    });
});
// Menu burger
    const hamMenu = document.querySelector('.ham-menu');
    const burgerMenu = document.querySelector('.burger-menu');
// clic sur le bouton burger
    hamMenu.addEventListener('click', () => {
        hamMenu.classList.toggle('active');
        burgerMenu.classList.toggle('active');// ouvre ou ferme le menu
    });

    burgerMenu.addEventListener('click', () => {
        hamMenu.classList.remove('active'); // reinitialise le bouton burger
        burgerMenu.classList.remove('active'); //ferme le menu
    });



