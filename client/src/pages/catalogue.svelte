<script>
  import { onMount } from "svelte";
  import { getAllTrees } from "../api/tree.js";

  let maxPrice = $state("all");
  let trees = $state([]);
  let searchTerm = $state(""); // texte tapé dans la recherche

  // Fonction utilitaire pour enlever accents/majuscules
  function normalizeText(str) {
    if (!str) return "";
    return str
      .normalize("NFD") // décompose accents
      .replace(/[\u0300-\u036f]/g, "") // enlève diacritiques
      .toLowerCase();
  }
  // Filtrage par prix + recherche
  let filteredTrees = $derived(
    trees
      .filter((tree) => {
        if (maxPrice === "all") return true;
        if (maxPrice === "plus30") return tree.price > 30;
        return tree.price <= +maxPrice;
      })
      .filter((tree) =>
        normalizeText(tree.name).includes(normalizeText(searchTerm))
      )
  );

  // Fonction utilitaire pour tronquer les descriptions trop longues
  const truncate = (text, maxLength = 100) =>
    text && text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  // Fonction pour ajouter un arbre au panier
  function addTreeToCart(tree) {
    // Créer un événement personnalisé pour communiquer avec le composant parent
    const event = new CustomEvent("ajouterAuPanier", {
      detail: {
        id: tree.id,
        name: tree.name,
        price: tree.price,
        image: tree.photo || "/default-tree.jpg", // Image par défaut si pas de photo
        description: tree.description || "Description non disponible",
        species: tree.species,
        stock: tree.stock,
      },
      bubbles: true, // Important pour que l'événement remonte
    });

    // Dispatcher l'événement
    window.dispatchEvent(event);
    // Notification utilisateur
    alert(`${tree.name} a été ajouté à votre panier !`);
  }

  // Fonction pour ouvrir le panier
  function openCart() {
    const event = new CustomEvent("ouvrirPanier", { bubbles: true });
    window.dispatchEvent(event);
  }

  // au montage du composant, on va chercher les arbres depuis l'API
  onMount(async () => {
    try {
      const result = await getAllTrees();
      console.log("🌳 Arbres récupérés :", result);
      console.log("🌳 Premier arbre:", result[0]);

      trees = result;
      console.log("🌳 Trees assigné, length:", trees.length);
      console.log("🌳 Filtered trees length:", filteredTrees.length);
    } catch (err) {
      console.error("Impossible de charger les arbres 😢", err);
    }
  });
</script>

