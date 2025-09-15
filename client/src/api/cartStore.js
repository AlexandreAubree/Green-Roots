import { writable, derived, get } from 'svelte/store';

// ajout Daniela
// Charger le panier depuis localStorage au démarrage
const storedCart = JSON.parse(localStorage.getItem("cartItems")) || [];

// Store pour les items du panier
export const cartItems = writable(storedCart); // modif Daniela avant il y avait witrable([])

// ajout Daniela
// Sauvegarder automatiquement à chaque modification
cartItems.subscribe((items) => {
  localStorage.setItem("cartItems", JSON.stringify(items));
});

// Store pour contrôler l'ouverture automatique du panier
export const shouldOpenCart = writable(false);

// Store computed pour le nombre total d'items
export const totalItems = derived(
  cartItems,
  ($cartItems) => $cartItems.reduce((total, item) => {
    const quantity = typeof item.quantity === 'number' ? item.quantity : 0;
    return total + quantity;
  }, 0)
);

// Store computed pour le prix total
export const totalPrice = derived(
  cartItems,
  ($cartItems) => $cartItems.reduce((total, item) => {
    const price = typeof item.price === 'number' ? item.price : 0;
    const quantity = typeof item.quantity === 'number' ? item.quantity : 0;
    return total + price * quantity;
  }, 0)
);


// Fonction pour ajouter un arbre au panier avec vérification du stock
export function addToCart(tree, maxStock = null) {
  console.log('addToCart called with:', tree, 'maxStock:', maxStock);
  
  const currentItems = get(cartItems);
  const existingItemIndex = currentItems.findIndex(item => item.id === tree.id);
  
  let newItems = [...currentItems];
  let wasAdded = false;
  tree.price = parseFloat(tree.price);
  
  if (isNaN(tree.price) || !tree.name) {
    console.warn('Produit invalide, données manquantes :', tree);
    alert('Erreur : le produit ajouté est invalide.');
    return false;
  }

  if (existingItemIndex !== -1) {
    // Produit existant - augmenter la quantité
    const currentQuantity = newItems[existingItemIndex].quantity;
    
    if (maxStock === null || currentQuantity < maxStock) {
      newItems[existingItemIndex] = {
        ...newItems[existingItemIndex],
        quantity: currentQuantity + 1
      };
      wasAdded = true;
      console.log('Updated existing item quantity to:', currentQuantity + 1);
    } else {
      alert(`Stock insuffisant ! Maximum disponible: ${maxStock}`);
    }
  } else {
    // Nouveau produit
    if (maxStock === null || maxStock > 0) {
      newItems.push({ 
        ...tree,
        image: tree.photo || tree.image || null,
        quantity: 1, 
        maxStock: maxStock
      });
      wasAdded = true;
      console.log('Added new item to cart');
    } else {
      alert('Produit en rupture de stock !');
    }
  }
  
  if (wasAdded) {
    cartItems.set(newItems);
    console.log('Cart updated, new items:', newItems);
    
    // Déclencher l'ouverture du panier
    shouldOpenCart.set(true);
    console.log('shouldOpenCart set to true');
    
    // Réinitialiser après un court délai
    setTimeout(() => {
      shouldOpenCart.set(false);
      console.log('shouldOpenCart reset to false');
    }, 200);
  }
  
  return wasAdded;
}

// Fonction pour augmenter la quantité avec vérification du stock
export function updateQuantity(id) {
  console.log('updateQuantity called for id:', id);
  
  const currentItems = get(cartItems);
  const itemIndex = currentItems.findIndex(item => item.id === id);
  
  if (itemIndex === -1) return false;
  
  const item = currentItems[itemIndex];
  
  // Vérifier le stock si défini
  if (item.maxStock !== undefined && item.quantity >= item.maxStock) {
    alert(`Stock insuffisant ! Maximum disponible: ${item.maxStock}`);
    return false;
  }
  
  const newItems = [...currentItems];
  newItems[itemIndex] = {
    ...item,
    quantity: item.quantity + 1
  };
  
  cartItems.set(newItems);
  console.log('Quantity updated to:', item.quantity + 1);
  return true;
}

// Fonction pour diminuer la quantité
export function downQuantity(id) {
  console.log('downQuantity called for id:', id);
  
  const currentItems = get(cartItems);
  const itemIndex = currentItems.findIndex(item => item.id === id);
  
  if (itemIndex === -1) return false;
  
  const item = currentItems[itemIndex];
  
  if (item.quantity <= 1) return false;
  
  const newItems = [...currentItems];
  newItems[itemIndex] = {
    ...item,
    quantity: item.quantity - 1
  };
  
  cartItems.set(newItems);
  console.log('Quantity decreased to:', item.quantity - 1);
  return true;
}

// Fonction pour définir une quantité spécifique avec vérification du stock
export function setQuantity(id, newQuantity) {
  if (newQuantity < 1) return false;
  
  console.log('setQuantity called for id:', id, 'newQuantity:', newQuantity);
  
  const currentItems = get(cartItems);
  const itemIndex = currentItems.findIndex(item => item.id === id);
  
  if (itemIndex === -1) return false;
  
  const item = currentItems[itemIndex];
  
  if (item.maxStock !== undefined && newQuantity > item.maxStock) {
    alert(`Stock insuffisant ! Maximum disponible: ${item.maxStock}`);
    return false;
  }
  
  const newItems = [...currentItems];
  newItems[itemIndex] = {
    ...item,
    quantity: newQuantity
  };
  
  cartItems.set(newItems);
  console.log('Quantity set to:', newQuantity);
  return true;
}

// Fonction pour supprimer un objet
export function deleteItem(id) {
  console.log('deleteItem called for id:', id);
  
  const currentItems = get(cartItems);
  const newItems = currentItems.filter(item => item.id !== id);
  
  cartItems.set(newItems);
  console.log('Item deleted, remaining items:', newItems.length);
}

// Fonction pour vider le panier
export function emptyCart() {
  console.log('emptyCart called');
  cartItems.set([]);
}

// Fonction pour obtenir la quantité d'un produit dans le panier
export function getCartQuantity(productId) {
  const currentItems = get(cartItems);
  const item = currentItems.find(item => item.id === productId);
  return item ? item.quantity : 0;
}