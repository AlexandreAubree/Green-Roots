import { writable } from 'svelte/store';
import { getMe, logout as apiLogout } from './auth.js';

// Store pour l'utilisateur connecté
export const user = writable(null);
export const isAuthenticated = writable(false);
export const isLoading = writable(true);

// Fonction pour initialiser l'authentification au chargement de l'app
export async function initAuth() {
  isLoading.set(true);
  try {
    const userData = await getMe();
    if (userData) {
      user.set(userData);
      isAuthenticated.set(true);
      console.log('Utilisateur connecté:', userData);
    }
  } catch (error) {
    console.log('Aucun utilisateur connecté');
    user.set(null);
    isAuthenticated.set(false);
  } finally {
    isLoading.set(false);
  }
}

// Fonction pour se connecter
export function setUser(userData) {
  user.set(userData);
  isAuthenticated.set(true);
}

// Fonction pour se déconnecter
export async function logout() {
  try {
    await apiLogout();
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
  } finally {
    // Toujours nettoyer l'état côté client
    user.set(null);
    isAuthenticated.set(false);
  }
}