<section class="catalogue">
  <h2>Catalogue des arbres à planter</h2>
  <p>
    Choisissez votre arbre, ajoutez au panier et contribuez à la reforestation
    🌱
  </p>

  <!-- Filtre -->
  <div class="filters">
    <input
      type="text"
      placeholder="Rechercher un arbre..."
      bind:value={searchTerm}
    />

    <select bind:value={maxPrice}>
      <option value="all">Tous les prix</option>
      <option value="20">Jusqu'à 20 €</option>
      <option value="25">Jusqu'à 25 €</option>
      <option value="30">Jusqu'à 30 €</option>
      <option value="plus30">Plus de 30 €</option>
    </select>
  </div>

  <!-- Grille -->
  <div class="grid">
    {#if filteredTrees.length > 0}
      {#each filteredTrees as tree (tree.id)}
        <div class="card">
          <div class="image">
            {#if tree.photo}
              <img src={tree.photo} alt={tree.name} />
            {:else}
              <span>Pas d'image</span>
            {/if}
          </div>
          <h3>{tree.name || "Nom manquant"}</h3>
          <p class="price">{tree.price || 0} €</p>
          <p class="description">{truncate(tree.description, 120)}</p>
          <div class="actions">
            <button onclick={() => addTreeToCart(tree)}>
              Acheter un arbre
            </button>
            <a href={`/trees/${tree.id}`} class="btn-link">En savoir plus</a>
          </div>
        </div>
      {/each}
    {:else}
      <div class="no-results">
        <h3>😢 Aucun arbre ne correspond à votre recherche</h3>
        <p>Essayez un autre mot-clé ou élargissez la gamme de prix.</p>
      </div>
    {/if}
  </div>

  <!-- Bouton flottant pour ouvrir le panier -->
  <button class="floating-cart" onclick={openCart} title="Ouvrir le panier">
    🛒
  </button>
</section>

<style>
  .catalogue {
    padding: 2rem;
    text-align: center;
    background: #f0ecdd;
    font-family: Arial, sans-serif;
    position: relative;
    margin: 0 auto;
  }

  .catalogue h2 {
    font-size: 1.8rem;
    color: #2f4f2f;
    font-family: "Montserrat", sans-serif;
  }

  p {
    color: #2f4f2f;
    font-size: 1.1rem;
  }

  .filters {
    display: flex;
    justify-content: center;
    margin: 1.5rem 0;
    gap: 1rem;
  }

  .filters select {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1.1rem;
    font-family: Arial, sans-serif;
    color: #2f4f2f;
  }

  .filters input {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1.1rem;
    font-family: Arial, sans-serif;
    color: #2f4f2f;
    background: white;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .filters input:focus {
    border-color: #525734;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-top: 2rem;
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
  }

  .card {
    background: #e8e4dc;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    font-family: Arial, sans-serif;
    color: #2f4f2f;
  }
  .card .image {
    height: 180px;
    border-radius: 12px;
    overflow: hidden;
    border: 3px solid #525734;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card .image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
    border: none;
  }

  .price {
    font-weight: bold;
    margin: 0.5rem 0;
    color: #333;
  }

  .description {
    font-size: 0.9rem;
    color: #333;
    margin: 0.5rem 0 1rem;
    text-align: left;
    min-height: 60px;
    max-height: 60px;
    overflow: hidden;
  }

  .card button,
  .card .actions a {
    all: unset;
    display: inline-block;
    margin-top: 0.5rem;
    background: #525734;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.2s;
    text-decoration: none;
    display: inline-block;
    min-width: 140px;
    max-width: 100%;
    text-align: center;
    font-family: Arial, sans-serif;
    font-size: 0.9rem;
    font-weight: normal;
    line-height: 1.2;
  }

  .card .actions {
    display: flex;
    justify-content: center;
    gap: 3rem;
    margin-top: 0.5rem;
  }

  .card button:hover,
  .card .actions a:hover {
    background: #1e3a1e;
    transform: translateY(-2px);
  }

  .no-results {
    grid-column: 1 / -1;
    padding: 2rem;
    background: #fdfbf5;
    border-radius: 8px;
    border: 2px dashed #c1c1a1;
  }

  .no-results h3 {
    margin: 0 0 0.5rem;
    font-size: 1.3rem;
    color: #2f4f2f;
    font-family: "Montserrat", sans-serif;
  }

  .no-results p {
    margin: 0;
    font-size: 1rem;
    color: #555;
  }

  /* Bouton panier flottant */
  .floating-cart {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #525734;
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;
    z-index: 100;
  }

  .floating-cart:hover {
    background: #1e3a1e;
    transform: scale(1.1);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
  }

  /* Écrans larges mais < 1400px : passe en 2 colonnes */
  @media (max-width: 1400px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .card .image {
      height: 200px;
    }

    .card {
      padding: 1rem;
    }

    .card .actions {
      gap: 2rem;
    }
  }

  /* Tablette : 2 colonnes */
  @media (max-width: 1024px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .card {
      padding: 0.8rem;
    }

    .card .image {
      height: 160px;
    }

    .card button,
    .card .actions a {
      min-width: 120px;
      font-size: 0.85rem;
      padding: 0.4rem 0.8rem;
    }

    .card .actions {
      gap: 1.5rem;
    }
  }

  /* Mobile : 1 colonne */
  @media (max-width: 768px) {
    .catalogue {
      padding: 1rem;
    }

    .catalogue h2 {
      font-size: 1.5rem;
    }

    p {
      font-size: 1rem;
    }

    .filters {
      flex-direction: column;
      align-items: center;
    }

    .filters select {
      width: 100%;
      max-width: 250px;
      font-size: 1rem;
    }

    .grid {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .card {
      padding: 1rem;
    }

    .card .image {
      height: 200px;
    }

    .description {
      text-align: center;
    }

    .card .actions {
      flex-direction: row;
      gap: 1rem;
      justify-content: center;
    }

    .card button,
    .card .actions a {
      min-width: 110px;
      font-size: 0.8rem;
      padding: 0.4rem 0.6rem;
    }

    .floating-cart {
      width: 50px;
      height: 50px;
      font-size: 1.2rem;
      bottom: 1rem;
      right: 1rem;
    }
  }

  @media (max-width: 500px) {
    .floating-cart {
      display: none;
    }
  }
</style>