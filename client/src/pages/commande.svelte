commande.svelte

<script>
  // État réactif avec $state
  let orderData = $state({
    commandNumber: 'GR-2025-459075',
    customerName: 'Mouville',
    total: 97.50,
    treesPlanted: 3,
    co2Absorbed: 66,
    tree: {
      name: 'Bouleau verruqueux',
      description: 'Le bouleau verruqueux est un arbre élégant qui apporte beauté et biodiversité à nos forêts.',
      unitPrice: 32.50,
      quantity: 3
    },
    ui: {
      isPrinting: false,
      isClosed: false
    }
  });

  // Computed avec $derived
  let treeTotal = $derived(orderData.tree.unitPrice * orderData.tree.quantity);

  // Actions
  function handlePrint() {
    orderData.ui.isPrinting = true;
    setTimeout(() => {
      window.print();
      orderData.ui.isPrinting = false;
    }, 500);
  }

  function handleClose() {
    orderData.ui.isClosed = true;
    setTimeout(() => {
      alert('Merci pour votre contribution à la reforestation ! 🌳');
      // Optionnel : redirection ou fermeture de la fenêtre
      // window.close();
    }, 300);
  }
</script>

<!-- Composant Header -->
<div class="header">
  <span class="star">🌟</span>
  <h1 class="title">Félicitations !</h1>
  <span class="star">🌟</span>
</div>

<!-- Badges de commande -->
<div class="command-badges">
  <div class="badge badge-primary">
    Commande #{orderData.commandNumber}
  </div>
  <div class="badge badge-success">
    Commande confirmée
  </div>
</div>

<!-- Message de remerciement -->
<p class="thank-message">
  Merci {orderData.customerName} pour votre contribution à la reforestation ! 
  <span class="tree-emoji">🌳</span>
</p>

<!-- Statistiques -->
<div class="stats-container">
  <div class="stat-row total">
    <span class="stat-label">Total:</span>
    <span class="stat-value">{orderData.total.toFixed(2)} €</span>
  </div>
  <div class="stat-row">
    <span class="stat-label">Arbres plantés:</span>
    <span class="stat-value">{orderData.treesPlanted}</span>
  </div>
  <div class="stat-row">
    <span class="stat-label">CO² absorbé:</span>
    <span class="stat-value">{orderData.co2Absorbed} kg/an</span>
  </div>
</div>

<!-- Section arbre -->
<div class="tree-icon">🌳</div>
<div class="tree-section">
  <h3 class="tree-title">{orderData.tree.name}</h3>
  <p class="tree-description">{orderData.tree.description}</p>
  <div class="tree-details">
    <div>{orderData.tree.unitPrice.toFixed(2)} € l'unité</div>
    <div>Quantité: {orderData.tree.quantity}</div>
    <div class="tree-price">Total: {treeTotal.toFixed(2)} €</div>
  </div>
</div>

<!-- Boutons d'action -->
<div class="action-buttons">
  <button 
    class="btn btn-print" 
    onclick={handlePrint}
    disabled={orderData.ui.isPrinting}
  >
    <span>📄</span>
    {orderData.ui.isPrinting ? 'Impression...' : 'Imprimer'}
  </button>
  <button 
    class="btn btn-close" 
    onclick={handleClose}
  >
    <input 
      type="checkbox" 
      class="checkbox" 
      checked={orderData.ui.isClosed}
      onclick={(e) => e.stopPropagation()}
    />
    Fermer
  </button>
</div>

<style>
  :global(*) {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  :global(body) {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  :global(.container) {
    background: white;
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    max-width: 600px;
    width: 90%;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  
  :global(.container::before) {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
    animation: shimmer 3s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
    100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
  }
  
  .header {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
  }
  
  .star {
    font-size: 2rem;
    color: #ffd700;
    animation: twinkle 2s infinite alternate;
  }
  
  @keyframes twinkle {
    0% { opacity: 0.5; transform: scale(0.9); }
    100% { opacity: 1; transform: scale(1.1); }
  }
  
  .title {
    font-size: 2.5rem;
    color: #2c3e50;
    margin: 20px 0;
    font-weight: 300;
    letter-spacing: 1px;
  }
  
  .command-badges {
    display: flex;
    gap: 15px;
    justify-content: center;
    margin: 30px 0;
    flex-wrap: wrap;
  }
  
  .badge {
    padding: 12px 24px;
    border-radius: 25px;
    font-weight: 500;
    font-size: 14px;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
  }
  
  .badge-primary {
    background: #34495e;
    color: white;
  }
  
  .badge-success {
    background: #27ae60;
    color: white;
    position: relative;
  }
  
  .badge-success::before {
    content: '✓';
    margin-right: 8px;
    font-weight: bold;
  }
  
  .thank-message {
    color: #7f8c8d;
    font-size: 16px;
    margin: 25px 0;
    font-style: italic;
  }
  
  .tree-emoji {
    color: #27ae60;
    margin-left: 8px;
  }
  
  .stats-container {
    background: #f8f9fa;
    border-radius: 15px;
    padding: 25px;
    margin: 30px 0;
    border: 1px solid #e9ecef;
  }
  
  .stat-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 12px 0;
    font-size: 16px;
  }
  
  .stat-label {
    color: #495057;
    font-weight: 500;
  }
  
  .stat-value {
    color: #2c3e50;
    font-weight: 600;
  }
  
  .total {
    border-top: 2px solid #dee2e6;
    padding-top: 15px;
    margin-top: 15px;
    font-size: 18px;
    font-weight: bold;
  }
  
  .tree-icon {
    width: 60px;
    height: 60px;
    margin: 20px auto;
    background: #27ae60;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: white;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  
  .tree-section {
    background: linear-gradient(135deg, #f8f9fa, #e9ecef);
    border-radius: 15px;
    padding: 25px;
    margin: 20px 0;
  }
  
  .tree-title {
    font-size: 20px;
    color: #2c3e50;
    margin-bottom: 8px;
    font-weight: 600;
  }
  
  .tree-description {
    color: #6c757d;
    margin-bottom: 15px;
    line-height: 1.5;
  }
  
  .tree-details {
    font-size: 14px;
    color: #495057;
    line-height: 1.6;
  }
  
  .tree-price {
    font-weight: 600;
    color: #27ae60;
  }
  
  .action-buttons {
    display: flex;
    gap: 15px;
    justify-content: center;
    margin-top: 30px;
    flex-wrap: wrap;
  }
  
  .btn {
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 500;
    font-size: 14px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .btn-print {
    background: #6c757d;
    color: white;
  }
  
  .btn-print:hover {
    background: #5a6268;
    transform: translateY(-2px);
  }
  
  .btn-print:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  .btn-close {
    background: #27ae60;
    color: white;
  }
  
  .btn-close:hover {
    background: #219a52;
    transform: translateY(-2px);
  }
  
  .checkbox {
    margin-right: 8px;
  }
  
  @media (max-width: 600px) {
    :global(.container) {
      padding: 20px;
    }
    
    .title {
      font-size: 2rem;
    }
    
    .command-badges {
      flex-direction: column;
      align-items: center;
    }
    
    .action-buttons {
      flex-direction: column;
      width: 100%;
    }
    
    .btn {
      width: 100%;
      justify-content: center;
    }
  }
</style>