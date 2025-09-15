import { initAuth } from './api/authStore.js';

// Initialiser l'authentification au démarrage de l'application
document.addEventListener('DOMContentLoaded', async () => {
  console.log('Initialisation de l\'application...');
  await initAuth();
  console.log('Authentification initialisée');
});

export { initAuth };