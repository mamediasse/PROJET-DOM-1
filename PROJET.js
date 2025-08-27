// Données des articles du panier
let cartData = [
    {
        id: 1,
        name: "Chaussures de sport Nike",
        description: "Chaussures de running confortables",
        price: 89.99,
        quantity: 2,
        liked: false,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&h=150&fit=crop"
    },
    {
        id: 2,
        name: "T-shirt Premium",
        description: "T-shirt en coton bio de qualité",
        price: 24.99,
        quantity: 1,
        liked: false,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&h=150&fit=crop"
    },
    {
        id: 3,
        name: "Sac à dos Voyage",
        description: "Sac à dos résistant pour voyages",
        price: 45.50,
        quantity: 1,
        liked: false,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150&h=150&fit=crop"
    }
];

// Constantes
const SHIPPING_COST = 5.99;

// Éléments DOM
const cartItemsContainer = document.getElementById('cartItems');
const emptyCartContainer = document.getElementById('emptyCart');
const subtotalElement = document.getElementById('subtotal');
const totalElement = document.getElementById('total');

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateCartDisplay();
});

// Initialiser les écouteurs d'événements
function initializeEventListeners() {
    // Délégation d'événements pour les boutons dynamiques
    cartItemsContainer.addEventListener('click', handleCartItemClick);
    
    // Empêcher la propagation des clics sur les contrôles de quantité
    cartItemsContainer.addEventListener('click', function(e) {
        if (e.target.closest('.quantity-controls')) {
            e.stopPropagation();
        }
    });
}

// Gestionnaire principal des clics sur les articles du panier
function handleCartItemClick(event) {
    const target = event.target;
    const button = target.closest('button');
    
    if (!button) return;
    
    const itemId = parseInt(button.dataset.id);
    
    if (button.classList.contains('plus')) {
        increaseQuantity(itemId);
    } else if (button.classList.contains('minus')) {
        decreaseQuantity(itemId);
    } else if (button.classList.contains('heart-btn')) {
        toggleLike(itemId);
    } else if (button.classList.contains('remove-btn')) {
        removeItem(itemId);
    }
}

// Augmenter la quantité d'un article
function increaseQuantity(itemId) {
    const item = cartData.find(item => item.id === itemId);
    if (item) {
        item.quantity++;
        updateQuantityDisplay(itemId, item.quantity);
        updateCartTotals();
        animateQuantityChange(itemId);
    }
}

// Diminuer la quantité d'un article
function decreaseQuantity(itemId) {
    const item = cartData.find(item => item.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateQuantityDisplay(itemId, item.quantity);
        updateCartTotals();
        animateQuantityChange(itemId);
    }
}

// Basculer l'état "aimé" d'un article
function toggleLike(itemId) {
    const item = cartData.find(item => item.id === itemId);
    if (item) {
        item.liked = !item.liked;
        updateLikeDisplay(itemId, item.liked);
    }
}

// Supprimer un article du panier
function removeItem(itemId) {
    const itemElement = document.querySelector(`[data-id="${itemId}"].cart-item`);
    
    if (itemElement) {
        // Animation de suppression
        itemElement.classList.add('removing');
        
        // Supprimer l'élément après l'animation
        setTimeout(() => {
            cartData = cartData.filter(item => item.id !== itemId);
            updateCartDisplay();
        }, 300);
    }
}

// Mettre à jour l'affichage de la quantité
function updateQuantityDisplay(itemId, quantity) {
    const quantityElement = document.querySelector(`.quantity[data-id="${itemId}"]`);
    const minusButton = document.querySelector(`.quantity-btn.minus[data-id="${itemId}"]`);
    
    if (quantityElement) {
        quantityElement.textContent = quantity;
    }
    
    // Désactiver le bouton moins si la quantité est 1
    if (minusButton) {
        minusButton.disabled = quantity <= 1;
    }
}

// Mettre à jour l'affichage du bouton "j'aime"
function updateLikeDisplay(itemId, liked) {
    const heartButton = document.querySelector(`.heart-btn[data-id="${itemId}"]`);
    
    if (heartButton) {
        if (liked) {
            heartButton.classList.add('liked');
        } else {
            heartButton.classList.remove('liked');
        }
    }
}

// Animation lors du changement de quantité
function animateQuantityChange(itemId) {
    const quantityElement = document.querySelector(`.quantity[data-id="${itemId}"]`);
    
    if (quantityElement) {
        quantityElement.classList.add('quantity-update');
        setTimeout(() => {
            quantityElement.classList.remove('quantity-update');
        }, 300);
    }
}

