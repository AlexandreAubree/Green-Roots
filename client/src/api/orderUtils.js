// Fonction pour créer le HTML de la page de commande
export function createOrderPage(orderData) {
    const { user, cart, timestamp, total } = orderData;
    const orderNumber = `GR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999999) + 100000).padStart(6, '0')}`;
    
    // Calculer les dates
    const orderDate = new Date(timestamp);
    const plantingDate = new Date(orderDate.getTime() + 14 * 24 * 60 * 60 * 1000);
    
    const numberOfTrees = cart.reduce((total, item) => total + item.quantity, 0);
    const co2Absorbe = numberOfTrees * 22;
    
    // Générer les articles HTML avec gestion d'erreur pour les images
    const articlesHtml = cart.map(article => `
      <div class="item">
        <div class="item-image">
          <img src="${article.image || '/default-tree.jpg'}" alt="${article.name}" 
               onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 fill=%22%23f0f0f0%22/><text x=%2250%22 y=%2250%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2212%22 fill=%22%23666%22>🌳</text></svg>'">
        </div>
        <div class="item-details">
          <h3>${article.name}</h3>
          <p class="item-description">${article.description || 'A beautiful tree for reforestation'}</p>
          <p class="item-unit-price">€${article.price.toFixed(2)} unité</p>
        </div>
        <div class="item-quantity">
          x${article.quantity}
        </div>
        <div class="item-total">
          €${(article.price * article.quantity).toFixed(2)}
        </div>
      </div>
    `).join('');
  
    return `<!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Commande ${orderNumber} - Green Roots</title>
      <link href="https://fonts.googleapis.com/css2?family=Georgia:wght@400;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
          * { 
              margin: 0; 
              padding: 0; 
              box-sizing: border-box; 
          }
          
          body { 
              font-family: "Montserrat", sans-serif; 
              background: linear-gradient(135deg, #f0ecdd 0%, #e8e4dc 100%); 
              min-height: 100vh; 
              color: #2f4f2f; 
              line-height: 1.6; 
          }
          
          header { 
              display: flex; 
              justify-content: space-between; 
              align-items: center; 
              padding: 1rem 2rem; 
              background-color: #E8E4DC; 
              box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); 
          }
          
          .logo { 
              display: flex; 
              align-items: center; 
              gap: 1rem; 
          }
          
          .logo span { 
              font-size: 2rem; 
              font-weight: bold; 
              color: #2e4d2c; 
              font-family: "Georgia", serif; 
          }
          
          .header-info { 
              text-align: right; 
              color: #2e4d2c; 
          }
          
          .header-info h2 { 
              font-size: 1.5rem; 
              font-family: "Georgia", serif; 
              margin-bottom: 0.25rem; 
          }
          
          .container { 
              max-width: 1200px; 
              margin: 2rem auto; 
              padding: 0 2rem; 
          }
          
          .commande-header { 
              background: white; 
              padding: 2rem; 
              border-radius: 12px; 
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1); 
              margin-bottom: 2rem; 
              text-align: center; 
          }
          
          .commande-header h1 { 
              font-size: 2.5rem; 
              color: #2e4d2c; 
              font-family: "Georgia", serif; 
              margin-bottom: 1rem; 
          }
          
          .commande-numero { 
              background: linear-gradient(45deg, #2e4d2c, #4a7c4a); 
              color: white; 
              padding: 0.75rem 1.5rem; 
              border-radius: 8px; 
              font-weight: bold; 
              display: inline-block; 
              margin-bottom: 1rem; 
          }
          
          .status-badge { 
              background: #4CAF50; 
              color: white; 
              padding: 0.5rem 1rem; 
              border-radius: 20px; 
              font-size: 0.9rem; 
              display: inline-block; 
          }
          
          .summary-section {
              margin: 2rem 0;
              padding: 1.5rem;
              background: #f8f8f8;
              border-radius: 8px;
              border-left: 4px solid #2e4d2c;
          }
          
          .summary-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 1rem;
              margin-top: 1rem;
          }
          
          .summary-item {
              text-align: center;
              padding: 1rem;
              background: white;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          
          .summary-value {
              font-size: 1.5rem;
              font-weight: bold;
              color: #2e4d2c;
              display: block;
          }
          
          .summary-label {
              color: #666;
              font-size: 0.9rem;
              margin-top: 0.5rem;
          }
          
          .items-section {
              margin-top: 2rem;
          }
          
          .items-section h3 {
              color: #2e4d2c;
              font-family: "Georgia", serif;
              margin-bottom: 1rem;
              text-align: left;
          }
          
          .item {
              display: grid;
              grid-template-columns: 80px 1fr auto auto;
              gap: 1rem;
              align-items: center;
              padding: 1rem;
              margin-bottom: 1rem;
              background: white;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          
          .item-image img {
              width: 80px;
              height: 80px;
              object-fit: cover;
              border-radius: 8px;
          }
          
          .item-details h4 {
              color: #2e4d2c;
              font-family: "Georgia", serif;
              margin-bottom: 0.5rem;
          }
          
          .item-description {
              color: #666;
              font-size: 0.9rem;
              margin-bottom: 0.5rem;
          }
          
          .item-unit-price {
              color: #888;
              font-size: 0.85rem;
          }
          
          .item-quantity {
              font-size: 1.1rem;
              font-weight: 500;
              color: #2e4d2c;
          }
          
          .item-total {
              font-size: 1.2rem;
              font-weight: bold;
              color: #2e4d2c;
          }
          
          .actions {
              margin-top: 2rem;
              display: flex;
              gap: 1rem;
              justify-content: center;
          }
          
          .btn { 
              padding: 0.75rem 2rem; 
              border: none; 
              border-radius: 8px; 
              font-size: 1rem; 
              font-weight: 500; 
              cursor: pointer; 
              transition: all 0.3s ease;
              text-decoration: none;
              display: inline-block;
          }
          
          .btn-primary { 
              background: #2e4d2c; 
              color: white; 
          }
          
          .btn-primary:hover {
              background: #1f3e1b;
          }
          
          .btn-secondary { 
              background: #f5f5f5; 
              color: #666; 
          }
          
          .btn-secondary:hover {
              background: #e0e0e0;
          }
          
          .thank-you-message {
              font-size: 1.1rem;
              margin: 1rem 0;
              color: #2e4d2c;
          }
          
          @media print {
              .btn { display: none; }
          }
          
          @media (max-width: 768px) {
              .container { padding: 0 1rem; }
              .commande-header { padding: 1rem; }
              .commande-header h1 { font-size: 2rem; }
              .item { 
                  grid-template-columns: 60px 1fr; 
                  text-align: left;
              }
              .item-quantity, .item-total { 
                  grid-column: 2; 
                  text-align: right; 
                  margin-top: 0.5rem; 
              }
              .actions { flex-direction: column; }
          }
      </style>
  </head>
  <body>
      <header>
          <div class="logo">
              <span>🌱 Green Roots</span>
          </div>
          <div class="header-info">
              <h2>Commande validée le </h2>
              <p>${orderDate.toLocaleDateString('en-US')}</p>
          </div>
      </header>
      
      <div class="container">
          <div class="commande-header">
              <h1>🌟 Félicitations ! 🌟</h1>
              <div class="commande-numero">Commande #${orderNumber}</div>
              <div class="status-badge">✅ Commmande validée</div>
              <p class="thank-you-message">Merci ${user.lastname || user.firstname} pour ta contribution à la reforestation!</p>
              
              <div class="summary-section">
                  <div class="summary-grid">
                      <div class="summary-item">
                          <span class="summary-value">€${total.toFixed(2)}</span>
                          <div class="summary-label">Commande Totale</div>
                      </div>
                      <div class="summary-item">
                          <span class="summary-value">${numberOfTrees}</span>
                          <div class="summary-label">Arbres plantés</div>
                      </div>
                      <div class="summary-item">
                          <span class="summary-value">${co2Absorbe} kg</span>
                          <div class="summary-label">CO² Absorbé par an</div>
                      </div>
                  </div>
              </div>
              
              <div class="items-section">
                  <h3>Détail de la commande</h3>
                  ${articlesHtml}
              </div>
              
              <div class="actions">
                  <button class="btn btn-primary" onclick="window.print()">📄 Imprimer la commande</button>
                  <button class="btn btn-secondary" onclick="window.close()">✅ Fermer</button>
              </div>
          </div>
      </div>
  </body>
  </html>`;
  }