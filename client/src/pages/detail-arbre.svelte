<script>
  import { onMount } from "svelte";
  import { getTreeById } from "../api/tree.js";
  import { addToCart } from "../api/cartStore.js";
  
  let { params } = $props();
  console.log("ID reçu :", params.id);
  let tree = $state(null);
  let loading = $state(true);

  onMount(async () => {
    console.log("📌 params reçu :", params);
    console.log("📌 params.id :", params.id);
    try {
      tree = await getTreeById(params.id);
      console.log("🌳 Arbre récupéré :", tree);
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
    } finally {
      loading = false;
    }
  });

  // ajouter un arbre au panier
  function handleAddToCart() {
    if (!tree) return;
    const wasAdded = addToCart(tree, tree.stock); // ajoute au panier
    if (wasAdded) {
      alert(`${tree.name} a été ajouté à votre panier !`);
      // Optionnel : ouvrir le popup panier directement
      // window.dispatchEvent(new CustomEvent("ouvrirPanier"));
    }
  }
</script>

<section class="detail-container">
  {#if loading}
    <p>Chargement...</p>
  {:else if tree}
    <section class="tree-detail">
      <h2>{tree.name}</h2>

      {#if tree.photo}
        <div class="image">
          <img src={tree.photo} alt={tree.name} />
        </div>
      {/if}

      <p class="price">{tree.price} €</p>

      <div class="extra-info">
        <p><strong>Espèce :</strong> {tree.species}</p>
        <p><strong>Stock disponible :</strong> {tree.stock}</p>
      </div>

      <p class="description">{tree.description}</p>

      <div class="actions">
        <button onclick={handleAddToCart}>Acheter cet arbre</button>
        <a href="/catalogue" class="btn-link">Retour au catalogue</a>
      </div>
    </section>
  {:else}
    <p>Arbre non trouvé</p>
  {/if}
</section>

<style>
  .detail-container {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 0;
  }

  .tree-detail {
    padding: 3rem;
    max-width: 800px;
    width: 60%;
    background: #E8E4DC(240, 236, 221, 0.9);
    backdrop-filter: blur(4px); /* effet verre dépoli */
    border-radius: 16px;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    text-align: center;
    font-family: "Montserrat", sans-serif;
    color: #2f4f2f;
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .tree-detail h2 {
    font-size: 2.2rem;
    color: #2f4f2f;
    font-family: "Montserrat", sans-serif;
    margin-bottom: 1.5rem;
    font-weight: 600;
  }

  .image {
    max-width: 550px;
    height: 300px;
    margin: 0 auto 1rem;
    border-radius: 12px;
    overflow: hidden;
    border: 3px solid #525734;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
    border: none;
  }

  .price {
    display: inline-block;
    background: #525734;
    color: #e8e4dc;
    padding: 0.5rem 1.2rem;
    border-radius: 20px;
    font-weight: bold;
    margin: 1rem 0;
    font-size: 1.3rem;
    font-family: Arial, sans-serif;
  }

  .extra-info {
    margin: 1rem 0;
    font-size: 1rem;
    color: #2f4f2f;
    font-family: "Montserrat", sans-serif;
  }

  .extra-info p {
    margin: 0.3rem 0;
  }

  .extra-info strong {
    color: #1e3a1e;
  }

  .description {
    font-size: 1.1rem;
    color: #1e3a1e;
    margin: 1.5rem auto;
    max-width: 800px;
    line-height: 1.5;
    text-align: justify;
    font-family: Arial, sans-serif;
  }

  .actions {
    display: flex;
    justify-content: center;
    gap: 2rem;
    margin-top: 1.5rem;
  }

  .actions button,
  .actions .btn-link {
    all: unset;
    display: inline-block;
    background: #525734;
    color: white;
    padding: 0.9rem 1.6rem;
    border-radius: 10px;
    cursor: pointer;
    transition:
      transform 0.2s,
      background-color 0.2s;
    text-decoration: none;
    min-width: 150px;
    text-align: center;
    font-family: Arial, sans-serif;
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.3;
  }

  .actions button:hover,
  .actions .btn-link:hover {
    background: #1e3a1e;
    transform: translateY(-2px);
  }

  /* Style pour les états de chargement et d'erreur */
  p {
    color: #2f4f2f;
    font-size: 1.1rem;
    font-family: Arial, sans-serif;
  }

  /* --- Tablettes --- */
  @media (max-width: 1024px) {
    .tree-detail {
      padding: 2rem;
      width: 90%;
    }

    .tree-detail h2 {
      font-size: 1.8rem;
    }

    .image {
      max-width: 100%;
      height: 300px;
    }

    .description {
      font-size: 1rem;
      line-height: 1.5;
      margin: 1.5rem auto;
    }

    .actions {
      gap: 1.5rem; /* un peu moins d'espace */
    }

    .actions button,
    .actions .btn-link {
      min-width: 140px; /* garde la taille desktop */
      font-size: 1rem;
      padding: 0.8rem 1.2rem;
    }
  }

  /* --- Mobiles --- */
  @media (max-width: 768px) {
    .tree-detail {
      padding: 1.5rem;
      width: 95%;
    }

    .tree-detail h2 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }

    .image {
      height: 220px;
      border-width: 2px;
    }

    .price {
      font-size: 1.1rem;
      padding: 0.4rem 1rem;
    }

    .description {
      font-size: 0.95rem;
      margin: 1rem auto;
      text-align: justify;
    }

    .actions {
      flex-direction: row; /* reste côte à côte */
      gap: 1rem;
      flex-wrap: wrap; /* pour éviter que ça déborde si l'écran est très étroit */
    }

    .actions button,
    .actions .btn-link {
      min-width: 120px; /* un peu plus petit si besoin */
      font-size: 0.95rem;
      padding: 0.7rem 1rem;
    }
  }
</style>