// Calculer le sous-total
function calculateSubtotal() {
    return cartData.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

// Calculer le total avec livraison
function calculateTotal() {
    const subtotal = calculateSubtotal();
    return cartData.length > 0 ? subtotal + SHIPPING_COST : 0;
}

// Mettre à jour les totaux affichés
function updateCartTotals() {
    const subtotal = calculateSubtotal();
    const total = calculateTotal();
    
    subtotalElement.textContent = `${subtotal.toFixed(2)} €`;
    totalElement.textContent = `${total.toFixed(2)} €`;
}

// Mettre à jour l'affichage complet du panier
function updateCartDisplay() {
    if (cartData.length === 0) {
        showEmptyCart();
    } else {
        showCartItems();
        updateCartTotals();
        
        // Mettre à jour les états des boutons
        cartData.forEach(item => {
            updateQuantityDisplay(item.id, item.quantity);
            updateLikeDisplay(item.id, item.liked);
        });
    }
}

// Afficher le panier vide
function showEmptyCart() {
    cartItemsContainer.parentElement.style.display = 'none';
    emptyCartContainer.style.display = 'block';
}

// Afficher les articles du panier
function showCartItems() {
    cartItemsContainer.parentElement.style.display = 'block';
    emptyCartContainer.style.display = 'none';
}

// Fonctions utilitaires pour le formatage
function formatPrice(price) {
    return `${price.toFixed(2)} €`;
}

// Fonction pour ajouter un nouvel article (pour extension future)
function addItem(newItem) {
    // Vérifier si l'article existe déjà
    const existingItem = cartData.find(item => item.id === newItem.id);
    
    if (existingItem) {
        existingItem.quantity += newItem.quantity || 1;
    } else {
        cartData.push({
            ...newItem,
            quantity: newItem.quantity || 1,
            liked: false
        });
    }
    
    updateCartDisplay();
}

// Fonction pour vider complètement le panier
function clearCart() {
    cartData = [];
    updateCartDisplay();
}

// Fonction pour obtenir le nombre total d'articles
function getTotalItemCount() {
    return cartData.reduce((total, item) => total + item.quantity, 0);
}

// Fonction pour obtenir les articles aimés
function getLikedItems() {
    return cartData.filter(item => item.liked);
}

// Exposer certaines fonctions globalement pour les tests ou l'extension
window.CartManager = {
    addItem,
    clearCart,
    getTotalItemCount,
    getLikedItems,
    cartData: () => [...cartData] // Retourner une copie pour éviter les modifications directes
};

// Gestion du bouton de paiement
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cartData.length === 0) {
                alert('Votre panier est vide !');
                return;
            }
            
            const total = calculateTotal();
            const itemCount = getTotalItemCount();
            
            alert(`Redirection vers le paiement...\n\nRésumé de votre commande :\n- ${itemCount} article(s)\n- Total : ${total.toFixed(2)} €`);
        });
    }
});

// Gestion des touches clavier pour l'accessibilité
document.addEventListener('keydown', function(event) {
    // Permettre la navigation au clavier
    if (event.key === 'Enter' || event.key === ' ') {
        const focusedElement = document.activeElement;
        
        if (focusedElement.classList.contains('quantity-btn') || 
            focusedElement.classList.contains('heart-btn') || 
            focusedElement.classList.contains('remove-btn')) {
            event.preventDefault();
            focusedElement.click();
        }
    }
});

// Sauvegarde automatique dans le localStorage (optionnel)
function saveCartToStorage() {
    try {
        localStorage.setItem('shopping-cart', JSON.stringify(cartData));
    } catch (error) {
        console.warn('Impossible de sauvegarder le panier dans le localStorage:', error);
    }
}

function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('shopping-cart');
        if (savedCart) {
            cartData = JSON.parse(savedCart);
            updateCartDisplay();
        }
    } catch (error) {
        console.warn('Impossible de charger le panier depuis le localStorage:', error);
    }
}

// Sauvegarder automatiquement à chaque modification
const originalCartData = cartData;
function watchCartChanges() {
    // Observer les changements et sauvegarder
    const observer = new MutationObserver(function() {
        saveCartToStorage();
    });
    
    // Observer les changements dans le conteneur du panier
    observer.observe(cartItemsContainer, {
        childList: true,
        subtree: true,
        attributes: true
    });
}

// Initialiser la surveillance des changements
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    watchCartChanges();
});
