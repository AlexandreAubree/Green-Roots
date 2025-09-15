<script>
  import { get } from "svelte/store";
  import { user, isAuthenticated } from "../api/authStore.js";
  import { updateUser, updatePassword } from "../api/user.js";

  // Prop bindable
  let { open = $bindable(false) } = $props();

  // Edition du profil
  let editMode = $state(false);
  let editedUser = $state({ ...get(user) });
  let successMessage = $state("");

  let currentPassword = "";
  let newPassword = "";

  async function saveProfile() {
    try {
      console.log("saveProfile appelé avec :", editedUser);
      console.log(
        "saveProfile snapshot :",
        JSON.stringify(editedUser, null, 2)
      );

      const current = get(user);
      const updated = await updateUser(current.id, {
        firstname: editedUser.firstname,
        lastname: editedUser.lastname,
        email: editedUser.email,
      });

      console.log("Réponse API :", updated);
      user.set(updated);
      editMode = false;
      successMessage = "✅ Profil mis à jour avec succès !";
      setTimeout(() => {
        successMessage = "";
      }, 6000);
    } catch (e) {
      console.error("Erreur update :", e);
      successMessage = "❌ Erreur lors de la mise à jour.";
    }
  }

  async function changePassword() {
    try {
      const result = await updatePassword({
        currentPassword,
        newPassword,
      });
      console.log("Mot de passe changé", result);
      currentPassword = "";
      newPassword = "";
      successMessage = "✅ Mot de passe changé avec succès !";
      alert ('✅ Mot de passe changé avec succès !');
    } catch (e) {
      console.error("Erreur changement mot de passe", e);
      successMessage = "❌ Erreur lors du changement de mot de passe.";
    }
  }

  // UI interne
  let activeTab = $state("profil");
  let loading = $state(false);
  let orders = $state([]);
  let error = $state("");

  const euro = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  });

  function close() {
    open = false; // met aussi à jour la valeur côté parent grâce à $bindable
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) {
      close();
    }
  }

  async function fetchOrders() {
    loading = true;
    error = "";
    try {
      const res = await fetch(
        `http://localhost:3000/order/${get(user).id}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
        }
      );

      if (!res.ok) {
        const msg =
          res.status === 401
            ? "Session expirée : veuillez vous reconnecter."
            : "Impossible de récupérer vos commandes pour le moment.";
        throw new Error(msg);
      }

      const data = await res.json().catch((err) => {
        console.error("❌ Erreur parsing JSON :", err);
        return [];
      });

      orders = Array.isArray(data)
        ? data.map((o) => ({
            id: o.id,
            status: o.status,
            created_at: o.created_at,
            total: o.total_price,
            items:
              o.Trees?.map((tree) => ({
                name: tree?.name,
                quantity: tree?.Contain?.quantity ?? 0,
                price: tree?.Contain?.price ?? 0,
              })) ?? [],
          }))
        : [];
    } catch (e) {
      console.error(e);
      error = e.message || "Erreur inattendue.";
    } finally {
      loading = false;
    }
  }

  // Recharge le profil à chaque ouverture de la modal
  $effect(() => {
    if (open && activeTab === "profil" && !editMode) {
      editedUser = { ...get(user) };
    }
  });

  // Charger les commandes au 1er passage sur l’onglet Commandes quand le modal est ouvert
  $effect(() => {
    if (open && activeTab === "commandes" && orders.length === 0 && !loading) {
      fetchOrders();
    }
  });

  function goToOrdersPage() {
    window.location.href = "/mes-commandes";
  }
</script>

<svelte:window
  onkeydown={(e) => {
    if (open && e.key === "Escape") close();
  }}
/>
{#if open}
  <div
    class="overlay"
    role="button"
    tabindex="0"
    aria-label="Fermer la fenêtre"
    onclick={handleOverlayClick}
    onkeydown={(e) =>
      (e.key === "Enter" || e.key === " ") && handleOverlayClick(e)}
  >
    <div
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-label="Mon compte"
      tabindex="-1"
      onclick={(e) => e.stopPropagation()}
      onkeydown={(e) => e.stopPropagation()}
    >
      <header class="head">
        <h3>Mon compte</h3>
        <button class="icon" aria-label="Fermer" onclick={close}>×</button>
      </header>
      {#if $isAuthenticated && get(user)}
        <nav class="tabs" aria-label="Navigation compte">
          <button
            type="button"
            class:active={activeTab === "profil"}
            onclick={() => (activeTab = "profil")}
            role="tab"
            aria-selected={activeTab === "profil"}
          >
            Profil
          </button>

          <button
            type="button"
            class:active={activeTab === "commandes"}
            onclick={() => (activeTab = "commandes")}
            role="tab"
            aria-selected={activeTab === "commandes"}
          >
            Commandes
          </button>
        </nav>

        {#if activeTab === "profil"}
          <section class="panel">
            {#if !editMode}
              <div class="row">
                <span>Prénom</span><strong>{get(user).firstname}</strong>
              </div>
              <div class="row">
                <span>Nom</span><strong>{get(user).lastname}</strong>
              </div>
              <div class="row">
                <span>Email</span><strong>{get(user).email}</strong>
              </div>

              {#if successMessage}
                  <p class="success-message">{successMessage}</p>
                {/if}

              <div class="actions-right">
                <button
                  class="btn btn-outline btn-sm"
                  onclick={() => {
                    editedUser = { ...get(user) };
                    editMode = true;
                  }}
                >
                  ✏️ Modifier
                </button>
              </div>
            {:else}
              <form
                onsubmit={(e) => {
                  e.preventDefault();
                  saveProfile();
                }}
                class="edit-form"
              >
                <div class="row">
                  <label for="firstname">Prénom :</label>
                  <input
                    id="firstname"
                    type="text"
                    bind:value={editedUser.firstname}
                  />
                </div>
                <div class="row">
                  <label for="lastname">Nom :</label>
                  <input
                    id="lastname"
                    type="text"
                    bind:value={editedUser.lastname}
                  />
                </div>
                <div class="row">
                  <label for="email">Email :</label>
                  <input
                    id="email"
                    type="email"
                    bind:value={editedUser.email}
                  />
                </div>

                <div class="form-actions">
                  <button type="submit">💾 Enregistrer</button>
                  <button type="button" onclick={() => (editMode = false)}
                    >❌ Annuler</button
                  >
                </div>
              </form>

              <!-- Formulaire mot de passe -->
              <form
                onsubmit={(e) => {
                  e.preventDefault();
                  changePassword();
                }}
                class="edit-form"
                style="margin-top:2rem; border-top:1px solid #ccc; padding-top:1rem;"
              >
                <div class="row">
                  <label for="currentPassword">Mot de passe actuel :</label>
                  <input
                    id="currentPassword"
                    type="password"
                    bind:value={currentPassword}
                  />
                </div>

                <div class="row">
                  <label for="newPassword">Nouveau mot de passe :</label>
                  <input
                    id="newPassword"
                    type="password"
                    bind:value={newPassword}
                  />
                </div>

                <div class="form-actions">
                  <button type="submit">🔑 Changer le mot de passe</button>
                </div>
              </form>
            {/if}
          </section>
        {:else}
          <section class="panel">
            {#if loading}
              <p>Chargement de vos commandes…</p>
            {:else if error}
              <p class="error">{error}</p>
            {:else if !orders.length}
              <p>Vous n’avez pas encore de commande.</p>
            {:else}
              <ul class="orders">
                {#each orders.slice(0, 3) as o}
                  <li class="order">
                    <div class="line">
                      <strong>Commande #{o.id}</strong>
                      <span class="status" data-status={o.status}>
                        {o.status === "pending" ? "⏳ En cours" : "✅ Livrée"}
                      </span>
                      <span class="date">
                        {new Date(o.created_at).toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                    <div class="line">
                      <span>Total</span>
                      <strong>{euro.format(o.total ?? 0)}</strong>
                    </div>
                    {#if o.items?.length}
                      <ul class="items">
                        {#each o.items as it}
                          <li>
                            <span>{it.name} × {it.quantity}</span>
                            <span>
                              {euro.format(
                                (it.price ?? 0) * (it.quantity ?? 0)
                              )}
                            </span>
                          </li>
                        {/each}
                      </ul>
                    {/if}
                  </li>
                {/each}
              </ul>

              {#if orders.length > 0}
                <div class="more-orders">
                  <button
                    type="button"
                    class="see-orders-btn"
                    onclick={goToOrdersPage}
                  >
                    📜 Voir toutes mes commandes
                  </button>
                </div>
              {/if}
            {/if}
          </section>
        {/if}
      {:else}
        <section class="panel">
          <p>Veuillez vous connecter pour accéder à votre compte.</p>
        </section>
      {/if}
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.45);
    display: grid;
    place-items: center;
    z-index: 1100;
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

  .modal {
    width: min(720px, 92vw);
    background: #f7f5ef;
    border: 1px solid #ddd;
    border-radius: 16px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
    overflow: hidden;
    animation: slideUp 0.35s ease;
  }

  @keyframes slideUp {
    from {
      transform: translateY(40px);
      opacity: 0;
    }
    to {
      transform: none;
      opacity: 1;
    }
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
    background: #2e4d2c;
    color: #fff;
  }

  .head h3 {
    margin: 0;
    font-size: 1.3rem;
    font-family: "Georgia", serif;
  }

  .icon {
    background: none;
    border: 0;
    cursor: pointer;
    font-size: 1.6rem;
    line-height: 1;
    color: #fff;
    transition: transform 0.2s ease;
  }

  .icon:hover {
    transform: scale(1.2);
  }

  .tabs {
    display: flex;
    gap: 0.75rem;
    padding: 0.8rem 1.25rem;
    border-bottom: 1px solid #e0e0e0;
    background: #f0ede5;
  }

  .tabs button {
    border: 1px solid #b9bda8;
    border-radius: 999px;
    padding: 0.5rem 1rem;
    background: #e0e2d4;
    cursor: pointer;
    font-size: 0.95rem;
    font-family: "Montserrat", sans-serif;
    transition: all 0.2s ease;
  }

  .tabs button.active {
    background: #cfd4c2;
    border-color: #8f9779;
    font-weight: 600;
    color: #2e4d2c;
  }

  .panel {
    padding: 1.25rem 1.5rem 1.75rem;
  }

  .row {
    display: flex;
    justify-content: space-between;
    padding: 0.5rem 0;
    font-family: "Montserrat", sans-serif;
    font-size: 0.95rem;
  }

  .row strong {
    color: #2e4d2c;
  }

  .orders {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 1rem;
  }

  .order {
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 12px;
    padding: 1rem 1.5rem;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }

  .order:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }

  .more-orders {
    margin-top: 1.5rem;
    display: flex;
    justify-content: center;
  }

  .see-orders-btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 25px;
    background: #2e4d2c;
    color: #fff;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition:
      background 0.2s ease,
      transform 0.2s ease;
  }

  .see-orders-btn:hover {
    background: #1f3e1b;
    transform: translateY(-2px);
  }

  .see-orders-btn:active {
    transform: scale(0.97);
  }

  .line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0.3rem 0;
    font-size: 0.9rem;
    font-family: "Arial", sans-serif;
  }

  .line strong {
    color: #2e4d2c;
  }

  .status {
    font-size: 0.8rem;
    font-weight: 600;
    padding: 0.2rem 0.6rem;
    border-radius: 12px;
    font-size: 0.85rem;
  }

  .status[data-status="pending"] {
    background: #fff3cd;
    color: #b36b00;
    border: 1px solid #ffcc80;
  }

  .status[data-status="delivered"],
  .status:not([data-status="pending"]) {
    color: #2e7d32;
    background-color: #e8f5e9;
    border: 1px solid #a5d6a7;
  }

  .items {
    list-style: none;
    margin: 0.5rem 0 0;
    padding: 0;
  }

  .items li {
    display: flex;
    justify-content: space-between;
    padding: 0.25rem 0;
    font-size: 0.85rem;
    color: #444;
  }

  .error {
    color: #9c2b2e;
    font-weight: 500;
    margin-top: 0.5rem;
  }

  /* Modifier profil */
  .actions-right {
    display: flex;
    justify-content: flex-end;
    margin-top: 1rem;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 1rem;
    border-radius: 12px;
    border: 1px solid transparent;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    transition:
      background 0.18s ease,
      color 0.18s ease,
      border-color 0.18s ease,
      transform 0.12s ease;
  }

  .btn-sm {
    padding: 0.4rem 0.75rem;
    font-size: 0.9rem;
    border-radius: 999px;
  }

  .btn-outline {
    background: transparent;
    color: #2e4d2c;
    border-color: #8f9779;
  }

  .btn-outline:hover {
    background: #e0e2d4;
    border-color: #7b856a;
  }

  .btn:focus-visible {
    outline: 2px solid #8f9779;
    outline-offset: 2px;
  }

  /* formulaire d’édition */
  .edit-form .row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 0.6rem 0;
  }

  .edit-form label {
    min-width: 110px;
    color: #2e4d2c;
    font-weight: 600;
  }

  .edit-form input[type="text"],
  .edit-form input[type="email"] {
    flex: 1;
    padding: 0.45rem 0.6rem;
    border: 1px solid #cfcfcf;
    border-radius: 8px;
    background: #ffffff;
    font-size: 0.95rem;
  }

  .edit-form input[type="text"]:focus,
  .edit-form input[type="email"]:focus {
    border-color: #8f9779;
    box-shadow: 0 0 0 3px rgba(143, 151, 121, 0.25);
    outline: none;
  }

  /* Conteneur des deux boutons du formulaire */
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
    margin-top: 0.75rem;
  }

  .form-actions button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.4rem 0.75rem;
    border-radius: 999px;
    background: transparent;
    color: #2e4d2c;
    border: 1px solid #8f9779;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    transition:
      background 0.18s ease,
      color 0.18s ease,
      border-color 0.18s ease,
      transform 0.12s ease;
  }

  .form-actions button:hover {
    background: #e0e2d4;
    border-color: #7b856a;
    transform: translateY(-1px);
  }

  .form-actions button:active {
    transform: translateY(0);
  }

  .form-actions button:focus-visible {
    outline: 2px solid #8f9779;
    outline-offset: 2px;
  }

  .success-message {
    margin-top: 0.75rem;
    padding: 0.5rem 0.8rem;
    border-radius: 6px;
    background: #e6f4ea;
    color: #1e4620;
    font-size: 0.9rem;
    font-weight: 500;
  }

  /* Responsive */
  @media (max-width: 480px) {
    .modal {
      width: 95vw;
      border-radius: 12px;
    }

    .head h3 {
      font-size: 1.1rem;
    }

    .tabs {
      flex-direction: column;
      align-items: flex-start;
    }

    .tabs button {
      width: 100%;
      text-align: center;
    }
  }
</style>