<script>
    import { onMount } from 'svelte';
    import { getUserOrders } from '../api/orderApi.js';
  
    let orders = [];
    let loading = true;
    let error = null;
  
    onMount(async () => {
      try {
        orders = await getUserOrders();
      } catch (err) {
        error = err.message;
      } finally {
        loading = false;
      }
    });
  </script>
  
  <h1>Mes commandes</h1>
  
  {#if loading}
    <p>Chargement des commandes...</p>
  {:else if error}
    <p>Erreur : {error}</p>
  {:else if orders.length === 0}
    <p>Aucune commande trouvée.</p>
  {:else}
    <ul>
      {#each orders as order}
        <li>
          <strong>Commande #{order.id}</strong> – {order.status} – Total : {order.total}€
          <ul>
            {#each order.Trees as tree}
              <li>{tree.name} × {tree.Contain.quantity}</li>
            {/each}
          </ul>
        </li>
      {/each}
    </ul>
  {/if}
  