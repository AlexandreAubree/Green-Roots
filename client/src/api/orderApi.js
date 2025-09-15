import { apiClient } from './apiClient.js';

/**
 * Récupère toutes les commandes de l'utilisateur connecté
 * @returns {Promise<Array>} Liste des commandes avec leurs arbres
 */
export async function getUserOrders() {
  try {
    return await apiClient('/order', {
      method: 'GET'
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des commandes:', error);
    throw error;
  }
}

/**
 * Crée une nouvelle commande
 * @param {Array} trees - Liste des arbres [{id, quantity}, ...]
 * @param {number} total_price - Prix total de la commande
 * @param {number} userId - l'id de l'utilisateur connecté
 * @returns {Promise<Object>} La commande créée
 */
export async function createOrder(trees, total_price, userId) {
  try {
    return await apiClient('/order', {
      method: 'POST',
      body: JSON.stringify({
        trees,
        total_price,
        userId
      })
    });
  } catch (error) {
    console.error('Erreur lors de la création de la commande:', error);
    throw error;
  }
}

/**
 * Récupère les détails d'une commande spécifique
 * @param {number} orderId - ID de la commande
 * @returns {Promise<Object>} Détails de la commande
 */
export async function getOrderById(orderId) {
  try {
    return await apiClient(`/order/${orderId}`, {
      method: 'GET'
    });
  } catch (error) {
    console.error('Erreur lors de la récupération de la commande:', error);
    throw error;
  }
}