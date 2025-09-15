<script>
  // Ajout pour le popup mon compte
  import AccountModal from "./accountModal.svelte";
  let accountOpen = $state(false);
  import { get } from "svelte/store";
  import { createOrder } from "../api/orderApi.js";
  import { login, register } from "../api/auth.js";
  import {
    user,
    isAuthenticated,
    setUser,
    logout,
    initAuth,
  } from "../api/authStore.js";
  import {
    cartItems,
    totalItems,
    totalPrice,
    shouldOpenCart,
    addToCart,
    updateQuantity,
    downQuantity,
    setQuantity,
    deleteItem,
    emptyCart,
  } from "../api/cartStore.js";
  import { createOrderPage } from "../api/orderUtils.js";
  import { onMount } from "svelte";

  // États des popups
  let showInscriptionPopup = $state(false);
  let showConnexionPopup = $state(false);
  let showCartPopup = $state(false);

  // Messages d'erreur
  let inscriptionError = $state("");
  let connexionError = $state("");

  // Variables pour stocker les fonctions de nettoyage des event listeners
  let cleanupFunctions = [];

  // Variable pour éviter les conflits d'ouverture automatique
  let autoOpenTimeout = null;

  onMount(() => {
    // Initialiser l'authentification
    initAuth();

    // Gestion du bouton hero si présent
    const bouton = document.querySelector(".hero-text button");
    if (bouton) {
      bouton.addEventListener("click", function () {
        window.location.href = "/catalogue";
      });
    }

    // Écouter les événements du catalogue
    catalogEventListenning();

    // Nettoyer les event listeners au démontage
    return () => {
      cleanupFunctions.forEach((cleanup) => cleanup());
      cleanupFunctions = [];
      if (autoOpenTimeout) clearTimeout(autoOpenTimeout);
    };
  });

  // Fonction pour écouter les événements du catalogue
  function catalogEventListenning() {
    // Fonction pour gérer l'ajout au panier avec stock
    function handleAddToCart(event) {
      console.log("Add to cart event received:", event.detail);

      // Supporter les deux formats d'événement
      let tree, maxStock;
      if (event.detail.tree) {
        // Nouveau format avec stock
        tree = event.detail.tree;
        maxStock = event.detail.maxStock;
      } else {
        // Ancien format (compatibilité)
        tree = event.detail;
        maxStock = event.detail.stock || null;
      }

      console.log("Adding tree to cart:", tree, "with stock:", maxStock);
      const wasAdded = addToCart(tree, maxStock);

      if (wasAdded) {
        console.log("Tree added to cart successfully");
        // Ouvrir automatiquement le panier après un court délai
        // if (autoOpenTimeout) clearTimeout(autoOpenTimeout);
        // autoOpenTimeout = setTimeout(() => {
        // if (!showCartPopup) {
         //   console.log("Auto-opening cart popup");
          //  openCartPopup();
         // }
        //}, 300);
      }
    }

    // Fonction pour gérer l'ouverture du panier
    function handleOpenCart() {
      console.log("Open cart event received");
      openCartPopup();
    }

    // Ajouter les event listeners
    window.addEventListener("ajouterAuPanier", handleAddToCart);
    window.addEventListener("ouvrirPanier", handleOpenCart);

    // Stocker les fonctions de nettoyage
    cleanupFunctions.push(
      () => window.removeEventListener("ajouterAuPanier", handleAddToCart),
      () => window.removeEventListener("ouvrirPanier", handleOpenCart)
    );
  }

  async function handleInscriptionSubmit(event) {
    event.preventDefault();
    inscriptionError = "";

    const formData = new FormData(event.target);
    const userData = {
      firstname: String(formData.get("firstname") ?? "").trim(),
      lastname: String(formData.get("lastname") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };

    // Validation côté client
    if (
      !userData.firstname ||
      !userData.lastname ||
      !userData.email ||
      !userData.password
    ) {
      inscriptionError = "Tous les champs sont obligatoires";
      return;
    }

    if (userData.password.length < 8) {
      inscriptionError = "Le mot de passe doit contenir au moins 8 caractères";
      return;
    }

    try {
      const result = await register(
        userData.firstname,
        userData.lastname,
        userData.email,
        userData.password
      );

      console.log("Inscription réussie:", result);

      // Mettre à jour le store
      if (result.user) {
        setUser(result.user);
        alert(`Inscription réussie ! Bienvenue ${userData.firstname} !`);
        closeInscriptionPopup();
        // Réinitialiser le formulaire
        event.target.reset();
      }
    } catch (error) {
      console.error("Erreur inscription:", error);
      inscriptionError = error.message || "Erreur lors de l'inscription";
    }
  }

  async function handleConnexionSubmit(event) {
    event.preventDefault();
    connexionError = "";

    const formData = new FormData(event.target);
    const loginData = {
      email: String(formData.get("email") ?? "").trim(),
      password: String(formData.get("password") ?? ""),
    };

    if (!loginData.email || !loginData.password) {
      connexionError = "Email et mot de passe requis";
      return;
    }

    try {
      const result = await login(loginData.email, loginData.password);
      console.log("Connexion réussie:", result);

      if (result.user) {
        setUser(result.user);
        alert(`Bienvenue ${result.user.firstname} !`);
        closeConnexionPopup();
        // Réinitialiser le formulaire
        event.target.reset();
      }
    } catch (error) {
      console.error("Erreur connexion:", error);
      connexionError = "Email ou mot de passe incorrect";
    }
  }

  async function handleLogout() {
    try {
      await logout();
      alert("Vous êtes déconnecté !");
    } catch (error) {
      console.error("Erreur déconnexion:", error);
    }
  }

async function orderProceed() {

if ($cartItems.length === 0) {
  alert("Votre panier est vide !");
  return;
}

if (!$isAuthenticated || !$user) {
  alert("Vous devez être connecté pour pouvoir commander !");
  closeCartPopup();
  openConnexionPopup();
  return;
}

try {
  // Préparer les données pour l'API
  const currentUser = get(user); // ← récupère l'utilisateur connecté
  const userId = currentUser?.id;

if (!userId) {
  console.error("Utilisateur non connecté");
  return;
}
  const total_price = $cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const trees = $cartItems.map(item => ({
    id: item.id,
    quantity: item.quantity,
  }));

  // Créer la commande en base de données
  console.log("userId transmis à createOrder:", userId);
  const createdOrder = await createOrder(trees, total_price, userId);
  console.log('Commande créée:', createdOrder);

  // Préparer les données pour la page de commande
  const orderData = {
    user: $user,
    cart: $cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
      description: item.description,
    })),
    timestamp: new Date().getTime(),
    total: $totalPrice,
    orderNumber: createdOrder.id // Utiliser l'ID de la commande créée
  };

  // Créer la page de commande dynamiquement
  const orderPage = createOrderPage(orderData);

  // Ouvrir dans un nouvel onglet avec le contenu HTML
  const newWindow = window.open(`${window.location.origin}/orders`);

  if (newWindow) {
    newWindow.document.write(orderPage);
    newWindow.document.close();

    // Vider le panier et fermer le popup
    emptyCart();
    closeCartPopup();

    // Message de confirmation
    setTimeout(() => {
      alert(
        "🎉 Votre commande a été créée ! Consultez le nouvel onglet pour les détails."
      );
    }, 500);
  } else {
    alert("Impossible d'ouvrir la page de commande.");
  }
} catch (error) {
  console.error('Erreur lors de la création de la commande:', error);
  alert('Erreur lors de la création de la commande. Veuillez réessayer.');
}
}

  // Fonction pour modifier la quantité depuis le panier
  function handleQuantityChange(itemId, newQuantity) {
    const numQuantity = parseInt(newQuantity);
    if (isNaN(numQuantity) || numQuantity < 1) {
      return;
    }

    setQuantity(itemId, numQuantity);
  }

  // Fonctions pour gérer les popups
  function openInscriptionPopup() {
    console.log("Opening inscription popup");
    showInscriptionPopup = true;
    showConnexionPopup = false;
    showCartPopup = false;
    inscriptionError = "";
  }

  function closeInscriptionPopup() {
    console.log("Closing inscription popup");
    showInscriptionPopup = false;
    inscriptionError = "";
  }

  function openConnexionPopup() {
    console.log("Opening connexion popup");
    showConnexionPopup = true;
    showInscriptionPopup = false;
    showCartPopup = false;
    connexionError = "";
  }

  function closeConnexionPopup() {
    console.log("Closing connexion popup");
    showConnexionPopup = false;
    connexionError = "";
  }

  function openCartPopup() {
    console.log("Opening cart popup - current state:", showCartPopup);

    // Annuler l'ouverture automatique en cours si elle existe
    if (autoOpenTimeout) {
      clearTimeout(autoOpenTimeout);
      autoOpenTimeout = null;
    }

    showCartPopup = true;
    showInscriptionPopup = false;
    showConnexionPopup = false;

    console.log("Cart popup opened - new state:", showCartPopup);
  }

  function closeCartPopup() {
    console.log("Closing cart popup");
    showCartPopup = false;
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeInscriptionPopup();
      closeConnexionPopup();
      closeCartPopup();
    }
  }

  function switchToConnexion() {
    closeInscriptionPopup();
    openConnexionPopup();
  }

  function switchToInscription() {
    closeConnexionPopup();
    openInscriptionPopup();
  }

  // Export de la fonction pour d'autres composants
  export { addToCart };

  let isMobile = $state(false);
  let showMenu = $state(false);

  onMount(() => {
    const checkMobile = () => {
      isMobile = window.innerWidth <= 1024;
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  });
</script>

<svelte:window onkeydown={handleKeydown} />

<header>
  <div class="logo">
    <img src="/logo2.png" alt="Green Roots Logo" />
    <a href="/"><span>Green Roots</span></a>
  </div>

  <nav>
    <!-- Desktop -->
    {#if !isMobile}
      {#if $isAuthenticated && $user}
        <span class="user-welcome">Bonjour {$user.firstname}!</span>
        <a href="/">Accueil</a>
        <a href="/catalogue" class="nav-button">Catalogue</a>
        <button
          type="button"
          class="nav-button"
          onclick={() => (accountOpen = true)}
        >
          Mon compte
        </button>
        <button type="button" onclick={handleLogout} class="nav-button">
          Déconnexion
        </button>
      {:else}
        <a href="/">Accueil</a>
        <a href="/catalogue" class="nav-button">Catalogue</a>
        <button type="button" onclick={openInscriptionPopup} class="nav-button">
          Inscription
        </button>
        <button type="button" onclick={openConnexionPopup} class="nav-button">
          Connexion
        </button>
      {/if}
    {/if}

    <!-- Mobile -->
    {#if isMobile}
      <div class="burger-menu">
        <button
          class="burger-btn"
          onclick={() => (showMenu = !showMenu)}
          aria-label="Toggle menu">☰</button>

        {#if showMenu}
          <div class="burger-dropdown">
             {#if $isAuthenticated && $user}
              <span class="user-welcome-mobile">Bonjour {$user.firstname}!</span>
            <a href="/" onclick={() => (showMenu = false)}>Accueil</a>
            <a href="/catalogue" onclick={() => (showMenu = false)}>Catalogue</a
            >
              <button
                type="button"
                class="nav-button-mobile"
                onclick={() => {
                  accountOpen = true;
                  showMenu = false;
                }}
              >
                Mon compte
              </button>
              <button
                type="button"
                class="nav-button-mobile"
                onclick={() => {
                  handleLogout();
                  showMenu = false;
                }}
              >
                Déconnexion
              </button>
            {:else}
            <a href="/" onclick={() => (showMenu = false)}>Accueil</a>
            <a href="/catalogue" onclick={() => (showMenu = false)}>Catalogue</a>
              <button
                type="button"
                class="nav-button-mobile"
                onclick={() => {
                  openInscriptionPopup();
                  showMenu = false;
                }}
              >
                Inscription
              </button>
              <button
                type="button"
                class="nav-button-mobile"
                onclick={() => {
                  openConnexionPopup();
                  showMenu = false;
                }}
              >
                Connexion
              </button>
            {/if}
          </div>
        {/if}
      </div>
    {/if}

    <!-- Panier (toujours visible) -->
    <button type="button" onclick={openCartPopup} class="cart-button">
      <img src="/panier4.png" alt="Cart" />
      {#if $totalItems > 0}
        <span class="cart-badge">{$totalItems}</span>
      {/if}
    </button>
    <!--popup mon compte qui s'ouvre tjrs -->
     <AccountModal bind:open={accountOpen} />
  </nav>
</header>

<!-- Registration Popup -->
{#if showInscriptionPopup}
  <div class="popup-overlay" onclick={closeInscriptionPopup}>
    <div class="popup-content" onclick={(e) => e.stopPropagation()}>
      <div class="popup-header">
        <h2>Inscription</h2>
        <button
          type="button"
          class="close-button"
          onclick={closeInscriptionPopup}>×</button
        >
      </div>

      <form onsubmit={handleInscriptionSubmit} class="inscription-form">
        {#if inscriptionError}
          <div class="error-message">{inscriptionError}</div>
        {/if}

        <div class="form-group">
          <label for="firstname">Prénom</label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            required
            placeholder="Votre prénom"
          />
        </div>

        <div class="form-group">
          <label for="lastname">Nom</label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            required
            placeholder="Votre nom de famille"
          />
        </div>

        <div class="form-group">
          <label for="email-inscription">Email</label>
          <input
            type="email"
            id="email-inscription"
            name="email"
            required
            placeholder="votre.email@example.com"
          />
        </div>

        <div class="form-group">
          <label for="password">Mot de passe</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="min. 8 caractères, 1 chiffre, 1 majuscule"
            minlength="8"
          />
        </div>

        <div class="form-actions">
          <button
            type="button"
            class="cancel-btn"
            onclick={closeInscriptionPopup}>Annuler</button
          >
          <button type="submit" class="submit-btn">Inscription</button>
        </div>

        <div class="form-footer">
          <p>
            Vous avez déjà un compte ?
            <button type="button" class="switch-btn" onclick={switchToConnexion}
              >Connexion</button
            >
          </p>
        </div>
      </form>
    </div>
  </div>
{/if}

<!-- Login Popup -->
{#if showConnexionPopup}
  <div class="popup-overlay" onclick={closeConnexionPopup}>
    <div class="popup-content" onclick={(e) => e.stopPropagation()}>
      <div class="popup-header">
        <h2>Connexion</h2>
        <button type="button" class="close-button" onclick={closeConnexionPopup}
          >×</button
        >
      </div>

      <form onsubmit={handleConnexionSubmit} class="connexion-form">
        {#if connexionError}
          <div class="error-message">{connexionError}</div>
        {/if}

        <div class="form-group">
          <label for="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="Votre.email@example.com"
          />
        </div>

        <div class="form-group">
          <label for="password-login">Mot de passe</label>
          <input
            type="password"
            id="password-login"
            name="password"
            required
            placeholder="Votre mot de passe"
          />
        </div>

        <div class="form-group">
          <label class="checkbox-label">
            <input type="checkbox" name="rememberMe" />
            <span class="checkmark"></span>
            Se souvenir de moi
          </label>
        </div>

        <div class="form-actions">
          <button type="button" class="cancel-btn" onclick={closeConnexionPopup}
            >Annuler</button
          >
          <button type="submit" class="submit-btn">Se connecter</button>
        </div>

        <div class="form-footer">
          <p>
            Vous n'avez pas encore de compte ?
            <button
              type="button"
              class="switch-btn"
              onclick={switchToInscription}>Inscription</button
            >
          </p>
          <p>
            <button type="button" class="forgot-password-btn"
              >Mot de passe oublié ?</button
            >
          </p>
        </div>
      </form>
    </div>
  </div>
{/if}

<!-- Cart Popup -->
{#if showCartPopup}
  <div class="popup-overlay" onclick={closeCartPopup}>
    <div class="popup-content cart-popup" onclick={(e) => e.stopPropagation()}>
      <div class="popup-header">
        <h2>Mon panier</h2>
        <button type="button" class="close-button" onclick={closeCartPopup}
          >×</button
        >
      </div>

      <div class="cart-content">
        {#if $cartItems.length === 0}
          <div class="empty-cart">
            <h3>Votre panier est vide</h3>
            <p>
              Découvrez notre catalogue d'arbres et commencez les plantations !
            </p>
            <a href="/catalogue" class="btn-catalogue" onclick={closeCartPopup}
              >Voir le catalogue</a
            >
          </div>
        {:else}
          <div class="cart-items">
            {#each $cartItems as item (item.id)}
              <div class="cart-item">
                <div class="item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div class="item-details">
                  <h4>{item.name}</h4>
                  <p class="item-description">{item.description}</p>
                  <div class="item-price">€{item.price.toFixed(2)}</div>
                </div>

                <div class="item-quantity">
                  <button
                    type="button"
                    class="qty-btn"
                    onclick={() => downQuantity(item.id)}
                    disabled={item.quantity <= 1}>−</button
                  >
                  <input
                    type="number"
                    class="qty-input"
                    value={item.quantity}
                    min="1"
                    max={item.maxStock || 999}
                    onchange={(e) =>
                      handleQuantityChange(item.id, e.currentTarget.value)}
                  />
                  <button
                    type="button"
                    class="qty-btn"
                    onclick={() => updateQuantity(item.id)}
                    disabled={item.maxStock && item.quantity >= item.maxStock}
                  >
                    +
                  </button>
                </div>

                <div class="item-total">
                  €{(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  type="button"
                  class="remove-item"
                  onclick={() => deleteItem(item.id)}
                  title="Retirer cet article">🗑️</button
                >

                <!--{#if item.maxStock}
                  <div class="stock-info">Stock: {item.maxStock}</div>
                {/if} rendre le stock invisble sur le panier-->
              </div>
            {/each}
          </div>

          <div class="cart-summary">
            <div class="summary-line">
              <span>Total des arbres:</span>
              <span>{$totalItems}</span>
            </div>
            <div class="summary-line total-price">
              <span>Prix total:</span>
              <span>€{$totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <div class="cart-actions">
            <button type="button" class="btn-vider" onclick={emptyCart}
              >Vider le panier</button
            >
            {#if $isAuthenticated && $user}
              <button type="button" class="btn-commander" onclick={orderProceed}
                >Commander</button
              >
            {:else}
              <button
                type="button"
                class="btn-login-required"
                onclick={() => {
                  closeCartPopup();
                  openConnexionPopup();
                }}
              >
                Se connecter pour commander
              </button>
            {/if}
          </div>
        {/if}
      </div>
    </div>
  </div>
{/if}

<style>
  a {
    text-decoration: none; /* Enlève le soulignement */
    color: inherit; /* Garde la couleur originale */
  }

  /* Styles pour le menu burger */
  .burger-menu {
    position: relative;
  }

  .burger-btn {
    font-size: 1.8rem;
    background: none;
    border: none;
    cursor: pointer;
    color: #2e4d2c;
    padding: 0.5rem;
    border-radius: 4px;
    transition: background-color 0.2s ease;
  }

  .burger-btn:hover {
    background-color: rgba(46, 77, 44, 0.1);
  }

  .burger-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    padding: 1rem;
    min-width: 200px;
    z-index: 100;
    border: 1px solid #e5e5e5;
  }

  .burger-dropdown a,
  .nav-button-mobile {
    display: block;
    padding: 0.75rem 1rem;
    text-decoration: none;
    color: #2e4d2c;
    font-size: 1.1rem;
    border-radius: 4px;
    transition: background-color 0.2s ease;
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    cursor: pointer;
    font-family: "Montserrat", sans-serif;
  }

  .burger-dropdown a:hover,
  .nav-button-mobile:hover {
    background-color: rgba(46, 77, 44, 0.1);
  }

  .user-welcome-mobile {
    display: block;
    padding: 0.75rem 1rem;
    color: #2e4d2c;
    font-size: 1, 1rem;
    font-weight: 500;
    background-color: rgba(46, 77, 44, 0.1);
    border-radius: 4px;
    margin-bottom: 0.5rem;
  }

  /* Media queries pour s'assurer que ça fonctionne */
  @media (min-width: 1025px) {
    .burger-menu {
      display: none;
    }
  }

  @media (max-width: 1024px) {
    nav a:not(.burger-dropdown a),
    .nav-button:not(.nav-button-mobile) {
      display: none;
    }

    .user-welcome {
      display: none;
    }
  }
  .burger-menu {
    position: relative;
  }

  .burger-menu button {
    font-size: 4 rem;
    background: none;
    border: none;
    cursor: pointer;
  }

  .burger-menu nav {
    position: absolute;
    top: 100%;
    left: 0;
    background: white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    padding: 1rem;
  }

  /* Badge panier */
  .cart-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background-color: #ff4444;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    font-size: 0.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
  }

  .cart-button {
    position: relative;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    display: flex;
    align-items: center;
  }

  .cart-button img {
    width: 35px;
    height: 35px;
    vertical-align: middle;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background-color: #e8e4dc;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .logo img {
    height: 4rem;
    width: auto;
  }

  .logo span {
    font-size: 2rem;
    font-weight: bold;
    color: #2e4d2c;
    font-family: "Georgia", serif;
  }

  nav {
    display: flex;
    align-items: center;
    gap: 1.2rem;
  }

  nav a,
  .nav-button {
    text-decoration: none;
    color: #2e4d2c;
    font-size: 1.2rem;
    transition: color 0.2s ease;
    font-family: "Montserrat", sans-serif;
    background: none;
    border: none;
    cursor: pointer;
  }

  nav a:hover,
  .nav-button:hover {
    color: #1f3e1b;
  }

  .user-welcome {
    color: #2e4d2c;
    font-size: 1.1rem;
    font-weight: 500;
    font-family: "Montserrat", sans-serif;
    padding: 0.5rem 1rem;
    background-color: rgba(46, 77, 44, 0.1);
    border-radius: 20px;
    border: 1px solid rgba(46, 77, 44, 0.2);
  }

  /* Popups */
  .popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .popup-content {
    background: white;
    border-radius: 12px;
    padding: 0;
    width: 90%;
    max-width: 400px;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    animation: slideUp 0.3s ease;
  }

  .cart-popup {
    max-width: 600px;
  }

  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #e5e5e5;
    background-color: #2e4d2c;
    color: white;
    border-radius: 12px 12px 0 0;
  }

  .popup-header h2 {
    margin: 0;
    font-size: 1.5rem;
    font-family: "Georgia", serif;
  }

  .close-button {
    background: none;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    color: white;
    line-height: 1;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    transition: background-color 0.3s ease;
  }

  .close-button:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  /* Form Styles */
  .inscription-form,
  .connexion-form {
    padding: 2rem;
  }

  .form-group {
    margin-bottom: 1.5rem;
  }

  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
    font-family: "Montserrat", sans-serif;
  }

  .form-group input {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid #e5e5e5;
    border-radius: 8px;
    font-size: 1rem;
    font-family: "Montserrat", sans-serif;
    transition: border-color 0.3s ease;
  }

  .form-group input:focus {
    outline: none;
    border-color: #2e4d2c;
  }

  .checkbox-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .checkbox-label input[type="checkbox"] {
    width: auto;
  }

  .form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2rem;
  }

  .cancel-btn,
  .submit-btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    font-family: "Montserrat", sans-serif;
    transition: all 0.3s ease;
  }

  .cancel-btn {
    background-color: #f5f5f5;
    color: #666;
  }

  .cancel-btn:hover {
    background-color: #e5e5e5;
  }

  .submit-btn {
    background-color: #2e4d2c;
    color: white;
  }

  .submit-btn:hover {
    background-color: #1f3e1b;
  }

  .form-footer {
    margin-top: 1.5rem;
    text-align: center;
    font-size: 0.9rem;
    color: #666;
  }

  .switch-btn,
  .forgot-password-btn {
    background: none;
    border: none;
    color: #2e4d2c;
    text-decoration: underline;
    cursor: pointer;
    font-size: inherit;
  }

  .switch-btn:hover,
  .forgot-password-btn:hover {
    color: #1f3e1b;
  }

  /* Cart Styles */
  .cart-content {
    padding: 1.5rem;
    max-height: 500px;
    overflow-y: auto;
  }

  .empty-cart {
    text-align: center;
    padding: 2rem 1rem;
  }

  .empty-cart h3 {
    color: #666;
    margin-bottom: 0.5rem;
    font-family: "Georgia", serif;
  }

  .empty-cart p {
    color: #999;
    margin-bottom: 1.5rem;
    font-family: "Montserrat", sans-serif;
  }

  .btn-catalogue {
    display: inline-block;
    background-color: #2e4d2c;
    color: white;
    padding: 0.75rem 1.5rem;
    text-decoration: none;
    border-radius: 8px;
    font-family: "Montserrat", sans-serif;
    transition: background-color 0.3s ease;
  }

  .btn-catalogue:hover {
    background-color: #1f3e1b;
  }

  .cart-item {
    display: grid;
    grid-template-columns: 60px 1fr auto auto auto;
    gap: 1rem;
    align-items: center;
    padding: 1rem 0;
    border-bottom: 1px solid #e5e5e5;
  }

  .cart-item:last-child {
    border-bottom: none;
  }

  .item-image img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
    background-color: #f0f0f0;
  }

  .item-details h4 {
    margin: 0 0 0.25rem 0;
    color: #333;
    font-size: 1rem;
    font-family: "Georgia", serif;
  }

  .item-description {
    margin: 0;
    font-size: 0.8rem;
    color: #666;
    font-family: "Montserrat", sans-serif;
  }

  .item-price {
    font-size: 0.9rem;
    color: #2e4d2c;
    font-weight: 500;
    margin-top: 0.25rem;
    font-family: "Montserrat", sans-serif;
  }

  .item-quantity {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .qty-btn {
    width: 30px;
    height: 30px;
    border: 1px solid #ddd;
    background: white;
    cursor: pointer;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: all 0.2s ease;
  }

  .qty-btn:hover:not(:disabled) {
    background-color: #f0f0f0;
    border-color: #ccc;
  }

  .qty-btn:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .qty-display {
    min-width: 20px;
    text-align: center;
    font-size: 1rem;
    font-family: "Montserrat", sans-serif;
  }

  .item-total {
    font-size: 1rem;
    font-weight: bold;
    color: #2e4d2c;
    font-family: "Montserrat", sans-serif;
  }

  .remove-item {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    color: #ff4444;
    transition: color 0.2s ease;
  }

  .remove-item:hover {
    color: #cc0000;
  }

  .cart-summary {
    border-top: 2px solid #e5e5e5;
    padding-top: 1rem;
    margin-top: 1rem;
  }

  .summary-line {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    font-family: "Montserrat", sans-serif;
  }

  .total-price {
    font-weight: bold;
    font-size: 1.2rem;
    color: #2e4d2c;
    border-top: 1px solid #e5e5e5;
    padding-top: 0.5rem;
    margin-top: 0.5rem;
  }

  .cart-actions {
    display: flex;
    gap: 1rem;
    justify-content: space-between;
    margin-top: 1.5rem;
  }

  .btn-vider,
  .btn-commander {
    flex: 1;
    padding: 0.75rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    font-family: "Montserrat", sans-serif;
    transition: all 0.3s ease;
  }

  .btn-vider {
    background-color: #f5f5f5;
    color: #666;
  }

  .btn-vider:hover {
    background-color: #e5e5e5;
  }

  .btn-commander {
    background-color: #2e4d2c;
    color: white;
  }

  .btn-commander:hover {
    background-color: #1f3e1b;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    header {
      padding: 0.5rem 1rem;
    }

    .logo span {
      font-size: 1.5rem;
    }

    nav {
      gap: 0.8rem;
    }

    nav a,
    .nav-button {
      font-size: 1rem;
    }

    .popup-content {
      width: 95%;
      margin: 1rem;
    }

    .cart-item {
      grid-template-columns: 50px 1fr auto;
      gap: 0.5rem;
    }

    .item-quantity,
    .item-total {
      grid-column: 2 / -1;
      justify-self: end;
      margin-top: 0.5rem;
    }

    .remove-item {
      grid-column: 3;
      grid-row: 1;
    }

    .cart-actions {
      flex-direction: column;
    }
  }
</style>