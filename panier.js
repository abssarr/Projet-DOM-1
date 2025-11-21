// Sélection des éléments
const cards = document.querySelectorAll('.card-body > .card');
const totalEl = document.querySelector('.total-price .total');

// Fonction pour mettre à jour le total
function updateTotal() {
    let total = 0;

    cards.forEach(card => {
        const priceText = card.querySelector('.unit-price').textContent;
        const price = parseFloat(priceText.replace('$', '').trim());
        const qty = parseInt(card.querySelector('.quantity').textContent);

        total += price * qty;
    });

    totalEl.textContent = total + ' $';
}

// Pour chaque carte produit
cards.forEach(card => {
    const plusBtn = card.querySelector('.fa-plus-circle');
    const minusBtn = card.querySelector('.fa-minus-circle');
    const qtyEl = card.querySelector('.quantity');
    const deleteBtn = card.querySelector('.fa-trash-alt');
    const likeBtn = card.querySelector('.fa-heart');

    // + : augmenter quantité
    plusBtn.addEventListener('click', () => {
        qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
        updateTotal();
    });

    // - : diminuer quantité (min 0)
    minusBtn.addEventListener('click', () => {
        let current = parseInt(qtyEl.textContent);
        if (current > 0) {
            qtyEl.textContent = current - 1;
            updateTotal();
        }
    });

    // Supprimer produit
    deleteBtn.addEventListener('click', () => {
        card.parentElement.remove(); // supprime la div .card-body qui contient la carte
        updateTotal();
    });

    // Like toggle
    likeBtn.addEventListener('click', () => {
        likeBtn.classList.toggle('liked');
    });
});

// Calcul initial
updateTotal();
